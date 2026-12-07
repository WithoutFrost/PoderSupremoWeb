import { AttackMods, CloseMods, nonPartialList, RangedMods } from "../../Database/Modifiers";
import Character from "../../Types/Character";
import { Effect } from "../../Types/CharactersTraits/Effect";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Morph, Power, Summon } from "../../Types/CharactersTraits/Power";
import * as CharacterBuilder from "../Builders-Factories/CharacterBuilder";
import { makePowerByID, makeModByID } from "../CreationFactory";
import { containsModifier, findEffect, findPowersByEffect, getModifier } from "../FindInCharacter/FindPower";
import { _PortControl } from "../IDGenerator";

var whyInvalid: string = '';

/**
 * Informa se o Modificador está válido a ser adicionado ao poder em questão.
 * @param modID ID do Modificador
 * @returns {boolean}
**/
export function isInvalidMod(power: Power, modID: number): boolean {
    let flag: boolean = false;
    
    // Se Sustentado, posso ter Concentração.
    if(power.durationID !== 3 && modID === 11052) {
        whyInvalid = 'Apenas poderes Sustentados podem ter Concentração';
        return true;
    }

    // Se for Feitos de Força
    if(power.effectID === 5047) return false;
    // Se Extra Aumentado 
    if(power.effectID === 5049) return false;

    // Se tenho Engatilhado, posso ter Engatilhado Variável
    if(modID === 10038) {
        flag = !(containsModifier(power, 10020));
        if(flag) whyInvalid = 'Apenas tendo Engatilhado você pode ter Engatilhado Variável';
        return flag;
    }

    // Se Ambiente e Seletivo
    if(power.effectID === 5003 && modID === 10033) return false;

    // Se sou Enfraquecer, preciso de Amplo antes de ter Simultâneo.
    if(power.effectID === 5016 && modID === 501605) {
        flag = !containsModifier(power, 501601);
        if(flag) {
            whyInvalid = 'Precisa ter modificador Amplo antes de ter modificador Simultâneo.';
        }
        return flag;
    }
    
    // Se sou Perceptível, a duração tem que ser Permanente.
    // Perceptível 11017
    if(modID === 11017 && (power.durationID < 4)) {
        whyInvalid = 'Este modificador só é válido para efeitos Contínuos e Permanentes';
        return true;
    }

    // Se sou Variável e quero Ação (503801), não posso ter Reação (10088)
    if(modID === 503801) {
        flag = containsModifier(power, 10088);
        whyInvalid = 'O efeito já possui o extra Reação.';
        return flag;
    }

    // Se sou Variável e quero Reação (10088), não posso ter Ação (503801)
    if(modID === 10088) {
        flag = containsModifier(power, 503801);
        if(flag) whyInvalid = 'O efeito já possui o extra Ação.';
        return flag;
    }

    // Se tenho Área e Multiataque, posso ter Seletivo.
    //  Área Normal, Área Comunicação
    if(modID === 10033) {
        flag = !(containsModifier(power, 10010) || containsModifier(power, 500801) || containsModifier(power, 10026));
        if(flag) whyInvalid = 'Necessita o extra Área ou Multiataque para ter Seletivo.';
        return flag;
    }

    // Se sou Aflição, tenho Grau Limitado, não posso ter Limitado a Terceiro Grau
    // Contém Grau Limitado, não posso ter Limitado a Terceiro Grau
    if(containsModifier(power, 500105) && modID === 500106) {
        whyInvalid = 'O efeito já possui o modificador Grau Limitado.';
        return true;
    }
    // Contém Limitado a Terceiro Grau, não posso ter Grau Limitado
    if(containsModifier(power, 500106) && modID === 500105) {
        whyInvalid = 'O efeito já possui o modificador Grau Limitado para Terceiro Grau.';
        return true;
    }

    // Se sou Deflexão, preciso ter Refletir antes de ter Redirecionar
    if(power.effectID === 5014 && modID === 501401) {
        flag = !containsModifier(power, 501402);
        if(flag) whyInvalid = 'O efeito precisa o modificador Refletir antes de ter modificador  Redirecionar';
        return flag;
    }

    // Se sou Imunidade, preciso ter Refletir antes de ter Redirecionar
    if(power.effectID === 5020 && modID === 502001) {
        flag = !containsModifier(power, 502002);
        if(flag) whyInvalid = 'O efeito precisa ter o modificador Refletir antes de ter o modificador Redirecionar.'
        return flag;
    }
    
    // Se sou Nulificar
    // Preciso ter Concentração para ter Sustentado
    if(power.effectID === 5029 && modID === 502906) {
        flag = !containsModifier(power, 502903);
        if(flag) whyInvalid = 'O efeito precisa do modificador Concentração para ter o extra Sustentado.';
        return flag;
    }

    // Se for um modificador que o efeito não pode ter, já corta fora.
    let effect: (Effect|undefined) = findEffect(power.effectID);
    if(effect) {
        let mod = effect.unavaliableModifiers.find((elem: number) => elem === modID);
        if(mod !== undefined) {
            whyInvalid = 'Este modificador não é válido para esse efeito.';
            return true;
        }
    }

    /**
     * Se Leitura Mental
    **/
    if(power.effectID === 5023) {
        // Se for Distância Aumentada
        if(modID === 10017) {
            whyInvalid = 'Este modificador não é válido para esse efeito.';
            return true;
        }
        // Se for Distância Reduzida
        if(modID === 11007) { return false; }
    }

    // Trabalha para ver se o modificador é válido conforme as características do poder.
    // Lista de Todos modificadores.
    let tempPowersModifiers = power.extras.concat(power.flaws, power.flats);
    
    /**
     * Se for Pessoal, ele precisa ter Ataque ou Afeta Outros para poder adicionar
     * um modificador de ataque.
     */
    if(power.rangeID === 0 && AttackMods.includes(modID)){
        if(tempPowersModifiers.find(elem => elem.id === 10006) === undefined && 
        tempPowersModifiers.find(elem => elem.id === 10007) === undefined &&
        tempPowersModifiers.find(elem => elem.id === 10011) === undefined) {
            whyInvalid = 'Seu efeito é pessoal, não sendo aplicável os extras de Ataque.'
            return true;
        }
        else return false;
    }

    //Se tiver Distância Reduzida, não posso ter aumentada.
    if(modID === 10017) {
        flag = (containsModifier(power, 11007));
        if(flag) whyInvalid = 'Seu efeito já possui a falha de Distância Reduzida, alterando seu alcance.';
    }

    // Se tiver Concentração, não posso ter Duração Aumentada.
    if(modID === 10018) {
        flag = (containsModifier(power, 11052));
        if(flag) whyInvalid = 'Seu efeito já possui o modificador Concentração, alterando sua duração.';
        return flag;
    }

    // Se tiver Duração Aumentada, não posso ter Concentração.
    if(modID === 11052) {
        flag = (containsModifier(power, 10018));
        if(flag) whyInvalid = 'Seu efeito já possui o modificador Duração Aumentada, alterando sua duração.';
        return flag;
    }    

    // Permanente 11018
    if(modID === 11018 && (power.durationID !== 3)) {
        whyInvalid = 'Este modificador só é válido para efeitos Sustentados';
        return true;
    }


    /**
     * Se for Corpo-a-corpo ou menor, ou Distância Aumentada
     * não posso Distância Reduzida.
    **/
    if(modID === 11007) {
        flag = (
            power.rangeID <= 1 // Distância Perto ou menos
            || containsModifier(power, 10017) // Contém Distância Aumentada
            || power.rangeID >= 3 // Percepção ou Maior
            || containsModifier(power, 10011) // Contém Distância Aumentada
        );
        if(flag) whyInvalid = 'O alcance deste efeito já é o menor possível para modificadores de redução de distância.';
        return flag;
    }

    // Se for Corpo-a-corpo, precisa ignorar modificadores de distância
    if(power.rangeID === 1 && RangedMods.includes(modID)) return false;
    // Se for A Distância, precisa ignorar modificadores Corpo-a-corpo
    if(power.rangeID === 2 && CloseMods.includes(modID)) return false;
    // Se for Percepção, precisa ignorar modificadores Corpo-a-corpo e A Distância e Acurado
    if(power.rangeID === 3 && (CloseMods.includes(modID) || RangedMods.includes(modID))) {
        return true;
    }

    // Se sou Ação Padrão ou Livre, posso ter Reação:
    if((power.actionID !== 1 && power.actionID !== 3) && modID === 10088) {
        whyInvalid = 'Apenas efeitos de ação Padrão ou Livre podem ter o modificador Reação.';
        return true;
    }

    return false;
}

export function whyInvalidMod(): string {
    return whyInvalid;
}

export function modifiersTreatment(power: Power, ...mods: Modifier[]): void {
    for(let mod of mods) modifierTreatment(power, mod);
}

/**
 * Faz alterações no Poder de acordo com o Modificador recebido.
 * @param {Power} power Poder a ser alterado.
 * @param {Modifier} mod Modificador adicionado ao Poder.
 * @returns {void} As alterações são feitas por Referência.
**/
export function modifierTreatment(power: Power, mod: Modifier): void {
    let modID = Number(mod.id);
    let effect: Effect|undefined = findEffect(power.effectID);
    if(!effect) return;
    
    // Afeta Apenas Outros 10006, Afeta Outros 10007 e Ataque 10011

    switch(modID){
        default: return;
        // Afeta Apenas Outros 10006, Afeta Outros 10007
        case 10006:
        case 10007: if(power.rangeID === 0) { power.rangeID = 1; } break; 
        // Ataque
        case 10011: 
            if(power.rangeID === 0) { power.rangeID = 1; } 
            power.resistedBy = mod.traitText;
            break;
        // Distância Aumenta
        case 10017: 
            // Se contém Afeta Outros ou Ataque
            if(containsModifier(power, 10006) || containsModifier(power, 10007)
            || containsModifier(power, 10011)) {
                power.rangeID = (mod.rank + (effect.range + 1));     
            }
            else power.rangeID = (mod.rank + effect.range); 
        break;
        // Duração Aumentada
        case 10018: power.durationID = (effect.duration + mod.rank); break;
        // Resistência Alternativa
        case 10030: power.resistedBy = mod.traitText; break;
        // Sustentado
        case 10034: 
            // Aqui tomando conta se eu devolvi o modificador quando tinha concentração.
            if(containsModifier(power, 11052)) { power.durationID = 2; }
            else power.durationID = 3; 
        break;
        // Reação
        case 10088: if(power.durationID === 3) mod.rank = 1; break;
        // Metamorfose
        case 502501: morphWorkings(power as Morph, mod); break;
        // Ação Aumentada
        case 11000: 
            power.actionID = (effect.action - mod.rank); 
            if(power.actionID === 1) mod.maxRank = 1;
        break;
        // Distância Reduzida
        case 11007: power.rangeID = (effect.range - mod.rank); break;
        /**
         * Limitado a Resistência
         * case 11015: break;
         * 
        * */
        
        // Ação (Cura) 501201, Ação Variável
        case 501201:
        case 503801: power.actionID = (effect.action + mod.rank); 
        break;
        // Concentração 11052
        case 11052: power.durationID = (power.durationID - mod.rank); break;
        // Permanente
        case 11018: power.durationID = 5; break;
        // Removível.
        case 11021: power.removable = mod.rank; break;
    }
}

/**
 * Faz alterações no Poder de acordo com o Modificador removido.
 * @param {Power} power - Poder a ser alterado.
 * @param {Modifier} mod - Modificador removido do Poder.
 * @returns {void} - As alterações são feitas por referência.
**/
export function modifierRemoval(power: Power, mod: Modifier): void {
    let modID = Number(mod.id);
    let effect: Effect|undefined = findEffect(power.effectID);
    if(!effect) return;

    switch(modID){
        default: return;
        // Afeta Apenas Outros, Afeta Outros e Ataque
        case 10006:
            if(!containsModifier(power, 10007) && !containsModifier(power, 10011)) {
                power.rangeID = effect.range; 
                power.resistedBy = effect.resistedBy;    
            }
        break;
        case 10007: 
            if(!containsModifier(power, 10006) && !containsModifier(power, 10011)) {
                power.rangeID = effect.range; 
                power.resistedBy = effect.resistedBy;    
            }
        break;
        case 10011: 
            if(!containsModifier(power, 10006) && !containsModifier(power, 10007)) {
                power.rangeID = effect.range; 
                power.resistedBy = effect.resistedBy;    
            }
        break;
        // Concentração
        case 11052: power.durationID += 1; break;
        // Distância Aumenta
        case 10017: power.rangeID = effect.range; break;
        // Duração Aumentada
        case 10018: power.durationID = effect.duration;  break;
        // Resistência Alternativa
        case 10030: power.resistedBy = effect.resistedBy; break;
        // Sustentado
        case 10034: power.durationID = effect.duration; break;
        // Metamorfose
        case 502501: (power as Morph).characters = []; break;
        // Tipo Variável de Invocar
        case 502209: (power as Summon).summons = [(power as Summon).summons[0]]; break;
        // Ação Aumentada
        case 11000: power.actionID = effect.action; break;
        // Distância Reduzida
        case 11007: power.rangeID = effect.range; break;
        // Limitado a Resistência
        case 11015: break;
        // Permanente
        case 11018: power.durationID = effect.duration; ; break;
        // Removível.
        case 11021: power.removable = 0; break;
        // Ação (Cura) 501201, Ação Variável
        case 501201:
        case 503801: power.actionID = effect.action; break;
    }
}

/**
 * Faz ajustes ao Metamorfo quando adicionado graduações de Metamorfose. Isso inclui manter a mesma graduação de "Metamorfo", como Característica", no poder.
 * @param {Morph} morph - Poder Morfar.
 * @param {Modifier} mod - Modificador Metamorfose.
 * @returns {void} - Ajustes feito por referência.
**/
export function morphWorkings(morph: Morph, mod: Modifier): void {
    let numChars: number = morph.characters.length;
    let morphCharNames: string[] = morph.characters.map(elem => elem.name);
    if(numChars < mod.rank) {
        // Morph name
        let _morphName: string = CharacterBuilder.createCharacterName(morphCharNames, 'Metamorfose');
        let newCharacter = CharacterBuilder.createCharacter(_morphName, '', true, _PortControl.currentPowerLevel);
        newCharacter.powerLevel = morph.powerLevel;
        newCharacter.isMorph = true;
        // _char.powers = [MakeMetamorphMorph(mod.rank)];
        morph.characters.push(newCharacter);
        // UpdateMorphs(morph.characters, mod.rank);
    }
    if(numChars > mod.rank) {
        morph.characters.splice(numChars - 1, 1);
        // UpdateMorphs(morph.characters, mod.rank);
    }
}

/**
 * Cria o modificador Metamorfo artificial para os Morfos.
 * @param {number} metamorphRank - Graduação do Modificador de Metamorfo.
 * @returns {Power} - Poder Morfar com graduações de Metamorfo artificial.
 * 
 * 25/05: Removido essas funções.
 */
function makeMetamorphMorph(metamorphRank: number): Power {
    let baseMorph: Power;
    let _fakeMetamorph = makeModByID(10013);
    _fakeMetamorph.traitText = "Grads. de Metamorfose";
    _fakeMetamorph.rank = metamorphRank;
    _fakeMetamorph.maxRank = metamorphRank;
    baseMorph = makePowerByID(5025);
    baseMorph.flats = [_fakeMetamorph];
    return baseMorph;
}

/**
 * Atualiza as Metamorfoses.
 * @param {Character[]} characters - Lista de Personagens Metamorfos.
 * @param {number} modRanks - Graduação de Metamorfose;
**/
function updateMorphs(characters: Character[], modRanks: number): void {
    let morphList: Morph[] = [];
    for(let character of characters) 
        morphList = morphList.concat(findPowersByEffect(5025, character.powers, false) as Morph[]);
    for(let morphs of morphList) {
        let metamorph = getModifier(morphs, 10013);
        if(!(metamorph === undefined)) metamorph.rank = modRanks;
    }
}

/**
 * Informa se Modificador deve ter modificadores Parciais.
 * @param {number} modID - ID do Modificador.
 * @returns {boolean} - Se deve apresentar o Parcial.
*/
export default function showParcial(modID: number): boolean {
    if(nonPartialList.includes(modID)) return false;
    return true;
}