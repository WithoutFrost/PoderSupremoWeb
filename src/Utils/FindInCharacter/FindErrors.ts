import Character from "../../Types/Character";
import { Affliction, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import TraitError from "../../Types/CharactersTraits/TraitError";
import { throwDamageRanks, totalEquipHitBonus, totalPowerHitBonusByID } from "./FindBonus";
import { findEnhancements, getEnhancedAdvantageRanks } from "./FindEnhancements";
import { containsModifier, findPowerByID, findPowersByEffect, getModifier, getModifierRank, containsEffectOption, findEffect } from "./FindPower";
import { findDefensiveRoll, FindProtection } from "./FindToughness";
import { containsAdvantage, getAbilityRanksByID, findAdvantage, getEnhancedAbilityByID, getJournalPowerLevel, getJournalPowerPoints, findImmunity } from "./FindTrait";
import { getTotalDefense, getTotalToughness } from "../GetRanks/Defense";
import { getTotalSkill } from "../GetRanks/Skills";
import { totalCharacterSpent } from "../GetPoints";
import { getBaseRank, powerRankDisplay, showFirstDegree, showSecondDegree, showThirdDegree, typeOfPower } from "../TraitRendering/PowerRendering";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { findAllPowerEquipments } from "./FindEquipment";
import { Equipment } from "../../Types/CharactersTraits/Equipment";
import { nameClamping } from "../StringUtils";
import { IDSeed } from "../IDGenerator";
import { alternatePowerPointsMax, powerPointSpent } from "../TraitRendering/PowerPoints";
import { getPowerLevel } from "../NPCCalculation";
import { Effect } from "../../Types/CharactersTraits/Effect";

/**
 * Encontra todos erros em um personagem.
 * @param {Character} character - Personagem a ser calculado os erros.
 * @returns {TraitError[]} - Lista de Erros.
 */
export function findAllErrors(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    /**
     * Defesas, Perícias, Ataques e Pontos não contam como erro quando 
     * o personagem não é jogador.
    **/
    if(character.isPC) {
        errorList = errorList.concat(defensesTest(character));
        errorList = errorList.concat(skillsTest(character));
        errorList = errorList.concat(attackTest(character));
        errorList = errorList.concat(pointTest(character));
    }
    errorList = errorList.concat(powersTest(character, character.powers));
    errorList = errorList.concat(equipmentTest(character, character.equipment));
    return errorList;
}

/**
 * Testa e informa erros encontrados nas Defesas de um Personagem.
 * @param {Character} character - Personagem a calcular os erros.
 * @returns {TraitError[]} - Lista de Erros de Defesas.
**/
export function defensesTest(character: Character): TraitError[] {
    let errorList: TraitError[] = [];

    let toughRanks: number = getTotalToughness(character);    
    let dodgeRanks: number = getTotalDefense(2001, character);
    let parryRanks: number = getTotalDefense(2002, character);
    let totalPowerLevel: number = character.powerLevel + getJournalPowerLevel(character);

    let toughImmune: boolean = findImmunity(2003, character.powers);

    if(toughImmune && dodgeRanks > totalPowerLevel) {
        errorList.push({errorCode: 9001, traitID: -1, 
            description: `Resistência está imune, impedindo trocas, e Esquiva ${dodgeRanks} está acima do Nível de Poder (NP ${totalPowerLevel})`}
       );
    }
    else if((dodgeRanks + toughRanks) > (totalPowerLevel * 2)) {
        errorList.push({errorCode: 9001, traitID: -1, 
            description: `Esquiva ${dodgeRanks} e Resistência ${toughRanks} estão acima do limite de Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2})`}
       );
    }

    if(toughImmune && parryRanks > totalPowerLevel) {
        errorList.push({errorCode: 9001, traitID: -1, 
            description: `Resistência está imune, impedindo trocas, e Aparar ${parryRanks} está acima do Nível de Poder (NP ${totalPowerLevel})`}
       );
    }
    else if((parryRanks + toughRanks) > (totalPowerLevel * 2)) {
        errorList.push({errorCode: 9002, traitID: -1, 
            description: `Aparar ${parryRanks} e Resistência ${toughRanks} estão acima do limite de Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2})`}
       );
    }

    let fortRanks: number = getTotalDefense(2004, character);
    let willRanks: number = getTotalDefense(2005, character);

    // Se Fortitude está indisponível (Nula ou Imune)
    let fortImmune: boolean = findImmunity(2004, character.powers);

    // Se Vontade está indisponível (Nula ou Imune)
    let willImmune: boolean = findImmunity(2005, character.powers);

    if(fortImmune && willRanks > totalPowerLevel) {
        errorList.push({errorCode: 9003, traitID: -1, 
            description: `Fortitude está imune, impedindo trocas, e Vontade ${willRanks} está acima do Nível de Poder (NP ${totalPowerLevel})`}
       );
    }
    else if(willImmune && fortRanks > totalPowerLevel) {
        errorList.push({errorCode: 9003, traitID: -1, 
            description: `Vontade está imune, impedindo trocas, e Fortitude ${fortRanks} está acima do Nível de Poder (NP ${totalPowerLevel})`}
       );
    }
    else if((fortRanks + willRanks) > (totalPowerLevel * 2)) {
        errorList.push({errorCode: 9003, traitID: -1, 
            description: `Fortitude ${fortRanks} e Vontade ${willRanks} estão acima do limite de Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2})`}
       );
    }
    
    return errorList;
}

/**
 * Testa e informa erros encontrados nas Perícias de um Personagem.
 * @param {Character} character - Personagem a calcular os erros.
 * @returns {TraitError[]} - Lista de Erros de Defesas.
**/
export function skillsTest(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let skillRanks: number;
    let totalPowerLevel: number = character.powerLevel + getJournalPowerLevel(character);

    for(let skill of character.skills){
        skillRanks = getTotalSkill(skill, character);
        if(skillRanks > (totalPowerLevel + 10))
            errorList.push({errorCode: 9004, traitID: skill.id, 
                description: `Perícia ${skill.name}, de total ${skillRanks}, está passando o limite de Nível de Poder (NP + 10 = ${totalPowerLevel + 10})`});
    }

    return errorList;
}

/**
 * Testa e informa erros em Poderes do Personagem.
 * @param {Character} character - Personagem a calcular os erros.
 * @param {Power[]} powers - Lista de Poderes do Personagem.
 * @returns {TraitError[]} - Lista de Erros de Defesas.
**/
export function powersTest(character: Character, powers: Power[]): TraitError[] {
    let errorList: TraitError[] = [];
  
    for(let power of powers) { 
        errorList = errorList.concat(powerErrorTest(power, character));
    }
    
    return errorList;
}

/**
 * Testa e informa erros em Poderes do Personagem.
 * @param {Character} character - Personagem a calcular os erros.
 * @param {Equipment[]} equipment - Lista de Poderes do Personagem.
 * @returns {TraitError[]} - Lista de Erros de Defesas.
**/
export function equipmentTest(character: Character, equipment: Equipment[]): TraitError[] {
    let errorList: TraitError[] = [];
  
    let powerEquips: Power[] = findAllPowerEquipments(equipment);
    for(let equipPower of powerEquips) { 
        errorList = errorList.concat(powerErrorTest(equipPower, character));
    }

    return errorList;
}

/**
 * Testa e informa, individualmente, erros em um Poder.
 * @param {Power} power - Poder a ser conferido.
 * @param {Character} character - Personagem para calcular os erros.
 * @returns {TraitError[]} - Lista de Erros.
**/
export function powerErrorTest(power: Power, character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let effectID: number;
    let powerHit: number = 0;
    let powerRank: number;

    let isZeroEnhancedTrait: boolean = false;
    let totalPowerLevel: number = character.powerLevel + getJournalPowerLevel(character);

    effectID = Number(power.effectID);
    let powerEffect: Effect = findEffect(effectID)!;

    let ignoreRanks: number[] = [5006, 5012];

    // Se for Cura, só volta.
    if(effectID === 5012) return [];

    powerRank = (effectID === 5006) ? powerRankDisplay(power) : getBaseRank(power);

    /*
    if(TypeOfPower(power.effectID) === Damage) {
        (power as Damage).strengthRanks = GetEnhancedAbilityByID(1001, character);
    }*/

    isZeroEnhancedTrait = (typeOfPower(power.effectID) === EnhancedTrait) && (getBaseRank(power) <= 0);

    let flawFlats = power.flats.reduce(
        (total, flat) => { 
            if(!flat.extra && flat.id !== 11021) return total + flat.rank; else return total + 0; }, 0
    );
    
    if(!(typeOfPower(power.effectID) === MultiplePowers) && !(isZeroEnhancedTrait)) {
        if(flawFlats > getBaseRank(power)) {
            errorList.push({errorCode: 9006, traitID: -1, description: `A quantidade de Falhas Fixas (${flawFlats}) está passando da graduação do Poder ${nameClamping(power.name)} (Grad.: ${powerRank}).`});
        }
    }
        
    // Efeitos Alternativos
    errorList = errorList.concat(powersTest(character, power.alternateEffects));

    // Efeitos Ligados - mesmo alcance.
    if(effectID === 5045) {
        let rangeArray: number[] = [];
        for(let linkedPower of (power as MultiplePowers).powers){
            rangeArray.push(linkedPower.rangeID);
        }
        if(!rangeArray.every(elem => elem === rangeArray[0])){
            errorList.push({errorCode: 9005, traitID: power.id, description: `No poder ${nameClamping(power.name)}, todos efeitos Ligados devem ter mesmo alcance.`});
        }
    }

    // Dispositivo, Múltiplos Efeitos e Efeitos Ligados.
    if(typeOfPower(power.effectID) === MultiplePowers){
        errorList = errorList.concat(powersTest(character, (power as MultiplePowers).powers));
    }

    // Texto em Opções de Efeito.
    if(typeOfPower(power.effectID) === PowerOptions){
        for(let opt of (power as PowerOptions).powerOptions) {
            if(opt.hasTrait && opt.traitText.length === 0) {
                errorList.push({errorCode: 9009, traitID: power.id,
                    description: `Em "${nameClamping(power.name)}", o efeito de poder ${opt.name} precisa ter definição.`
                });
            }
        }
    }

    // Aflição - Não pode ficar vazia.
    if(effectID === 5001) {

        let emptyFirst: boolean = showFirstDegree(power as Affliction) && (power as Affliction).conditions.firstDegree === '';
        let emptySecond: boolean = showSecondDegree(power as Affliction) && (power as Affliction).conditions.secondDegree === '';
        let emptyThird: boolean = showThirdDegree(power as Affliction) && (power as Affliction).conditions.thirdDegree === '';

        // Resistido por
        if((power as Affliction).resistedBy.length === 0) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Em "${nameClamping(power.name)}", Aflição, está faltando a defesa resistida do efeito.`
            });
        }
        // Superado por 
        if((power as Affliction).overcomedBy.length === 0) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Em "${nameClamping(power.name)}", Aflição, está faltando a característica de superar o efeito.`
            });
        }

        // Primeira Condição
        if(emptyFirst) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Em "${nameClamping(power.name)}", Aflição, está faltando a primeira condição do efeito.`
            });
        }

        // Segunda Condição
        if(emptySecond) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Em "${nameClamping(power.name)}", Aflição, está faltando a segunda condição do efeito.`
            });
        }

        // Terceira Condição.
        if(emptyThird) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Em "${nameClamping(power.name)}", Aflição, está faltando a terceira condição do efeito.`
            });
        }
    }

    // Se for Compreender 5007 e tiver Ler Todos Idiomas (500706), preciso ter Idiomas (500703)
    if((effectID === 5007) 
    && (containsEffectOption(power as PowerOptions, 500706) 
    && !(containsEffectOption(power as PowerOptions, 500703)))) {
        errorList.push({errorCode: 9005, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém a opção Compreender Idiomas: Ler Todos Idiomas, mas Compreender Idiomas.`
        });
    }

    // Variável 5038 - Não pode ficar vazio.
    if(effectID === 5038) {
        if(!(power.affectedTrait.length > 0)) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Poder "${nameClamping(power.name)}", de efeito Variável, exige um descritor auto-limitante.`
            });
        }
    }

    // Se sou Enfraquecer 5016, preciso de uma Defesa.
    if(effectID === 5016 && power.resistedBy.length === 0) {
        errorList.push({errorCode: 9005, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} precisa de uma defesa para afetar o alvo.`
        });
    }

    // Se sou Nulificar 5029 ou Enfraquecer 5016
    let affectTraitsIDs: number[] = [5016, 5029];
    if(affectTraitsIDs.includes(power.effectID)) {
        if(power.affectedTrait.length === 0) {
            errorList.push({errorCode: 9005, traitID: power.id + IDSeed(),
                description: `O poder ${nameClamping(power.name)} precisa de uma característica para afetar.`
            });
        }
    }
    
    // Modificadores * 9006 : Erro de Modificadores.
    /**
     * Se tenho Engatilhado (Variável) 10038, preciso ter Engatilhado 10020
    */
    if(containsModifier(power, 10038) && !(containsModifier(power, 10020))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Engatilhado (Variável), mas não o Modificador Engatilhado.`
        });
    }

    /**
     * Se não for Ambiente, e tiver Seletivo e não tiver Área.
     * Ambiente 5003
     * Área 10010, Área Comunicação 500801
     * Multiataque 10026
     * Seletivo 10033 (ou 501604, se Enfraquecer)
    */
    if(!(power.effectID === 5003) && 
    ((containsModifier(power, 10033) || (containsModifier(power, 501604)))) && !(containsModifier(power, 10010) || containsModifier(power, 10026) || (containsModifier(power, 500801)))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Seletivo, mas não Modificador Área.`
        });
    }

    /**
     * Se sou Deflexão, preciso ter Reflexão 501402 antes de ter Redirecionar 501401
    */
    if(power.effectID === 5014 && (!containsModifier(power, 501402) && containsModifier(power, 501401))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Redirecionar, mas não Modificador Reflexão.`
        });
    }

    /**
     * Se sou Imunidade, preciso ter Reflexão 502002 antes de ter Redirecionar 502001
    */
    if(power.effectID === 5020 && (!containsModifier(power, 502002) && containsModifier(power, 502001))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Redirecionar, mas não Modificador Reflexão.`
        });
    }
    
    /**
     * Se sou Nulificar 5029
     * Preciso ter Amplo 501601 para ter Simultâneo 501605
     * Preciso ter Concentração 502903 para ter Sustentado 502906
    */
    if(power.effectID === 5029 && (!containsModifier(power, 501601) && containsModifier(power, 501605))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Simultâneo, mas não Modificador Amplo.`
        });
    }

    if(power.effectID === 5029 && (!(containsModifier(power, 502903)) && containsModifier(power, 502906))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Sustentado, mas não Modificador Concentração.`
        });
    }

    /**
     * Se sou Enfraquecer
     * Preciso ter Amplo 501601 para ter Simultâneo 501605
     * Preciso ter Área 10010 para ter Seletivo 501604 (Feito em cima)
    */
    if(power.effectID === 5016 && (!containsModifier(power, 501601) && containsModifier(power, 502906))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Sustentado, mas não Modificador Concentração.`
        });
    }

    /**
     * Se sou Teleporte 
     * Não posso ter Limitado a Estendido 503608 sem Estendido 503602
    **/
    if(power.effectID === 5036 && (!containsModifier(power, 503602) && containsModifier(power, 503608))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém o Modificador Limitado a Estendido, mas não Modificador Estendido.`
        });
    }

    /**
     * Se eu tenho a falha Concentração 11052 e o poder não é Sustentado 
     * (ou não tem extra Sustentado 10034)
    **/
    if((containsModifier(power, 11052) && !containsModifier(power, 10034)) 
    && (powerEffect.duration !== 3 && containsModifier(power, 10018))) {
        errorList.push({errorCode: 9006, traitID: power.id + IDSeed(),
            description: `O poder ${nameClamping(power.name)} contém a falha Concentração, mas não é um poder que poderia ter duração Concentração sem antes ter o modificador Sustentado ou ser Sustentado.`
        });
    }

    /**
     * Confiro se os gastos em efeitos alternativos é maior que o base
    */
    errorList = errorList.concat(alternateEffectTest(power, character));

    // Modificadores
    let modifiers: Modifier[] = [];
    modifiers = modifiers.concat(power.extras, power.flats, power.flaws);
    for(let modifier of modifiers) {
        errorList = errorList.concat(modifierTest(power, modifier));
    }

    // Se eu sou PdM, volto daqui.
    if(!(character.isPC)) return errorList;

    // Deflexão
    if(power.isActive && effectID === 5014){
        let toughRanks = FindProtection(character.powers) + findDefensiveRoll(character)
        + getAbilityRanksByID(1002, character)
        + findEnhancements(character.defenses[2].id, character);
        if(powerRank + toughRanks > (totalPowerLevel * 2)) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Poder ${nameClamping(power.name)}, de graduação ${powerRank}, é Deflexão e, portanto, sua soma com Resistência ${toughRanks} deve atender o limite para o Nível de Poder para Defesas Ativas (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2}).`
            });
        }
    }
    
    // Poderes para ignorar o acerto
    // Cura 5012, Invocar 5022
    let ignoreHitEffect: number[] = [5012, 5022];

    // Sobre Acerto e Distância.
    let withinRange: boolean = power.rangeID > 0 && power.rangeID < 4;
    // Afeta Outros !containsModifier(power, 10007) ||
    let notAffectOthers: boolean = !containsModifier(power, 10006);

    if(withinRange && notAffectOthers) {
        if(power.rangeID === 3 && (powerRank > totalPowerLevel)) {
            errorList.push({errorCode: 9005, traitID: power.id,
                description: `Poder ${nameClamping(power.name)}, de graduação ${powerRank}, com Alcance Percepção está passando do limite para o Nível de Poder (${totalPowerLevel}).`
            });
        }
        // Se contenho Área.
        if(containsModifier(power, 10010)) {
            let areaParcial: number = getModifier(power, 10010)!.parcial;

            if((powerRank - areaParcial) > totalPowerLevel && !ignoreRanks.includes(power.id)) {
                errorList.push({errorCode: 9005, traitID: power.id,
                    description: `Poder ${nameClamping(power.name)}, de graduação ${powerRank}, com modificador Área está passando do limite para o Nível de Poder (${totalPowerLevel}).`
                });
            }
        }
        // Efeitos com Acerto.
        else {
            let isEquip: boolean = (findPowerByID(power.id, character.powers) === undefined) 
            ? true : false;
            powerHit = (isEquip) 
            ? totalEquipHitBonus(power, character) : totalPowerHitBonusByID(power.id, character);
            let powerRank = getBaseRank(power);

            // Mover Objetos com Arma Improvisada
            if(power.effectID === 5026) {
                // Arma Improvisada
                if(containsModifier(power, 502601)) 
                    powerRank += getModifierRank(power, 502601);
            }
            
            // Teste finalmente.
            if(!ignoreHitEffect.includes(power.effectID) && (powerHit + powerRank) > (totalPowerLevel * 2) ) {
                errorList.push({errorCode: 9005, traitID: power.id,
                    description: `Poder ${nameClamping(power.name)} com acerto ${powerHit} e graduação ${powerRank} está passando do limite para o Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2}).`
                });
            }
        }
    }

    return errorList;
}

/**
 * Confere erros no Modificador.
 * Código de Erro de Modificadores: 9006
 * @param modifier - Modificador a ser testado;
 * @returns {TraitError[]} - Lista de Erros
**/
export function modifierTest(power: Power, modifier: Modifier): TraitError[] {
    let errorList: TraitError[] = [];
    let areaAttackIDs: number[] = [10010, 10011];
    let isEmptyTrait: boolean = (modifier.hasTrait || areaAttackIDs.includes(modifier.id)) && modifier.traitText.length === 0;
    
    // Se tiver texto e o texto estiver vazio.
    if(!(areaAttackIDs.includes(modifier.id)) && isEmptyTrait) {
        errorList.push({errorCode: 9005, traitID: modifier.id,
            description: `No Poder ${nameClamping(power.name)}, o Modificador ${modifier.name} necessita de um item ser escrito em seu campo.`
        });
    }
    // Se for Área.
    if(modifier.id === 10010 && isEmptyTrait) {
        errorList.push({errorCode: 9005, traitID: modifier.id,
            description: `No Poder ${nameClamping(power.name)}, o Modificador ${modifier.name} necessita de uma Área a ser escolhida.`
        });
    }   

    // Se for Ataque
    if(modifier.id ===  10011 && isEmptyTrait) {
        errorList.push({errorCode: 9005, traitID: modifier.id,
            description: `No Poder ${nameClamping(power.name)}, o Modificador ${modifier.name} necessita de uma Defesa ao ataque ser escolhida.`
        });
    }

    return errorList;
}

function alternateEffectTest(power: Power, character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    if(typeOfPower(power.effectID) === PowerArray) return [];

    let maxTotal: number = alternatePowerPointsMax(power, character);
    let altSpent: number = 0;

    for(let altPower of power.alternateEffects) {
        altSpent = powerPointSpent(altPower);
        if(altSpent > maxTotal) {
            errorList.push({errorCode: 9005, traitID: altPower.id + power.id,
                description: `Poder ${nameClamping(altPower.name)}, com ${altSpent} pontos,  está custando mais que seu poder base ${nameClamping(altPower.name)} (${maxTotal} pontos).`
            });
        }
    }

    return errorList;
}

/**
 * Testa o total de pontos gastos de um personagem.
 * @param {Character} character - Personagem a calcular erros.
 * @returns {TraitError[]} - Lista de Erros.
 */
export function pointTest(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let totalSpent: number = 0;
    totalSpent = totalCharacterSpent(character);

    let maxTotalPoints: number = character.totalPoints + getJournalPowerPoints(character);

    if(totalSpent > (maxTotalPoints)){
        errorList.push({errorCode: 9008, traitID: -1,
            description: `Total de Pontos Gastos ${totalSpent} está passando do limite de pontos (NP * 15 + Progressões = ${maxTotalPoints} pontos).`
        });
    }
    return errorList;
}

/**
 * Testa e informa erros nas Ofensivas de um Personagem.
 * @param {Character} character - Personagem a calcular os erros.
 * @returns {TraitError[]} - Lista de Erros.
 */
export function attackTest(character: Character): TraitError[] {
    let errorList: TraitError[] = [];

    errorList = errorList.concat(
        unarmedCheck(character), improvisedWeaponsCheck(character),
        grabCheck(character), thrownCheck(character)
    );

    return errorList;
}

/**
 * Confere Desarmado.
 * @param character 
 * @returns 
 */
export function unarmedCheck(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let strengthRank: number = getEnhancedAbilityByID(1001, character);
    let bonuses: number = totalPowerHitBonusByID(0, character);
    let totalPowerLevel: number = character.powerLevel + getJournalPowerLevel(character);

    if((strengthRank + bonuses) > (totalPowerLevel * 2)){
        // Desarmado
        errorList.push({errorCode: 9008, traitID: 0,
            description: `Desarmado, de graduação ${strengthRank}, com acerto ${bonuses} está passando do limite para o Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2}).`
        });
    }

    return errorList;
}

export function grabCheck(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let strengthRank: number = getEnhancedAbilityByID(1001, character);
    let bonuses: number = totalPowerHitBonusByID(1, character);
    let effectRanks: number;
    let totalPowerLevel: number = character.powerLevel + getJournalPowerLevel(character);

    // Agarrar
    // Bônus de Alongamento.
    let elongationList = findPowersByEffect(5002, character.powers);
    let elongationBonus: number = elongationList.reduce(
        (total, power) => { return total + power.rank; }, 0
    );

    // Bônus de Membros Extras: Menor entre Grad e +5.
    let multipleLimbsList = findPowersByEffect(5024, character.powers);
    let multipleLimbsBonus: number = multipleLimbsList.reduce(
        (total, power) => { return total + power.rank; }, 0
    );
    if(multipleLimbsBonus > 5) multipleLimbsBonus = 5;

    effectRanks = elongationBonus + multipleLimbsBonus + strengthRank;

    if((effectRanks + bonuses) > (totalPowerLevel * 2)){
        errorList.push({errorCode: 9008, traitID: 1,
            description: `Agarrar, de graduação ${effectRanks}, com acerto ${bonuses} está passando do limite para o Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2}).`
        });
    }

    return errorList;
}

export function improvisedWeaponsCheck(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let strengthRank: number = getEnhancedAbilityByID(1001, character);
    let bonuses: number = totalPowerHitBonusByID(0, character);
    let totalPowerLevel: number = character.powerLevel + getJournalPowerLevel(character);
    let effectRanks: number;    

    // Armas Improvisadas
    if (containsAdvantage(4007, character)) {
        effectRanks = strengthRank + findAdvantage(4007, character.advantages)!.rank;
        if((effectRanks + bonuses) > (totalPowerLevel * 2)){
            errorList.push({errorCode: 9008, traitID: 0,
                description: `Armas Improvisadas, de graduação ${effectRanks}, com acerto ${bonuses} está passando do limite para o Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2}).`
            });
        }
    }

    return errorList;
}

export function thrownCheck(character: Character): TraitError[] {
    let errorList: TraitError[] = [];
    let bonuses: number = totalPowerHitBonusByID(2, character);
    let effectRanks: number = throwDamageRanks(character);;
    let totalPowerLevel: number = getPowerLevel(character);

    // Arremesso
    bonuses = totalPowerHitBonusByID(2, character);
    if((effectRanks + bonuses) > (totalPowerLevel * 2)){
        errorList.push({errorCode: 9008, traitID: 2,
            description: `Arremesso, de graduação ${effectRanks}, com acerto ${bonuses} está passando do limite para o Nível de Poder (NP ${totalPowerLevel} * 2 = ${totalPowerLevel * 2}).`
        });
    }

    return errorList
}

export function invalidEffects(character: Character): number[] {
    // Capanga: Sem Dispositivos e sem Invocar
    if(character.isMinion) return [5022, 5043];
    // Metamorfose: Sem Dispositivos
    if(character.isMorph) return [5043];
    return [];
} 