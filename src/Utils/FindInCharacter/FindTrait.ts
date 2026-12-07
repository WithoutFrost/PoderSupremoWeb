import Character from "../../Types/Character";
import { Ability } from "../../Types/CharactersTraits/Ability";
import { Advantage, MinionSideKick } from "../../Types/CharactersTraits/Advantage";
import { PowerEquipment } from "../../Types/CharactersTraits/Equipment";
import { Power, PowerOptions } from "../../Types/CharactersTraits/Power";
import Trait from "../../Types/CharactersTraits/Trait";
import { getBaseRank } from "../TraitRendering/PowerRendering";
import { sortTraitList } from "../TraitRendering/TraitsRendering";
import { findEnhancedAdvantage, findEnhancements, findGrowthShrinkPowers, getGrowthShrinkRanks, getGrowthShrinkRanksByTrait } from "./FindEnhancements";
import { findAllPowerEquipments, findEquipmentByRange } from "./FindEquipment";
import { containsEffectOption, containsModifier, findMetamorphs, findPowersByEffect, findPowersByRange, findSummons } from "./FindPower";

/**
 * Encontra uma característica por seu ID.
 * @param {number} traitID ID da Característica.
 * @param {Character} character Personagem onde será buscado as Características.
 * @returns {Trait | undefined} A característica, se encontrado. Undefined se não encontrado.
**/
export function findTraitByID(traitID: number, character: Character): (Trait|undefined) {
    if(traitID === 0) {
        return { 
            id: 0, 
            name: "Desarmado", 
            rank: character.abilities[0].rank,
            description: character.abilities[0].description
        };
    }
    else if(traitID === 1) {
        return { 
            id: 1, 
            name: "Agarrar", 
            rank: character.abilities[0].rank,
            description: character.abilities[0].description
        };
    }
    else if(traitID === 2) {
        return { 
            id: 2, 
            name: "Arremesso", 
            rank: character.abilities[0].rank,
            description: character.abilities[0].description
        };
    }

    let traitList: Trait[] = [];
    traitList = traitList.concat(character.abilities, character.defenses, character.skills, character.extraSkills, findAllPowerEquipments(character.equipment));
    for(let trait of traitList) if(traitID === trait.id) return trait;
    return undefined;
}

export function getTraitTotal(traitID: number, character: Character): number {
    let foundTrait: (Trait|undefined) = findTraitByID(traitID, character);
    if(foundTrait) {
        let rank: number = 0;
        return foundTrait.rank + findEnhancements(foundTrait.id, character);
    }
    return 0;
}

/**
 * Informa se há uma vantagem.
 * @param {number} id ID da Vantagem.
 * @param {Character} character Personagem onde será buscado a Vantagem.
 * @returns {boolean}
**/
export function containsAdvantage(id: number, character: Character): boolean {
    let adv = findAdvantage(id, character.advantages);
    if(adv !== undefined) return true;
    return false;
}

/**
 * Retorna as graduações de uma Habilidade.
 * @param {number} id ID da Habilidade.
 * @param {Character} character Personagem que contém as Habilidades.
 * @returns {number} Graduação da Habilidade.
**/
export function getAbilityRanksByID(id: number, character: Character): number {
    let ability: Ability = character.abilities.find(elem => elem.id === id)!;
    return ability.rank;
}

/**
 * Retorna todo o valor de uma Habilidade, com aumento de Poderes.
 * @param {number} id ID da Habilidade.
 * @param {Character} character Personagem que contém as Habilidades.
 * @returns {number} Valor total da Habilidade, com outros
**/
export function getEnhancedAbilityByID(id: number, character: Character): number {
    let isNullVig: boolean = character.abilities[1].isNull && id === 1002;
    return getAbilityRanksByID(id, character) 
    + findEnhancements(id, character)
    + ((isNullVig) ? 0 : getGrowthShrinkRanksByTrait(id, character.powers));
}

/**
 * Retorna Vantagem da lista de Vantagens, se houver.
 * @param {number} id ID da Vantagem
 * @param {Advantage[]} advList Lista de Vantagens
 * @returns {(Advantage|undefined)} A Vantagem, se achou, ou Undefined, se não.
**/
export function findAdvantage(id: number, advList: Advantage[]): (Advantage | undefined) {
    return advList.find(elem => elem.id === id);
}

/**
 * Busca e retorna todas iterações de uma determinada Vantagem na ficha.
 * @param {number} advID ID da Vantagem.
 * @param {Character} character Personagem para ser buscado a vantagem
 * @returns {Advantage[]}
**/
export function getAllAdvantageByID(advID: number, character: Character): Advantage[] {
    let advList: Advantage[] = [];
    advList = character.advantages.filter(elem => elem.id === advID);
    let enhancedAdv: Advantage[] = findEnhancedAdvantage(advID, character.powers);
    advList = advList.concat(enhancedAdv);
    return advList;
}

/**
 * Busca Capangas ou Parceiros dentro do Personagem.
 * @param {Character} character Personagem com Invocações, Capangas e Parceiros.
 * @param {boolean} isMinion Se é para buscar por Capangas.
 * @returns {Character[]} Lista de Persoangens Capangas ou Parceiros.
**/
export function getAllMinionsSidekicks(character: Character, isMinion: boolean): Character[] {
    let advantageChars = getMinionSidekicks(character.advantages, isMinion);
    let enhancedAdvs = findEnhancedAdvantage((isMinion) ? 4037 : 4074, character.powers);
    let enhancedChars = getMinionSidekicks(enhancedAdvs, isMinion);
    return (advantageChars.concat(enhancedChars));
}

/**
 * Função Interna para buscar por Capanga e Parceiros dentro de Vantagens.
 * @param {Advantage[]} advantages Lista de Vantagens.
 * @param {boolean} isMinion Se é Capanga,
 * @returns {Character[]} Lista de Personagens Capangas e Parceiros.
**/
function getMinionSidekicks(advantages: Advantage[], isMinion: boolean): Character[] {
    let characters: Character[] = [];
    for(let adv of advantages) {
        // Capanga
        if(adv.id === 4037 && isMinion)  characters.push((adv as MinionSideKick).character);
        // Parceiro
        if(adv.id === 4074 && !isMinion) characters.push((adv as MinionSideKick).character);
    }
    return characters;
}

/**
 * Informa se há Imunidade para Defesa específica.
 * @param {number} defenseID ID da Defesa.
 * @param {Power[]} powerList Lista de Poderes
 * @returns {boolean} Se é ou não é Imune.
**/
export function findImmunity(defenseID: number, powerList: Power[]): boolean {
    let immunities: PowerOptions[] = findPowersByEffect(5020, powerList) as PowerOptions[];
    let optionID: number = -1;
    switch(defenseID){
        default: return false;
        case 2003: optionID = 502015; break;
        case 2004: optionID = 502013; break;
        case 2005: optionID = 502017; break;
    }
    for(let immu of immunities) {
        // Se não tenho Limitado a Metade do Efeito.
        if(!containsModifier(immu, 502003)) {
            // Tenho a opção de Imunidade, retorno true.
            if(containsEffectOption(immu, optionID)) return true;
        }
    }
    return false;
}

/**
 * Informo se a defesa é parcialmente Imune
 * @param {number} defenseID ID da Defesa.
 * @param {Power[]} powerList Lista de Poderes com imunidades.
 * @returns {boolean}
**/
export function findIsPartialImmune(defenseID: number, powerList: Power[]): boolean {
    let immunities: PowerOptions[] = findPowersByEffect(5020, powerList) as PowerOptions[];
    let optionID: number = -1;
    switch(defenseID){
        default: return false;
        case 2003: optionID = 502015; break;
        case 2004: optionID = 502013; break;
        case 2005: optionID = 502017; break;
    }

    let isPartial: boolean = false;

    for(let immu of immunities) {
        // Tenho a opção da Imunidade
        if(containsEffectOption(immu, optionID)) {
            // Se tenho Limitado a Metade do Efeito.
            if(containsModifier(immu, 502003)) isPartial = true;
        }
    }

    // Agora, ainda preciso saber se é Imune. 
    // Se for imune em algum lugar, não vale o parcial.
    return (isPartial && !findImmunity(defenseID, powerList));
}

/**
 * Me informar, através da Defesa, se a Habilidade dela é nula.
 * @param {number} defenseID ID da Defesa.
 * @param {Character} character Personagem a buscar as informações.
**/
export function findDefenseNull(defenseID: number, character: Character): boolean {
    let agilityNull: boolean = character.abilities[2].isNull;
    let fightingNull: boolean = character.abilities[4].isNull;
    let vigorNull: boolean = character.abilities[1].isNull;
    let willNull: boolean = character.abilities[6].isNull || (character.abilities[7].isNull || character.abilities[5].isNull);

    // findDefenseNull
    switch(defenseID) {
        default: return false;
        // Esquiva 2001 - Agilidade [2]
        case 2001: return agilityNull;
        // Aparar 2002 - Luta [4]
        case 2002: return fightingNull;
        // Resistência 2003 - Vigor [1]
        // Fortitude 2004 - Vigor [2]
        case 2003: 
        case 2004: return vigorNull;
        // Vontade 2005 - Prontidão [6]
        case 2005: return willNull;
    }
}

/**
 * Junta a progressõa de Nível de Poder do Personagem.
 * @param {Character} character Personagem em questão.
 * @returns {number} Nível de Poder dos Jornais.
**/
export function getJournalPowerLevel(character: Character): number {
    return character.journals.reduce((total, journal) => {
        return total + ((journal.active) ? journal.powerLevel : 0); 
    }, 0);
}

/**
 * Junta a progressão de Pontos de Personagem do Personagem.
 * @param {Character} character Personagem em questão.
 * @returns {number} Total de Pontos de Personagem dos jornais.
**/
export function getJournalPowerPoints(character: Character): number {
    return character.journals.reduce((total, journal) => {
        return total + ((journal.active) ? journal.powerPoints : 0); 
    }, 0);
}

/**
 * Junta todas graduações de capacidade de carga do personagem.
 * @param {Character} character Personagem em questão
 * @returns {number} Graduações de Força apenas de carga.
**/
export function getLiftingCapacity(character: Character): number {
    let rank: number = 0;
    rank += getEnhancedAbilityByID(1001, character);
    let powerLiftingList: Power[] = findPowersByEffect(5050, character.powers);
    rank += (powerLiftingList.reduce((total, power) => { 
        return (power.isActive) ? total + getBaseRank(power) : 0}, 0));
    return rank;
}

/**
 * Junta e informa as graduações de Tamanho do personagem.
 * @param {Character} character Personagem em questão.
 * @returns {number} Graduações de Tamanho.
**/
export function getSizeRanks(character: Character): number {

    let growthPowers: Power[] = findGrowthShrinkPowers(character.powers, true);
    let shrinkPowers: Power[] = findGrowthShrinkPowers(character.powers, false);

    let ranks: number = 0;
    // Soma grads de Crescimento.
    let growthRanks: number = (growthPowers.length > 0) ?
    (growthPowers.reduce((total, power) => { return (power.isActive && !(containsModifier(power, 501001))) ? total + getBaseRank(power) : 0}, 0)) : 0;
    // Reduz Grads
    let shrinkRanks: number = (shrinkPowers.length > 0) ?
    (shrinkPowers.reduce((total, power) => { return (power.isActive && !(containsModifier(power, 501001))) ? total + getBaseRank(power) : 0}, 0)) : 0;
    
    growthRanks = (growthRanks > 0) ? Math.floor(growthRanks/4) : 0;
    shrinkRanks = (shrinkRanks > 0) ? Math.floor(shrinkRanks/4) : 0;

    // -2 é o base.
    ranks = (growthRanks - shrinkRanks) - 2;

    return ranks;
}

/**
 * Junta e informa as graduações de velocidade terrestre do Personagem.
 * @param {Character} character Personagem em questão.
 * @returns {number} Graduações de Velocidade terrestre do Personagem.
**/
export function getGroundSpeed(character: Character): number {
    let speedRanks: number = 0;

    let speedList: Power[] = findPowersByEffect(5039, character.powers);
    speedRanks += speedList.reduce((total, power) => {return total + power.rank; }, 0);
    let growthRanks: number = getGrowthShrinkRanks(character.powers, true);
    let shrinkRanks: number = getGrowthShrinkRanks(character.powers, false);

    growthRanks = Math.floor(growthRanks/8);
    shrinkRanks = Math.floor(shrinkRanks/8);

    return (speedRanks + growthRanks - shrinkRanks);
}

/**
 * Junta e informa as graduações de velocidade de voo do Personagem.
 * @param character Personagem em questão.
 * @returns {number} Graduações de Velocidade de voo do Personagem.
**/
export function getFlightSpeed(character: Character): number {
    let speedRanks: number = -1;

    let speedList: Power[] = findPowersByEffect(5040, character.powers);
    speedRanks += speedList.reduce((total, power) => {return total + power.rank; }, 0);

    return speedRanks;
}

/**
 * Junta e informa as graduações do agarrar do personagem.
 * @param {Character} character Personagem em questão.
 * @returns {number} Graduações de Agarrar.
**/
export function getGrabRank(character: Character): number {
    let grabRank: number = 0;
    // Strength Ranks
    grabRank += getEnhancedAbilityByID(1001, character);
    // Alongamento.
    // Bônus de Alongamento.
    let elongationList = findPowersByEffect(5002, character.powers);
    let elongationBonus: number = elongationList.reduce(
        (total, power) => { return total + power.rank; }, 0
    );

    // Bônus de Membros Extras: Menor entre Grad e +5.
    let multipleLimbsList = findPowersByEffect(1, character.powers);
    let multipleLimbsBonus: number = multipleLimbsList.reduce(
        (total, power) => { return total + power.rank; }, 0
    );
    if(multipleLimbsBonus > 5) multipleLimbsBonus = 5;

    grabRank += elongationBonus + multipleLimbsBonus;

    return grabRank;
}

/**
 * Busca e Retorna Todos personagens extras na ficha (Capanga, Parceiro, etc.)
 * @param {Character} character Personagem a ser buscado.
 * @returns {Character[]} Lista de Personagens.
**/
export function findExtraCharacters(character: Character): Character[] {
    let extraChars: Character[] = [];
    extraChars = getMinionSidekicks(character.advantages, true).concat(getMinionSidekicks(character.advantages, false), findSummons(character), findMetamorphs(character));

    return extraChars;
}

export function FindAllAttacks(character: Character, isRanged: boolean): any[] {
    let attacks: any[] = [];

    // Lista de Poderes dos Equipamentos
    let equipList: PowerEquipment[] = [];
    
    if(isRanged) {
        attacks.push({id: 2, name: "Arremesso"});
        attacks = attacks.concat(findPowersByRange(character.powers, 2));
        // Equipamento Longe
        equipList = findEquipmentByRange(character.equipment, 2);
        attacks = attacks.concat(equipList.map(equi => equi.power));
    }
    else { 
        attacks.push({id: 0, name: "Desarmado"}, {id: 1, name: "Agarrar"});
        attacks = attacks.concat(findPowersByRange(character.powers, 1));
        // Equipamento Perto
        equipList = findEquipmentByRange(character.equipment, 1);
        attacks = attacks.concat(equipList.map(equi => equi.power));
    }

    // Arranjo 5042
    attacks = attacks.concat(findPowersByEffect(5042, character.powers, false));
    attacks = sortTraitList(attacks);

    // Achar Múltiplos Poderes
    // Dispositivo 5043, Efeitos Ligados 5045, 
    // Múltiplos Efeitos 5046, Forma Alternativa 5048.
    attacks = attacks.concat(findPowersByEffect(5043, character.powers, false));
    attacks = attacks.concat(findPowersByEffect(5045, character.powers, false));
    attacks = attacks.concat(findPowersByEffect(5046, character.powers, false));
    attacks = attacks.concat(findPowersByEffect(5048, character.powers, false));
    // Achar Variáveis
    attacks = attacks.concat(findPowersByEffect(5038, character.powers, false));

    return attacks;
}