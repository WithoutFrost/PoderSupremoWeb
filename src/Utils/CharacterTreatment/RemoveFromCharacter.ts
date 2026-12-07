import Character from "../../Types/Character";
import { MultiplePowers, Power, Variable } from "../../Types/CharactersTraits/Power";
import { typeOfPower } from "../TraitRendering/PowerRendering";

export function removeAdvantageFromCharacter(advID: number, character: Character): void {
    for(let i = 0; i < character.advantages.length; i++) {
        if(character.advantages[i].id === advID) {
            character.advantages.splice(i, 1);
        }
    }
    removeEnhancedAdvantage(advID, character.powers);
}

function removeEnhancedAdvantage(advID: number, powers: Power[]): void {
    for(let power of powers) {
        for(let i = 0; i < power.enhancedAdvantages.length; i++) {
            if(power.enhancedAdvantages[i].id === advID) {
                power.enhancedAdvantages.splice(i, 1);
            }
        }
        if(typeOfPower(power.effectID) === MultiplePowers) {
            removeEffectFromPowers(advID, (power as MultiplePowers).powers);
        }
        if(typeOfPower(power.effectID) === Variable) {
            removeEffectFromPowers(advID, (power as Variable).powers);
        }
        removeEffectFromPowers(advID, power.alternateEffects);
    }
}

export function removeEffectFromPowers(effectID: number, powers: Power[]): void {    
    for(let power of powers) {
        if(power.effectID === effectID) {
            let index: number = powers.findIndex(elem => elem.id === power.id);
            if(index !== -1) { powers.splice(index, 1); }
        }
        if(typeOfPower(power.effectID) === MultiplePowers) {
            removeEffectFromPowers(effectID, (power as MultiplePowers).powers);
        }
        if(typeOfPower(power.effectID) === Variable) {
            removeEffectFromPowers(effectID, (power as Variable).powers);
        }
        removeEffectFromPowers(effectID, power.alternateEffects);
    }
    
}