import Character from "../../Types/Character";
import { Advantage, ImprovedCritical } from "../../Types/CharactersTraits/Advantage";
import { EquipArray, Equipment, MultipleEquipments, PowerEquipment } from "../../Types/CharactersTraits/Equipment";
import { Damage, MultiplePowers, Power, PowerArray } from "../../Types/CharactersTraits/Power";
import { CombatSkill, Skill } from "../../Types/CharactersTraits/Skill";
import { findEnhancedAdvantage, findEnhancements, getEnhancedAdvantageRanks } from "./FindEnhancements";
import { containsModifier, findParent, findPowerByID, getModifierRank } from "./FindPower";
import { getBaseRank, typeOfPower } from "../TraitRendering/PowerRendering";
import { typeOfSkill } from "../TraitRendering/TraitsRendering";
import { typeOfEquip } from "../TraitRendering/EquipmentRendering";
import { findEquipmentPower } from "./FindEquipment";
import { containsAdvantage, findAdvantage, getEnhancedAbilityByID } from "./FindTrait";

/**
 * Informa o total de iniciativa de um Personagem.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Bônus de Iniciativa.
**/
export function findInitiative(character: Character): number {
    let sumInit: number = 0;
    let abilityRanks: number = 0; 
    
    // Se contém velocidade do Pensamento, usa Intelecto.
    if(containsAdvantage(4096, character)) {
        abilityRanks = character.abilities[5].rank + findEnhancements(character.abilities[5].id, character);
    }
    // Abilities[2]: Agilidade
    else abilityRanks = character.abilities[2].rank + findEnhancements(character.abilities[2].id, character);
    
    // Iniciativa Aprimorada: 4061
    let advantageInitiative: number = 0;
    let adv: (Advantage | undefined) = findAdvantage(4061, character.advantages);
    if(adv !== undefined) advantageInitiative += adv.rank;
    
    // Vantagem Aumentada
    let enhancedInitiative: number = 0;
    let listAdv = findEnhancedAdvantage(4061, character.powers);
    for(let enhAdv of listAdv) enhancedInitiative += enhAdv.rank;

    sumInit += abilityRanks;
    sumInit += (advantageInitiative * 4);
    sumInit += (enhancedInitiative * 4);

    return sumInit;
}

/**
 * Informa o bônus de acerto corpo-a-corpo.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Bônus de Acerto Corpo-a-corpo.
**/
export function findCloseCombatBonus(character: Character): number {
    let sum: number = 0;
    // Abilities[4]: Luta
    let abilityRanks = character.abilities[4].rank + findEnhancements(character.abilities[4].id, character);
    
    let advantageRanks: number = 0;
    // Ataque Corpo-a-corpo: 4013
    let adv: (Advantage | undefined) = findAdvantage(4013, character.advantages);
    if(adv !== undefined) advantageRanks += adv.rank;

    // Ataque Corpo-a-corpo Aumentado
    let enhancedAdvRanks: number = 0;
    let listAdv = findEnhancedAdvantage(4013, character.powers);
    for(let enhAdv of listAdv) enhancedAdvRanks += enhAdv.rank;

    sum += abilityRanks;
    sum += advantageRanks;
    sum += enhancedAdvRanks;

    return sum;
}

/**
 * Informa o bônus de acerto À Distância.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Bônus de Acerto À Distância.
**/
export function findRangedCombatBonus(character: Character): number {
    let sum: number = 0;
    
    // Abilities[3]: Destreza
    let abilityRanks = character.abilities[3].rank + findEnhancements(character.abilities[3].id, character);
    
    let advantageRanks: number = 0;
    // Ataque A Distância: 4011
    let adv: (Advantage | undefined) = character.advantages.filter(
        (elem: Advantage) => elem.id === 4011)[0];
    if(adv !== undefined) advantageRanks += adv.rank;

    // Ataque A Distância Aumentado
    let enhancedAdvRanks: number = 0;
    let listAdv = findEnhancedAdvantage(4011, character.powers);
    for(let enhAdv of listAdv) enhancedAdvRanks += enhAdv.rank;

    sum += abilityRanks + advantageRanks + enhancedAdvRanks;

    return sum;
}

/**
 * Encontro a lista de Perícias de Combate.
 * @param {Skill[]} extraSkills Perícias extras do Personagem
 * @returns {CombatSkill[]} Lista de Perícias de Combate.
**/
export function filterCombatSkills(extraSkills: Skill[]): CombatSkill[] {
    let attackList: CombatSkill[] = [];
    attackList = (extraSkills.filter(elem => (typeOfSkill(elem) === 2 || typeOfSkill(elem) === 3)) as CombatSkill[]);
    return attackList;
}

/**
 * Informo o bônus de acerto relacionado ao poder, sendo Perícias e Modificadores de Poder.
 * @param {number} powerID ID do Poder.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Bônus de Acerto para aquele determinado Poder.
**/
export function powerHitBonus(powerID: number, character: Character): number {

    let power: (Power | undefined) = undefined;
    let powerRanks: number = 0;
    if(powerID >= 3) {
        power = findPowerByID(powerID, character.powers);
        if(power !== undefined) {
            // Pego bônus de Acurado: 10001.
            if(containsModifier(power, 10001))
                powerRanks += (getModifierRank(power, 10001) * 2);
            // Pego penalidade de Impreciso: 11013.
            if(containsModifier(power, 11013))
                powerRanks -= (getModifierRank(power, 11013) * 2);
        }
        else { power = findEquipmentPower(character.equipment, powerID); }
    }
    
    let combatSkills: CombatSkill[] = filterCombatSkills(character.extraSkills);
    // Pesquiso por Bônus de Perícias.
    let targetCombatSkills: CombatSkill[] = combatSkills.filter(
        (elem) => elem.chosenAttacks.list.includes(powerID)
    );

    let isStructure: boolean = (power) ? ((typeOfPower(power!.effectID) === MultiplePowers) 
        || (typeOfPower(power!.effectID) === PowerArray)) 
        : false; 

    let skillRanks: number = 0; 
    for(let skill of targetCombatSkills) {
        if(power && !isStructure) {
            let isValidSkillRank: boolean = (skill.isRanged && power.rangeID === 2) || (!skill.isRanged && power.rangeID === 1);
            if(isValidSkillRank) skillRanks += skill.rank + findEnhancements(skill.id, character);
        }
        else skillRanks += skill.rank + findEnhancements(skill.id, character);
    }

    return (skillRanks + powerRanks);
}

/**
 * Informo o bônus de Perícia de Combate para um determinado Poder.
 * @param {number} powerID ID do Poder.
 * @param {Character} character Personagem a calcular as informações.
 * @param {boolean} isRanged Se o poder é perto ou À distância
 * @returns {number} Bônus de Perícia.
**/
export function getCombatSkillBonus(powerID: number, character: Character, isRanged: boolean): number {
    
    // Pesquiso por Bônus de Perícias.
    let combatSkills: CombatSkill[] = filterCombatSkills(character.extraSkills);

    let targetCombatSkills: CombatSkill[] = combatSkills.filter(
        (elem: CombatSkill) => (
            elem.chosenAttacks.list.includes(powerID) && elem.isRanged === isRanged
            )
    );
    
    let skillRanks: number = 0; 
    for(let skill of targetCombatSkills) {
        skillRanks += skill.rank + findEnhancements(skill.id, character);
    }

    return skillRanks;
}

/**
 * Informa o bônus total de um Efeito.
 * @param {number} powerID ID do Poder.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number}
**/
export function totalPowerHitBonusByID(powerID: number, character: Character): number {
    if(powerID < 2) return findCloseCombatBonus(character) + powerHitBonus(powerID, character);
    if(powerID === 2) return findRangedCombatBonus(character) + powerHitBonus(powerID, character);
    
    let power: (Power | undefined) = findPowerByID(powerID, character.powers);
    if(power === undefined) return 0;

    let rangeBonus: number = 0;
    if(power.rangeID === 1) rangeBonus += findCloseCombatBonus(character);
    else rangeBonus += findRangedCombatBonus(character);
    
    let structuresBonuses: number = getParentBonuses(power, character);

    return (rangeBonus + powerHitBonus(power.id, character) + structuresBonuses);
}


/**
 * Busca e retorna bônus de Acerto para um Equipamento.
 * @param {Power} equipPower Poder do Equipamento.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Bônus de Acerto do Equipamento.
 **/
export function totalEquipHitBonus(equipPower: Power, character: Character): number {
    let hitBonus: number = 0;
    if(equipPower.rangeID === 1) {
        hitBonus += findCloseCombatBonus(character) + powerHitBonus(equipPower.id, character);
    }
    if(equipPower.rangeID === 2) {
        hitBonus += findRangedCombatBonus(character) + powerHitBonus(equipPower.id, character);
    }

    // Pego bônus de Acurado: 10001.
    if(containsModifier(equipPower, 10001)) {
        hitBonus += (getModifierRank(equipPower, 10001) * 2);
    }
    // Pego penalidade de Impreciso: 11013.
    if(containsModifier(equipPower, 11013)) {
        hitBonus -= (getModifierRank(equipPower, 11013) * 2);
    }
    
    return hitBonus;
}

/**
 * Busco bônus de Acerto de Perícias dos pais do poder, para agregar ao mesmo.
 * @param {Power} power Poder qual queremos encontrar os bônus dos pais.
 * @param {Character} character Personagem para buscar as informações.
 * @returns {number}
**/
function getParentBonuses(power: Power, character: Character): number {
    let bonuses: number = 0;
    let parent: (Power|undefined) = undefined;
    let currPower: (Power) = power;
    do {
        parent = findParent(currPower.id, character.powers);
        if(parent) {
            bonuses += getCombatSkillBonus(parent.id, character, power.rangeID === 2);
            currPower = parent;
        }
    } while(parent !== undefined);

    return bonuses;
}

/**
 * Busco as vantagens de Crítico Aprimorado de um Ataque.
 * @param {number} attackID ID do Ataque.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {ImprovedCritical[]} Lista de vantagens Críticos Aprimorados.
**/
export function findImprovedCriticalAdvantages(attackID: number, character: Character): ImprovedCritical[] {
    let critList: ImprovedCritical[] = [];

    let enhancedCritList: ImprovedCritical[] = findEnhancedAdvantage(4039, character.powers) as ImprovedCritical[];
    let improvedCritList: ImprovedCritical[] = character.advantages.filter(elem => elem.id === 4039) as ImprovedCritical[];

    critList = enhancedCritList.concat(improvedCritList).filter((elem: ImprovedCritical) => elem.chosenAttacks.list.includes(attackID));

    return critList;
}

/**
 * Informo as graduações de vantagens de Crítico Aprimorado de um Ataque.
 * @param {number} attackID ID do Ataque.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Quantidade de graduações de Crítico Aprimorado.
**/
export function findImprovedCriticalRanks(attackID: number, character: Character): number {

    let critRanks: number = getImprovedCriticalRankAdvs(attackID, character);

    // Procurar Crítico Aprimorado nos em Dano.
    let power: (Power | undefined) = findPowerByID(attackID, character.powers) || findEquipmentPower(character.equipment, attackID);
    if(power) {
        if(typeOfPower(power.effectID) === Damage) {
            if (containsModifier(power, 501311)) critRanks += getModifierRank(power, 501311);
        }
        critRanks += getParentCriticalHit(power, character);
    }

    return (critRanks > 4) ? 4 : critRanks;
}

/**
 * Função auxiliar
 * Pegar todas graduações de vantagem para Crítico Aprimorado para um determinado
 * poder. 
 * Separad do FindImprovedCriticalRanks em virtude de ser necessário pegar os 
 * poderes pais sem chamada recursiva.
 * @param attackID ID do Ataque.
 * @param character Personagen para pegar os Dados.
 * @returns 
**/
function getImprovedCriticalRankAdvs(attackID: number, character: Character): number {
    let critList: ImprovedCritical[] = findImprovedCriticalAdvantages(attackID, character);

    let critRanks: number = 0;
    critRanks += critList.reduce((total, crit) => {return total + crit.rank}, 0);

    return critRanks;
}

function getParentCriticalHit(power: Power, character: Character): number {
    let moreCrits: number = 0;
    let parent: (Power|undefined) = undefined;
    let currPower: (Power) = power;
    do {
        parent = findParent(currPower.id, character.powers);
        if(parent) {
            moreCrits += getImprovedCriticalRankAdvs(parent.id, character);
            currPower = parent;
        }
    } while(parent !== undefined);

    return moreCrits;
}

/**
 * Informa as graduações de Dano para Arremesso.
 * @param {Character} character Personagem a calcular as informações.
 * @returns {number} Graduações de Dano de Arremesso.
**/
export function throwDamageRanks(character: Character): number {
    let throwRanks: number = getEnhancedAbilityByID(1001, character);
    throwRanks += getEnhancedAdvantageRanks(4067, character.powers);
    if(containsAdvantage(4067, character)) 
        throwRanks += findAdvantage(4067, character.advantages)!.rank
    return throwRanks;
}

/**
 * Informa o bônus de Resistência de Armaduras.
 * @param {Equipment[]} equipments Lista de Equipamentos.
 * @returns {number} Graduações de Resistência de Armaduras.
**/
export function findArmorBonus(equipments: Equipment[]): number {
    let bonus = 0;
    let structBonus: number = 0;
    let powerEquip: PowerEquipment;
    for(let equip of equipments) {
        if((typeOfEquip(equip) === EquipArray)) {
            structBonus = findArmorBonus((equip as EquipArray).equipments);
            if(structBonus > bonus) bonus = structBonus;
        }

        if((typeOfEquip(equip) === MultipleEquipments)) {
            structBonus = findArmorBonus((equip as MultipleEquipments).equipments);
            if(structBonus > bonus) bonus = structBonus;
        }

        if(!(typeOfEquip(equip) === PowerEquipment)) continue;
        powerEquip = equip as PowerEquipment;

        if(!powerEquip.isActive) continue;

        // Proteção
        if(powerEquip.power.effectID === 5030) {
            if(getBaseRank(powerEquip.power) > bonus) 
                bonus = getBaseRank(powerEquip.power);
        }
    }

    return bonus;
}