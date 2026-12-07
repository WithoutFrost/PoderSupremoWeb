import Character from "../../Types/Character";
import { Ability } from "../../Types/CharactersTraits/Ability";
import { findArmorBonus } from "../FindInCharacter/FindBonus";
import { findEnhancements, getGrowthShrinkRanksByTrait } from "../FindInCharacter/FindEnhancements";
import { findDefensiveRoll, FindProtection } from "../FindInCharacter/FindToughness";
import { getEnhancedAbilityByID } from "../FindInCharacter/FindTrait";

/**
 * Busca a Habilidade de uma Defesa específica.
 * @param {number} defenseID ID da Defesa.
 * @param {Character} character Personagem a buscar as Habilidades.
 * @returns {Ability | undefined} A Habilidade se encontrada. Undefined se não encontrado.
 */
export function getAbilityByDefenseID(defenseID: number, character: Character): (Ability|undefined) {
    switch(defenseID){
        default: return undefined;
        case 2001: return character.abilities[2];
        case 2002: return character.abilities[4];
        case 2003: return character.abilities[1];
        case 2004: return character.abilities[1];
        case 2005: return character.abilities[6];
    }
}

/**
 * Informa a graduação da Habilidade referente à Defesa.
 * @param {number} defenseID ID da Defesa.
 * @param {Character} character Personagem a buscar as Habilidades.
 * @returns {number} A graduação da Habilidade, se encontrada. Zero, caso não encontrada ou a graduação for zero.
 */
export function getAbilityRankByDefenseID(defenseID: number, character: Character): number {
    switch(defenseID){
        default: return 0;
        case 2001: return getEnhancedAbilityByID(1003, character);
        case 2002: return getEnhancedAbilityByID(1005, character);
        case 2003: return getEnhancedAbilityByID(1002, character)
        case 2004: return getEnhancedAbilityByID(1002, character);
        case 2005: return getEnhancedAbilityByID(1007, character);
    }
}

/**
 * Informa o total de uma Defesa com todas suas características.
 * @param {number} defenseID ID da Defesa.
 * @param {Character} character Personagem a buscar as Habilidades.
 * @returns {number} Graduação total de Defesa.
**/
export function getTotalDefense(defenseID: number, character: Character): number {
    let total: number = 0;
    if(defenseID === 2003) return getTotalToughness(character);
    total += character.defenses.find(elem => elem.id === defenseID)!.rank;
    total += getEnhancedDefense(defenseID,character);
    total += getAbilityRankByDefenseID(defenseID, character);
    return total;
}

/**
 * Informo o total de Resistência de um Personagem.
 * @param {Character} character Personagem a ser calculado.
 * @returns {number} Graduações Totais de Resistência.
**/
export function getTotalToughness(character: Character): number {
    let powerTough: number  = FindProtection(character.powers);
    let defRoll: number     = findDefensiveRoll(character);
    let equipTough: number  = findArmorBonus(character.equipment);

    /**
     * Escolho o maior bônus.
    **/
    let allTough: number = defRoll + ((powerTough >= equipTough) ? powerTough : equipTough);

    /**
     * Se Vigor é Nulo, pego valores de Crescimento para Vigor de acordo 
     * com os modificadores que tiver (como "Proteção em vez de Vigor").
     */
    if(character.abilities[1].isNull) {
        return getGrowthShrinkRanksByTrait(2003, character.powers) + allTough;
    }
    return getAbilityRankByDefenseID(2003, character) + allTough;
}

/**
 * Retorna valor aumentado da Defesa.
 * @param {number} defenseID ID da Defesa
 * @param {Character} character Personagem a buscar
 * @returns {number} Graduações Aumentadas
**/
export function getEnhancedDefense(defenseID: number, character: Character): number {
    let total: number = 0;
    // Graduação base
    total += findEnhancements(defenseID, character);
    if(defenseID === 2003) {
        if(!character.abilities[1].isNull) return total;
    }
    total += getGrowthShrinkRanksByTrait(defenseID, character.powers);
    return total;
}