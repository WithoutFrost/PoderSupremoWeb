import Character from "../Types/Character";
import { Journal } from "../Types/CharactersTraits/Journal";
import { Modifier } from "../Types/CharactersTraits/Modifier";
import { MultiplePowers, Power, Variable } from "../Types/CharactersTraits/Power";
import { ExpertiseSkill, Skill } from "../Types/CharactersTraits/Skill";
import { throwDamageRanks, totalPowerHitBonusByID } from "./FindInCharacter/FindBonus";
import { containsModifier, getModifier } from "./FindInCharacter/FindPower";
import { getEnhancedAbilityByID } from "./FindInCharacter/FindTrait";
import { getTotalDefense, getTotalToughness } from "./GetRanks/Defense";
import { getTotalSkill } from "./GetRanks/Skills";
import { getBaseRank, typeOfPower } from "./TraitRendering/PowerRendering";
import { typeOfSkill } from "./TraitRendering/TraitsRendering";

/**
 * Informa o Nível de Poder do personagem Personagem de Mestre..
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - Número do Nível de Poder.
**/
export function getPowerLevel(character: Character): number {
    if(character.isPC) return fullPowerLevel(character);
    
    let topPL: number = 0;
    // Defenses
    topPL = getBiggestDefense(character);
    // Skills
    let biggestSkill: number = getBiggestSkill(character);
    topPL = Math.max(biggestSkill, topPL);
    // Powers
    let biggestPower: number = getBiggestPower(character.powers);
    topPL = Math.max(biggestPower, topPL);
    // Offensive
    let biggestOffensive: number = getBiggestOffensive(character);
    topPL = Math.max(biggestOffensive, topPL);
    
    character.powerLevel = topPL; 
    
    return topPL;
}

/**
 * Adquire o total de Nível de Poder do personagem, 
 * juntando com sua progressão.
 * @param {Character} character Personagem a buscar a progressão.
 * @returns {number} Nível de Poder total.
**/
function fullPowerLevel(character: Character): number {
    let journals: Journal[] = character.journals;

    let journalsPL: number = journals.reduce((total, journal) => { return total + ((journal.active) ? journal.powerLevel : 0); }, 0);
    let powerLevel: number = character.powerLevel;
    return (journalsPL + powerLevel);
}

export function getFullPoints(character: Character): number {
    let journals: Journal[] = character.journals;

    let journalsPL: number = journals.reduce((total, journal) => { return total + ((journal.active) ? journal.powerPoints : 0); }, 0);
    let totalCharPoints: number = character.totalPoints;
    return (journalsPL + totalCharPoints);
}

/**
 * Informa o Nível de Poder a partir dos valores de Defesas.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - O maior Nível de Poder a partir das Defesas.
**/
function getBiggestDefense(character: Character): number {
    let topPL: number = 0;

    let totalDodge: number = getTotalDefense(2001, character);
    let totalParry: number = getTotalDefense(2002, character);
    let totalToughness: number = getTotalToughness(character);
    let totalFortitude: number = getTotalDefense(2004, character);
    let totalWill: number = getTotalDefense(2005, character);

    // Base Value
    topPL = Math.max((totalDodge + totalToughness), (totalParry + totalToughness),
        (totalFortitude + totalWill));

    return Math.ceil(topPL / 2);
}

/**
 * Informa o Nível de Poder a partir dos valores de Perícias.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - O maior Nível de Poder a partir das Perícias.
**/
function getBiggestSkill(character: Character): number {
    let topPL: number = 0;

    let expertiseList: ExpertiseSkill[] = character.extraSkills.filter(
        elem => typeOfSkill(elem) === 1) as ExpertiseSkill[];
    
    let skillList: Skill[] = character.skills.concat(expertiseList);
    let skillPL: number = 0;
    for(let skill of skillList) {
        skillPL = (getTotalSkill(skill, character));
        topPL = Math.max(skillPL, topPL);
    }
    return (topPL - 10);
}

/**
 * Informa o Nível de Poder a partir dos valores de Poderes.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - O maior Nível de Poder a partir das Poderes.
**/
function getBiggestPower(powers: Power[]): number {
    let topPL: number = 0;
    for(let power of powers) {
        if(power.rangeID < 1 || power.rangeID > 3) continue;
        
        // Se sou Área ou Alcance Percepção
        if(power.rangeID === 3 || containsModifier(power, 10010)) {
            topPL = Math.max(getBaseRank(power), topPL);
        }
        if(typeOfPower(power.effectID) === MultiplePowers) {
            topPL = Math.max(getBiggestPower((power as MultiplePowers).powers), topPL);
        }
        if(typeOfPower(power.effectID) === Variable) {
            topPL = Math.max(getBiggestPower((power as Variable).powers), topPL);
        }
        topPL = Math.max(getBiggestPower(power.alternateEffects), topPL);
    }
    return topPL;
}

/**
 * Informa o Nível de Poder a partir dos valores das Ofensivas.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - O maior Nível de Poder a partir das Ofensivas.
**/
function getBiggestOffensive(character: Character): number {
    let topPL: number = 0;

    let unarmed: number = totalPowerHitBonusByID(0, character) + getEnhancedAbilityByID(1001, character);
    let grab: number    = totalPowerHitBonusByID(1, character) + getEnhancedAbilityByID(1001, character);
    let thrown: number  = totalPowerHitBonusByID(2, character) + throwDamageRanks(character);
    
    topPL = Math.max(unarmed, grab, thrown);

    topPL = Math.max(getBiggestPowerOffensive(character, character.powers), topPL);

    return Math.ceil(topPL / 2);
}

/**
 * Informa o Nível de Poder a partir dos valores do Poder Ofensivo.
 * @param {Character} character - Personagem a ser calculado.
 * @returns {number} - O maior Nível de Poder a partir das Poder Ofensivo.
**/
function getBiggestPowerOffensive(character: Character, powers: Power[]): number {
    let topPL: number = 0;
    let totalHitBonus: number;
    let powerRank: number;

    for(let power of powers) {

        if(typeOfPower(power.effectID) === MultiplePowers) {
            topPL = Math.max(getBiggestPowerOffensive(character, (power as MultiplePowers).powers), topPL);
        }
        if(typeOfPower(power.effectID) === Variable) {
            topPL = Math.max(getBiggestPowerOffensive(character, (power as Variable).powers), topPL);
        }
        
        topPL = Math.max(getBiggestPowerOffensive(character, power.alternateEffects), topPL);      
        
        if(power.rangeID < 1 || power.rangeID > 3) continue;

        // Se contenho Área.
        if(containsModifier(power, 10010)) {
            let areaMod: Modifier = getModifier(power, 10010)!;
            let areaParcial: number = areaMod.parcial;
            let baseRank: number = getBaseRank(power);
            powerRank = (baseRank - areaParcial) * 2;
            topPL = Math.max(powerRank, topPL);
        }
        else {
            totalHitBonus = totalPowerHitBonusByID(power.id, character);
            powerRank = getBaseRank(power);
            topPL = Math.max((totalHitBonus + powerRank), topPL);
        }
    }
    return topPL;
}