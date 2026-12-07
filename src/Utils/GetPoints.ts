import Character from "../Types/Character";
import TextTrait from "../Types/CharactersTraits/TextTrait";
import { equipmentSpent } from "./TraitRendering/EquipmentRendering";
import { powerPointSpent } from "./TraitRendering/PowerPoints";

/**
 * Informa o total gasto em um Personagem.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total dos Pontos do Personagem.
**/
export function totalCharacterSpent(character: Character): number {
    return abilitiesSpent(character) 
    + defensesSpent(character) 
    + advantagesSpent(character) 
    + skillsSpent(character) 
    + powersSpent(character);
}

/**
 * Informa o total gasto de Habilidades de um Personagem.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total de Pontos gastos em Habilidades.
 **/
export function abilitiesSpent(character: Character): number {
    let abilitySpent: number = 0;
    for(let ability of character.abilities) abilitySpent += (ability.rank * 2);
    return abilitySpent;
}

/**
 * Informa o total gastos em Vantagens de um Personagem.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total de Pontos gastos em Vantagens.
 **/
export function advantagesSpent(character: Character): number {
    let advantageSpent: number = 0;
    for(let advantage of character.advantages) advantageSpent += (advantage.rank);
    advantageSpent += Math.ceil(Math.log2(character.languages.length));
    advantageSpent += Math.ceil(equipmentsSpent(character)/5);
    return advantageSpent;
}

/**
 * Informa o total gastos em Defesas de um Personagem.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total de Pontos gastos em Defesas.
 **/
export function defensesSpent(character: Character): number {
    let defenseSpent: number = 0;
    defenseSpent = character.defenses[0].rank 
    + character.defenses[1].rank 
    // Resistência não soma nada.
    + character.defenses[3].rank 
    + character.defenses[4].rank;
    return defenseSpent;
}

/**
 * Informa o total gasto de Equipamentos.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total gasto em Equipamentos.
**/
export function equipmentsSpent(character: Character): number {
    return (character.equipment.reduce((total, equip) => {
        return total + equipmentSpent(equip)
    }, 0));
}

/**
 * 
 * @param {TraitText[]} languageList = Lista de Idiomas.
 * @returns {number}
**/
export function languageSpent(languageList: TextTrait[]): number {
    return Math.ceil(Math.log2(languageList.length));
}

/**
 * Informa o total gastos em Perícias de um Personagem.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total de Pontos gastos em Perícias.
**/
export function skillsSpent(character: Character): number {
    let skillSpent: number = 0;
    for(let skill of character.skills.concat(character.extraSkills)) 
        skillSpent += skill.rank;
    return Math.ceil(skillSpent/2);
}

/**
 * Informa o total gastos em Poderes de um Personagem.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total de Pontos gastos em Poderes.
**/
export function powersSpent(character: Character): number {
    return (character.powers.reduce((total, power) => {return total + powerPointSpent(power)}, 0));
}

/**
 * Informa o total de graduações de Perícias.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Total de graduações em Perícias.
**/
export function skillsRank(character: Character): number {
    return (character.skills.concat(character.extraSkills).reduce(
        (total, skill) => {return total + skill.rank}, 0));
}