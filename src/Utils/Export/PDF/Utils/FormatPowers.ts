import { Advantage } from "../../../../Types/CharactersTraits/Advantage";
import { EffectOption } from "../../../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions, TraitEnhancement } from "../../../../Types/CharactersTraits/Power";
import TextTrait from "../../../../Types/CharactersTraits/TextTrait";
import { findEffectName, getModifier } from "../../../FindInCharacter/FindPower";
import { powerPointSpent } from "../../../TraitRendering/PowerPoints";
import { findBiggest, getBaseRank, powerAction, powerDuration, powerRange, showRanks } from "../../../TraitRendering/PowerRendering";
import { optionBenefits, powerBenefits, sortTraitList } from "../../../TraitRendering/TraitsRendering";
import { formatAdvantage } from "./FormatData";
import { EnhancedTraitData, ModifierData, PowerData, PowerOptionData } from "./Types/CharacterDataTypes";

export function formatPower(power: Power): PowerData {   
    let powerData: PowerData;
    powerData = {
        id: power.id,
        name: power.name,
        effect: findEffectName(power.effectID),
        effectID: power.effectID,

        rank: (power.effectID === 5013 ? power.rank : getBaseRank(power)),
        showRank: showRanks(power),

        resistedBy: power.resistedBy,
        affectedTrait: power.affectedTrait,

        action: powerAction(power.actionID),
        range: powerRange(power.rangeID),
        duration: powerDuration(power.durationID),
        
        flats: sortTraitList(power.flats.map((elem: Modifier) => formatModifier(elem))),
        extras: sortTraitList(power.extras.map((elem: Modifier) => formatModifier(elem))),
        flaws: sortTraitList(power.flaws.map((elem: Modifier) => formatModifier(elem))),
        
        removable: power.removable,
        
        isAlternateEffect: power.isAlternateEffect,
        isDynamicEffect: power.isDynamicEffect,
        
        descriptors: power.descriptors.map((elem: TextTrait) => elem.text),
        description: power.description,
        powerBenefits: powerBenefits(power),
        
        enhancedAdvantages: power.enhancedAdvantages.map((elem: Advantage) => formatAdvantage(elem)),
        alternativeEffects: power.alternateEffects.map((elem: Power) => formatPower(elem)),
        extraEfforts: power.extraEfforts.map((elem: Power) => formatPower(elem)),
        
        totalSpent: powerPointSpent(power),
    }

    switch(power.effectID) {
        // Arranjo
        case 5042: 
            let biggest: (Power | undefined) = findBiggest(power as PowerArray);
            powerData.biggest = (biggest !== undefined) ? biggest.name : 'Nenhum';
            break;
        // Aflição
        case 5001: 
            // Condição Variável 500102
            let variableDegree: Modifier | undefined = getModifier(power, 500102);
            if(!variableDegree) powerData.variableDegree = 0;
            else {
                switch(variableDegree.traitText) {
                    case 'Primeiro': powerData.variableDegree = 1; break;
                    case 'Segundo': powerData.variableDegree = 2; break;
                    case 'Terceiro': powerData.variableDegree = 3; break;
                    default: powerData.variableDegree = 4; break;
                }
            }
            
            // Grau Limitado 500105
            let limitedDegree: Modifier | undefined = getModifier(power, 500105);
            if(!limitedDegree) powerData.limitedDegree = 0;
            else powerData.limitedDegree = limitedDegree.rank;

            powerData.overcomedBy = (power as Affliction).overcomedBy;
            powerData.firstDegree = (power as Affliction).conditions.firstDegree;
            powerData.secondDegree = (power as Affliction).conditions.secondDegree;
            powerData.thirdDegree = (power as Affliction).conditions.thirdDegree;
            break;
        // Dano
        case 5013: 
            powerData.strengthBased = (power as Damage).strengthBased;
            powerData.strengthRanks = (power as Damage).strengthRanks;
            break;
        // Opções de Poder
        case 5003: 
        case 5004: 
        case 5007: 
        case 5009: 
        case 5020: 
        case 5027: 
        case 5035: 
            powerData.powerOptions = (power as PowerOptions).powerOptions.map((elem: EffectOption) => formatPowerOption(elem));
            break;
        // Característica Aumentada
        case 5006: 
            powerData.enhancedTraits = (power as EnhancedTrait).enhancedTraits.map((elem: TraitEnhancement) => formatEnhancedTraitData(elem))
            break;
        /**
         * Dispositivo 5043
         * Efeitos Ligados 5045
         * Múltiplos Efeitos 5046
         * Forma Alternativa 5048
         * Variável 5038
        **/
        case 5043:
        case 5048:
        case 5045: 
        case 5046: 
        case 5038: 
            powerData.powers = (power as (MultiplePowers)).powers.map((elem: Power) => formatPower(elem));
            break;
        default: break;
    }

    return powerData;
}

function formatModifier(modifier: Modifier): ModifierData {
    let modifierData: ModifierData;
    
    modifierData = {
        id: `${modifier.id}${modifier.instanceID}`,
        name: modifier.name,
        rank: modifier.rank,
        isRanked: modifier.ranked,
        extra: modifier.extra,
        hasTrait: modifier.hasTrait,
        traitText: modifier.traitText,
        parcial: modifier.parcial
    }

    return modifierData;
}

function formatPowerOption(powerOption: EffectOption): any {
    let powerOptionData: (PowerOptionData | any);
    
    powerOptionData = {
        id: powerOption.id+powerOption.instanceID,
        name: powerOption.name,
        rank: powerOption.rank,
        isRanked: powerOption.ranked,
        hasTrait: powerOption.hasTrait,
        traitText: powerOption.traitText,
        benefits: optionBenefits(powerOption.id, powerOption.rank)
    }

    return powerOptionData;
}

function formatEnhancedTraitData(traitEnhanced: TraitEnhancement): any {
    let enhancedData: EnhancedTraitData = { 
        id: traitEnhanced.id,
        trait: traitEnhanced.traitName, 
        rank: traitEnhanced.rank 
    };    
    return enhancedData;
}