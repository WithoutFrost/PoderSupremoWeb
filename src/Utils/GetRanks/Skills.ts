import Character from "../../Types/Character";
import { Ability } from "../../Types/CharactersTraits/Ability";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { CombatSkill, ExpertiseSkill, Skill } from "../../Types/CharactersTraits/Skill";
import { findEnhancedAdvantage, findEnhancements, getGrowthShrinkRanksByTrait } from "../FindInCharacter/FindEnhancements";
import { containsAdvantage, findAdvantage, getEnhancedAbilityByID } from "../FindInCharacter/FindTrait";
import { typeOfSkill } from "../TraitRendering/TraitsRendering";
import { findAbilityByID } from "./Abilities";


/**
 * Busco a Habilidade referente a Perícia associada.
 * @param {Skill} skill - ID da Perícia.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {Ability} - Habilidade encontrada.
 */
export function findAbilityBySkill(skill: Skill, character: Character): Ability {
    
    if(typeOfSkill(skill) > 0) {
        switch(typeOfSkill(skill)) {
            default: return character.abilities[0];
            // Especialidade - Intelecto.
            case 1: 
                let abilityExp: Ability|undefined = findAbilityByID((skill as ExpertiseSkill).abilityID, character);
                if(abilityExp) return abilityExp;
                else return character.abilities[5];
            // Combate À Distância - Destreza
            case 2: return character.abilities[3];
            // Combate Corpo-a-corpo - Luta
            case 3: return character.abilities[4];
        }
    }

    switch(skill.id){
        default: return character.abilities[0];
        //  Acrobacias, Furtividade
        case 3001: 
        case 3004: return character.abilities[2];
        // Atletismo
        case 3002: return character.abilities[0];
        // Enganação, Intimidação, Persuasão.
        case 3003:
        case 3005:
        case 3009: return character.abilities[7];
        // Intuição, Percepção
        case 3006:
        case 3008: return character.abilities[6];
        // Investigação, Tecnologia, Tratamento
        case 3007:
        case 3011:
        case 3012: return character.abilities[5];
        // Prestidigitação, Veículos
        case 3010:
        case 3013: return character.abilities[3];
    }
}

/**
 * Informo o total de graduações da Habilidade, com valores aumentados, de uma Perícia.
 * @param {Skill} skill - Perícia a ser buscada.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Graduações da Habilidade.
 */
export function getAbilityRankBySkill(skill: Skill, character: Character): number {
    
    if(typeOfSkill(skill) > 0) {
        switch(typeOfSkill(skill)) {
            default: return 0;
            // Especialidade - Depende da Especialidade.
            case 1: return getEnhancedAbilityByID((skill as ExpertiseSkill).abilityID, character);
            // Combate À Distância - Destreza
            case 2: return getEnhancedAbilityByID(1004, character);
            // Combate Corpo-a-corpo - Luta
            case 3: return getEnhancedAbilityByID(1005, character);
        }
    }

    switch(skill.id){
        default: return 0;
        //  Acrobacias, Furtividade
        case 3001: 
        case 3004: return getEnhancedAbilityByID(1003, character);
        // Atletismo
        case 3002: return getEnhancedAbilityByID(1001, character);
        // Enganação, Intimidação, Persuasão.
        case 3003:
        case 3005:
        case 3009: return getEnhancedAbilityByID(1008, character);
        // Intuição, Percepção
        case 3006:
        case 3008: return getEnhancedAbilityByID(1007, character);
        // Investigação, Tecnologia, Tratamento
        case 3007:
        case 3011:
        case 3012: return getEnhancedAbilityByID(1006, character);
        // Prestidigitação, Veículos
        case 3010:
        case 3013: return getEnhancedAbilityByID(1004, character);
    }
}

/**
 * Informo o total de graduações de uma Perícia, com valores aumentados.
 * @param {Skill} skill - Perícia a ser buscada.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Graduações totais da Perícia.
 */
export function getTotalSkill(skill: Skill, character: Character): number {
    let skillRanks: number = 0;
    skillRanks += skill.rank;
    skillRanks += findEnhancements(skill.id, character);
    skillRanks += getAbilityRankBySkill(skill, character);
    skillRanks += getGrowthShrinkRanksByTrait(skill.id, character.powers);
    if((skill as CombatSkill).isRanged !== undefined) {
        skillRanks += getAdvantageHitBonus(character, (skill as CombatSkill).isRanged);
    }
    return skillRanks;
}

/**
 * Informa graduações de Vantagem de Ataque para Perícias de Combate.
 * @param {Character} character - Personagem qual será calculado.
 * @param {boolean} isRanged - Se perícia de Combate é À Distância
 * @returns {number} - Graduações de Vantagens de Ataque.
 */
export function getAdvantageHitBonus(character: Character, isRanged: boolean): number {
    let bonusRanks: number = 0;
    let advID: number = (isRanged) ? 4011 : 4013;
    let doSearch: boolean = containsAdvantage(advID, character);
    if(doSearch) {
        let enhancedAdvs: Advantage[] = findEnhancedAdvantage(advID, character.powers);
        bonusRanks += findAdvantage(advID, character.advantages)!.rank
        + enhancedAdvs.reduce((total, adv) => { return total + adv.rank }, 0);
    }
    return bonusRanks;
}