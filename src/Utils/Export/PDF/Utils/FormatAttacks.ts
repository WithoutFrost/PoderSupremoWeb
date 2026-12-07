import Character from "../../../../Types/Character";
import { Equipment } from "../../../../Types/CharactersTraits/Equipment";
import { Modifier } from "../../../../Types/CharactersTraits/Modifier";
import { Affliction, Power } from "../../../../Types/CharactersTraits/Power";
import { findImprovedCriticalRanks, throwDamageRanks, totalEquipHitBonus, totalPowerHitBonusByID } from "../../../FindInCharacter/FindBonus";
import { containsModifier, findEffectName, findParentName, findPowerByID, getModifier } from "../../../FindInCharacter/FindPower";
import { getEnhancedAbilityByID, getGrabRank } from "../../../FindInCharacter/FindTrait";
import { areaDescription, getBaseRank } from "../../../TraitRendering/PowerRendering";
import { AttackData } from "./Types/CharacterDataTypes";

export default function formatAttack(power: Power, character: Character, isEquipment: boolean): AttackData {
    let attackData: AttackData;
    let hitBonus: number;
    let crit: number;

    let areaMod: (Modifier|undefined);
    let isFullArea: boolean = false;
    
    if(!power) throw new Error("Ataque não encontrado");

    let powerRanks: number = getBaseRank(power);
    let baseCD: number = (power.effectID === 5013 || containsModifier(power, 0)) ? 15 : 10;
    
    hitBonus = (!isEquipment) ? totalPowerHitBonusByID(power.id, character) : totalEquipHitBonus(power, character);
    crit = findImprovedCriticalRanks(power.id, character)
    
    areaMod = getModifier(power, 10010);
    
    if(areaMod) isFullArea = (areaMod.parcial === 0);

    let alternateResistance: (Modifier|undefined) = getModifier(power, 10030);
    let powerResistence: string = (alternateResistance) ? alternateResistance.traitText : power.resistedBy

    attackData = {
        id: power.id,
        name: power.name,
        effect: findEffectName(power.effectID),
        resistedBy: powerResistence,
        hitBonus: hitBonus,
        parentName: findParentName(power.id, character.powers),
        cd: baseCD + powerRanks,
        crit: (20 - crit),

        range: power.rangeID,
        isArea: (areaMod !== undefined),
        isFullArea: isFullArea,
        areaRanks: (!isFullArea && areaMod) ? (powerRanks - areaMod.parcial) : powerRanks,
        isEquip: false,
    };

    // Se tem Área
    let areaDescrip: string = (!areaMod) ? '' : `${areaMod.traitText} em ${areaDescription(areaMod.traitText, areaMod.rank)}`;
    attackData.areaDescription = areaDescrip;

    // Se Aflição
    if(power.effectID === 5001) {
        if((power as Affliction).overcomedBy.length > 0) {
            attackData.overcomedBy = (power as Affliction).overcomedBy;
        }

        if((power as Affliction).conditions.firstDegree.length > 0) {
            attackData.firstDegree = (power as Affliction).conditions.firstDegree;
        }
        if((power as Affliction).conditions.secondDegree.length > 0) {
            attackData.secondDegree = (power as Affliction).conditions.secondDegree;
        }
        if((power as Affliction).conditions.thirdDegree.length > 0) {
            attackData.thirdDegree = (power as Affliction).conditions.thirdDegree;
        }
    }

    return attackData;
}

export function formatBaseAttacks(character: Character): AttackData[] {
    let unarmedData: AttackData;
    
    let hitBonus: number = totalPowerHitBonusByID(0, character);
    
    // ********************
    // Desarmado
    let ranks: number = getEnhancedAbilityByID(1001, character);
    //      Crítico
    let crit: number = findImprovedCriticalRanks(0, character);
    crit = (crit > 4) ? 4 : crit;

    unarmedData = {
        id: 0,
        name: 'Desarmado',
        effect: 'Dano',
        resistedBy: 'Resistência',
        hitBonus: hitBonus,
        parentName: '',
        cd: 15 + ranks,
        crit: (20 - crit),
        isArea: false,
        isFullArea: false,
        range: 1,
        areaRanks: 0,
        isEquip: false,
    };
    
    // ********************
    // Agarrar
    let grabData: AttackData;

    hitBonus = totalPowerHitBonusByID(1, character);
    ranks = getGrabRank(character);
    crit = findImprovedCriticalRanks(1, character);
    crit = (crit > 4) ? 4 : crit;

    grabData = {
        id: 1,
        name: 'Agarrar',
        effect: 'Especial',
        resistedBy: 'Esquiva ou Força/Acrobacias ou Atletismo',
        hitBonus: hitBonus,
        parentName: '',
        cd: 10 + ranks,
        crit: (20 - crit),
        isArea: false,
        isFullArea: false,
        range: 1,
        areaRanks: 0,
        isEquip: false,
        firstDegree: 'Imóvel e Vulnerável',
        secondDegree: 'Imóvel, Indefeso, Prejudicado'
    }

    // *****************
    // Arremessar
    let throwData: AttackData;

    hitBonus = totalPowerHitBonusByID(2, character);
    crit = findImprovedCriticalRanks(2, character);
    crit = (crit > 4) ? 4 : crit;
    ranks = throwDamageRanks(character)

    throwData = {
        id: 2,
        name: 'Arremesso',
        effect: 'Dano',
        resistedBy: 'Resistência',
        hitBonus: hitBonus,
        parentName: '',
        cd: 15 + ranks,
        crit: (20 - crit),
        isArea: false,
        isFullArea: false,
        range: 2,
        areaRanks: 0,
        isEquip: false,
    }

    return [unarmedData, grabData, throwData]
}