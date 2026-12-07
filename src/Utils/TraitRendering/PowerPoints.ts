import { _MultiplePowersList } from "../../Database/Effects";
import Character from "../../Types/Character";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Damage, EnhancedExtra, EnhancedTrait, MultiplePowers, Power, PowerArray, StrengthEffect } from "../../Types/CharactersTraits/Power";
import { containsModifier } from "../FindInCharacter/FindPower";
import { getEnhancedAbilityByID } from "../FindInCharacter/FindTrait";
import { alternatesSpent, baseLessList, costPerRank, findBiggest, getBaseCost, getBaseRank, partialRanks, totalFlat, typeOfPower } from "./PowerRendering";

/**
 * Informa o total gasto por um determinado Poder.
 * @param {Power} power Poder a ser consultado.
 * @returns {number} Custo do poder.
**/
export function powerPointSpent(power: Power): number {
    // Dano
    if(typeOfPower(power.effectID) === Damage) 
        return damagePointSpent(power as Damage);
    // Característica Aumentada
    if(typeOfPower(power.effectID) === EnhancedTrait) 
        return enhancedTraitPowerPointSpent(power as EnhancedTrait);
    // Feitos de Força
    if(typeOfPower(power.effectID) === StrengthEffect) 
        return strengthEffectPointSpent(power as StrengthEffect);
    // Extra Aumentado
    if(typeOfPower(power.effectID) === EnhancedExtra) 
        return enhancedExtraPowerSpent(power as EnhancedExtra);
    // Múltiplos Poderes
    if(typeOfPower(power.effectID) === MultiplePowers) 
        return multiplePowersPointSpent(power as MultiplePowers);
    // Arranjo
    if(typeOfPower(power.effectID) === PowerArray) 
        return powerArrayPointsSpent(power as PowerArray);
    return defaultPointSpent(power);
}

export function alternatePowerPointsMax(power: Power, character: Character): number {
    if(typeOfPower(power.effectID) === PowerArray) {
        let biggest: (Power|undefined) = findBiggest((power as PowerArray));
        if(biggest) return powerPointSpent(biggest);
        else return powerPointSpent(power) - alternatesSpent(power) - (power.isDynamicEffect ? 1 : 0);
    }
    else if(typeOfPower(power.effectID) === StrengthEffect) {
        let strengthRanks: number = getEnhancedAbilityByID(1001, character);
        return powerPointSpent(power) - alternatesSpent(power) - (power.isDynamicEffect ? 1 : 0) + strengthRanks;
    }
    else return powerPointSpent(power) - alternatesSpent(power) - (power.isDynamicEffect ? 1 : 0);
}

/**
* SE (BASE + EXTRAS - FALHAS) > 0; ENTÃO (BASE + EXTRAS - FALHAS) * GRAD + FIXOS;
* SE NÃO (GRAD / (2 + (-1* (BASE + EXTRAS - FALHAS)))) + FIXOS 
*/
/**
 * Informa o total gasto por um determinado Poder.
 * @param {Power} power Poder a ser consultado.
 * @returns {number} Custo do poder.
**/
function defaultPointSpent(power: Power): number {

    if(getBaseRank(power) === 0 || getBaseCost(power) === 0) {
        return 1 + alternatesSpent(power);
    }

    let totalSpent: number = 0;

    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power));
    }
    else { 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))));
    }

    totalSpent = totalSpent - partialRanks(power) + alternatesSpent(power);

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    if(power.removable === 1) totalSpent = totalSpent - Math.floor(totalSpent/5);
    else if(power.removable === 2) totalSpent = totalSpent - Math.floor((totalSpent/5) * 2);

    if(power.isDynamicEffect && !power.isAlternateEffect) totalSpent += 1;

    totalSpent += power.enhancedAdvantages.reduce((total, adv) => { return total + adv.rank}, 0);

    return Number(Math.ceil(totalSpent));
};

/**
 * Informa o total gasto por um determinado Poder de Dano.
 * @param {Damage} power Poder de Dano a ser consultado.
 * @returns {number} Custo do poder de Dano.
**/
function damagePointSpent(power: Damage): number {

    if(getBaseRank(power) === 0 || getBaseCost(power) === 0) 
        return 1 + alternatesSpent(power);

    let totalSpent: number;
    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power));
    }
    else { 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))));
    }

    totalSpent = totalSpent - partialRanks(power) + alternatesSpent(power);

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    // Não somar as graduações de Força
    if(power.strengthBased) {
        if(power.strengthRanks > 0) totalSpent -= power.strengthRanks;
    }

    if(power.removable === 1) totalSpent = totalSpent - Math.floor(totalSpent/5);
    else if(power.removable === 2) totalSpent = totalSpent - Math.floor((totalSpent/5) * 2);

    if(power.isDynamicEffect && !power.isAlternateEffect) totalSpent += 1;

    totalSpent += power.enhancedAdvantages.reduce((total, adv) => { return total + adv.rank}, 0);

    return Number(Math.ceil(totalSpent));
};

/**
 * Informa o total gasto por um determinado Poder de Característica Aumentada.
 * @param {EnhancedTrait} power Poder de Característica Aumentada a ser consultado.
 * @returns {number} Custo do poder de Característica Aumentada.
**/
function enhancedTraitPowerPointSpent(power: EnhancedTrait): number {
    let totalSpent: number = 0;
    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power));
    }
    else{ 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))));
    }

    totalSpent = totalSpent - partialRanks(power) + alternatesSpent(power);
    totalSpent += totalFlat(power);

    if(power.removable === 1) totalSpent      =  Math.floor(totalSpent/5);
    else if(power.removable === 2) totalSpent =  Math.floor((totalSpent/5) * 2);

    if(power.isDynamicEffect && !power.isAlternateEffect) totalSpent += 1;

    return Number(Math.ceil(totalSpent));
}

/**
 * Informa o total gasto por um determinado Poder de Feitos de Força.
 * @param {StrengthEffect} power Poder de Feitos de Força a ser consultado.
 * @returns {number} Custo do poder de Feitos de Força.
**/
function strengthEffectPointSpent(power: StrengthEffect): number {
    
    /**
     * No Get Base Rank, começo com uma variável.
     * Se Força maior que zero, vou começar com o valor de Força armazenado.
     * Do contrário, vou começar com 0.
     * 
     * Depois, pergunto se o efeito é sem limites. Se sim, mando a graduação do poder 
     * mais as graduações de Força.
     * Do contrário, só as graduações de Força.
   **/
    /**
     * let strengthRanks: number = ((power as StrengthEffect).strengthRanks > 0) 
        ? ((power as StrengthEffect).strengthRanks) : 0;

        if((power as StrengthEffect).unboundedStrength) return (power.rank + strengthRanks);
        else return strengthRanks;
    **/
    let powerRank: number = getBaseRank(power);
    let totalSpent: number = 0;
    /**
     * O custo por graduação do Poder vai ser a some de Extras e Falhas.
   **/
    let _costPerRank: number = costPerRank(power);

    /**
     * Eu só vou cobrar do poder se a graduação dele for maior que zero, pois, do 
     * contrário, Força negativa vai influenciar e terei custo negativo.
     * 
     * Ou, se eu tiver custo zero, seja, sem Extras e Falhas por graduação, vou pular
     * e apenas somar os fixos.
    **/

    // Se UnboundedStrength e GetBaseRank maior que zero.
    // Ou, 


    if(powerRank > 0 && !(_costPerRank === 0)) {
        
        /**
        * Se for maior que zero, cálculo normal.
       **/
        if(_costPerRank > 0) { 
            totalSpent = (_costPerRank * getBaseRank(power)) - partialRanks(power);
        }
        // Do contrário, cálculo de 1 por 2, 1 por 3... etc.
        else { 
            totalSpent = (getBaseRank(power) / (2 + (-1 * _costPerRank))) - partialRanks(power);
        }
    }
    
    /**
     * Pego todas minhas falhas fixas negativas.
   **/
    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    // E as falhas são maior que o custo, é o mínimo 1.
    if((totalSpent - flawFlats) < 0) totalSpent = 1;
    // Do contrário, soma os flats.
    else totalSpent += totalFlat(power);

    if(power.removable === 1) totalSpent = totalSpent - Math.floor(totalSpent/5);
    else if(power.removable === 2) totalSpent = totalSpent - Math.floor((totalSpent/5) * 2);

    if(power.isDynamicEffect && !power.isAlternateEffect) totalSpent += 1;

    totalSpent += power.enhancedAdvantages.reduce((total, adv) => { return total + adv.rank}, 0);
    
    totalSpent += alternatesSpent(power);

    return Number(Math.ceil(totalSpent));
}

/**
 * Informa o total gasto por um determinado Poder de Extra Aumentado.
 * @param {EnhancedExtra} power Poder de Extra Aumentado a ser consultado.
 * @returns {number} Custo do poder de Extra Aumentado.
**/
function enhancedExtraPowerSpent(power: EnhancedExtra): number {
    let modAmount: number = power.extras.length + power.flats.length + power.flaws.length;
    if(modAmount === 0) return 0 + alternatesSpent(power);

    let totalSpent: number = 0;
    let flatTotal: number = totalFlat(power);
    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if(power.extras.length > 0) {
        if(costPerRank(power) > 0) { 
            totalSpent = (costPerRank(power) * getBaseRank(power));
        }
        else { 
            totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))));
        }

        totalSpent = totalSpent - partialRanks(power) + alternatesSpent(power);

        if((totalSpent - flawFlats) <= 0) totalSpent = 1;
        else totalSpent += flatTotal;
    }
    else {
        if(flatTotal > 0) totalSpent += flatTotal;
        else totalSpent = 1;
    }    

    if(power.removable === 1) totalSpent = totalSpent - Math.floor(totalSpent/5);
    else if(power.removable === 2) totalSpent = totalSpent - Math.floor((totalSpent/5) * 2);

    if(power.isDynamicEffect && !power.isAlternateEffect) totalSpent += 1;

    totalSpent += power.enhancedAdvantages.reduce((total, adv) => { return total + adv.rank}, 0);

    return Number(Math.ceil(totalSpent));
}

/**
 * Informa o total gasto por um determinado Múltiplos Poderes.
 * @param {MultiplePowers} power Múltiplos Poderes a ser consultado.
 * @returns {number} Custo do Múltiplos Poderes.
**/
function multiplePowersPointSpent(power: MultiplePowers): number {
    let totalSpent: number = 0;

    let mpFlats: number = (containsModifier(power, 10022) ? 1 : 0) + (containsModifier(power, 10013) ? 1 : 0);
    
    if(power.powers.length === 0) return mpFlats;

    for(let mpPower of power.powers) { totalSpent += powerPointSpent(mpPower); }

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );
        
    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    if(power.removable === 1) totalSpent = totalSpent - Math.floor(totalSpent/5);
    else if(power.removable === 2) totalSpent = totalSpent - (Math.floor(totalSpent/5) * 2);

    totalSpent += power.alternateEffects.length;

    return Number(Math.ceil(totalSpent + mpFlats));
}

/**
 * Informa o total gasto por um determinado Arranjo.
 * @param {PowerArray} power Arranjo a ser consultado.
 * @returns {number} Custo do Arranjo.
**/
function powerArrayPointsSpent(power: PowerArray): number {
    if(power.alternateEffects.length === 0) return 0;
    
    let biggest = findBiggest(power)!;
    let baseLess: Power[] = baseLessList(power);
    // Reducer não quis funcionar, então fiz na marra
    let sum: number = 0;
    for(let power of baseLess){
        if(power.isAlternateEffect && power.isDynamicEffect) sum += 2;
        else sum += 1;
    }

    let total: number = powerPointSpent(biggest) + sum;
    total += (biggest.isDynamicEffect) ? 1 : 0;
    
    if(power.removable === 1)       total = total - Math.floor(total/5);
    else if(power.removable === 2)  total = total - (Math.floor(total/5) * 2);
    return (total === 0) ? 1 : total;
}

/**
 * Informo a pontuação de um Poder SEM Removível.
 * @param {Power} power - Poder em questão.
 * @returns {number} - Pontos de Poder de um poder.
 */
export default function removablePointsFromPower(power: Power): number {
    // Dano
    if(typeOfPower(power.effectID) === Damage)
        return fromDamage(power as Damage);
    // Feitos de Força
    if(typeOfPower(power.effectID) === StrengthEffect) 
        return fromStrengthPower(power as StrengthEffect);
    // Múltiplos Poderes
    if(_MultiplePowersList.includes(power.effectID)) 
        return fromMultiplePowers(power as MultiplePowers);
    // Arranjo
    if(typeOfPower(power.effectID) === PowerArray)
        return fromPowerArray(power as PowerArray);
    // Efeito Extra
    if(typeOfPower(power.effectID) === EnhancedExtra)
        return fromEnhancedExtra(power);
    // Característica Aumentada.
    if(typeOfPower(power.effectID) === EnhancedTrait)
        return fromEnhancedTrait(power as EnhancedTrait);
    return fromDefaultPower(power);
}

/**
 * Informo a pontuação de um poder normal, sem removível.
 * @param {Power} power - Poder em questão.
 * @returns {number} - Total de Pontos do Poder.
 */
function fromDefaultPower(power: Power): number {

    if(getBaseRank(power) === 0 || getBaseCost(power) === 0) 
        return 1 + alternatesSpent(power);

    let totalSpent: number;
    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power))
        + partialRanks(power) + alternatesSpent(power);
    }
    else{ 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))))
        + partialRanks(power) + alternatesSpent(power);
    }

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
};

/**
 * Informo a pontuação de um Dano, sem removível.
 * @param {Power} power - Dano em questão.
 * @returns {number} - Total de Pontos do Dano.
 */
function fromDamage(power: Damage): number {

    if(getBaseRank(power) === 0 || getBaseCost(power) === 0) 
        return 1 + alternatesSpent(power);

    let totalSpent: number;
    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power))
        + partialRanks(power) + alternatesSpent(power);
    }
    else{ 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))))
        + partialRanks(power) + alternatesSpent(power);
    }

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    // Não somar as graduações de Força
    if(power.strengthRanks > 0) totalSpent -= power.strengthRanks;

    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
};

/**
 * Informo a pontuação de um Característica Aumentada, sem removível.
 * @param {Power} power - Característica Aumentada em questão.
 * @returns {number} - Total de Pontos do Característica Aumentada.
 */
function fromEnhancedTrait(power: EnhancedTrait): number {
    let totalSpent: number = 0;
    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power))
        + partialRanks(power)
        + alternatesSpent(power);
    }
    else{ 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))))
        + partialRanks(power)
        + alternatesSpent(power);
    }

    totalSpent += totalFlat(power);

    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
}

/**
 * Informo a pontuação de um Feitos de Força, sem removível.
 * @param {Power} power - Feitos de Força em questão.
 * @returns {number} - Total de Pontos do Feitos de Força.
 */
function fromStrengthPower(power: StrengthEffect): number{
    let modAmount: number = power.extras.length + power.flats.length + power.flaws.length;
    if(modAmount === 0) return 0 + alternatesSpent(power);
    let totalSpent: number = 0;
    if(costPerRank(power) > 0) { 
        totalSpent = ((costPerRank(power) * getBaseRank(power))
        + partialRanks(power)
        + alternatesSpent(power));
    }
    else{ 
        totalSpent = ((getBaseRank(power) / (2 + (-1 * costPerRank(power))))
            + partialRanks(power)
            + alternatesSpent(power));
    }

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
}

/**
 * Informo a pontuação de um Extra Aumentado, sem removível.
 * @param {Power} power - Extra Aumentado em questão.
 * @returns {number} - Total de Pontos do Extra Aumentado.
 */
function fromEnhancedExtra(power: EnhancedExtra): number {
    if(getBaseRank(power) === 0) return 1 + alternatesSpent(power);

    let totalSpent: number;
    if(costPerRank(power) > 0) { 
        totalSpent = (costPerRank(power) * getBaseRank(power))
        + partialRanks(power)
        + alternatesSpent(power);
    }
    else{ 
        totalSpent = (getBaseRank(power) / (2 + (-1 * costPerRank(power))))
            + partialRanks(power)
            + alternatesSpent(power);
    }

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );

    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
}

/**
 * Informo a pontuação de um Múltiplos Poderes, sem removível.
 * @param {Power} power - Múltiplos Poderes em questão.
 * @returns {number} - Total de Pontos do Múltiplos Poderes.
 */
function fromMultiplePowers(power: MultiplePowers): number {
    let totalSpent: number = 0;

    if(power.powers.length === 0) return 0;
    for(let mpPower of power.powers){ totalSpent += powerPointSpent(mpPower); }

    let flawFlats: number = power.flats.reduce(
        (total: number, flat: Modifier) => 
            {if(!flat.extra) return total + flat.rank; else return total + 0}, 0
    );
        
    if((totalSpent - flawFlats) <= 0) totalSpent = 1;
    else totalSpent += totalFlat(power);

    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
}

/**
 * Informo a pontuação de um Arranjo, sem removível.
 * @param {Power} power - Arranjo em questão.
 * @returns {number} - Total de Pontos do Arranjo.
 */
function fromPowerArray(power: PowerArray): number {
    if(power.alternateEffects.length === 0) return 0;
    
    let biggest = findBiggest(power)!;
    let baseLess: Power[] = baseLessList(power);
    // Reducer não quis funcionar, então fiz na marra
    let sum: number = 0;
    for(let power of baseLess){
        if(power.isAlternateEffect && power.isDynamicEffect) sum += 2;
        else sum += 1;
    }

    let totalSpent: number = powerPointSpent(biggest) + sum;
    totalSpent += (biggest.isDynamicEffect) ? 1 : 0;
    
    if(power.removable === 1) return Math.floor(totalSpent/5);
    else if(power.removable === 2) return (Math.floor(totalSpent/5) * 2);
    else return 0;
}
