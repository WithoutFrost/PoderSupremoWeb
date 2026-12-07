import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { EnhancedTrait, MultiplePowers, Power, Variable } from "../../Types/CharactersTraits/Power";
import { typeOfPower } from "../TraitRendering/PowerRendering";
import { findEnhancedAdvantage } from "./FindEnhancements";
import { findAdvantage } from "./FindTrait";

export function findDefensiveRoll(character: Character): number {
    let sum: number = 0;
    let enhancedList: Advantage[] = findEnhancedAdvantage(4083, character.powers);
    let defRoll: (Advantage|undefined) = findAdvantage(4083, character.advantages);
    sum += (defRoll) ? defRoll.rank : 0;
    sum += enhancedList.reduce((total, adv) => { return total + adv.rank; }, 0);
    return sum;
}

export function FindProtection(powers: Power[]): number {
    let sum: number = 0;
    let effectID: number;

    for(let power of powers) {
        // Aqui quando olho Efeitos Alternativos, mas eles precisam estar ligados.
        if(!power.isActive) continue;
    
        // ID.
        effectID = Number(power.effectID);
        
        // Se é Proteção
        if(effectID === 5030) { sum += power.rank; }
        // Se é Característica Aumentada
        if(effectID === 5006){
            //  Resistência Aumentada
            for(let enhancements of (power as EnhancedTrait).enhancedTraits){
                if(enhancements.affectedTraitID === 2003)
                    sum += enhancements.rank;
            }
        }
        // Se for Dispositivos, Multiplos Efeitos e Poderes Ligados.
        if(typeOfPower(power.effectID) === MultiplePowers) {
            sum += FindProtection((power as MultiplePowers).powers);
        }

        // Se for Variável
        if(typeOfPower(power.effectID) === Variable) {
            sum += FindProtection((power as Variable).powers);
        }

        sum += FindProtection(power.alternateEffects);

    }

    return sum;
}