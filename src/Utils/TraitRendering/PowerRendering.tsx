import { ReactElement } from "react";
import { _MultiplePowersList, _PowerOptionsList } from "../../Database/Effects";
import { Effect } from "../../Types/CharactersTraits/Effect";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedExtra, EnhancedTrait, Morph, MultiplePowers, Power, PowerArray, PowerOptions, StrengthEffect, Summon, Variable } from "../../Types/CharactersTraits/Power";
import { containsModifier, findEffect, getModifier, getModifierRank } from "../FindInCharacter/FindPower";
import { findDistance, findVolume } from "../FindRanksMeasures";
import { effectNameFilter } from "../StringUtils";
import removablePointsFromPower, { powerPointSpent } from "./PowerPoints";

/**
 * Informa se deve apresentar as graduações do Poder.
 * @param {Power} power - O Poder.
 * @returns {boolean}
**/
export function showRanks(power: Power): boolean {
    return !(typeOfPower(power.effectID) === PowerArray || typeOfPower(power.effectID) === MultiplePowers 
    || (typeOfPower(power.effectID) === PowerOptions && power.effectID !== 5003));
}

/**
 * Para a lista de Efeitos, informo o custo por graduação de um determinado efeito.
 * @param {number} effectID ID do Efeito.
 * @returns {string} Custo por graduação em texto.
**/
export function powerCostPerRankMax(effectID: number): string {
    let effect: (Effect|undefined) = findEffect(effectID);
    if(!effect) return '';
    switch(effectID) {
        // Arranjo
        case 5042:
        // Dispositivo
        case 5043:
        // Efeitos Ligados
        case 5045:
        // Múltiplos Efeitos
        case 5046:
        // Feitos de Força
        case 5047: 
        // Característica Aumentada
        case 5006:
        // Extra Aumentado
        case 5049:
            return 'Variado';
        // Ambiente
        case 5003: return '1-2pp por grad.';
        // Ilusão
        case 5018:
        case 5034: return '1-5pp por grad.';
        default: return `${effect!.baseCost}pp por grad.`;
    }
}

/**
 * Informa o tipo de Poder.
 * @param {number} effectID ID do Efeito,
 * @returns Tipo de Poder
**/
export function typeOfPower(effectID: number): (typeof Affliction| typeof PowerArray| typeof EnhancedTrait| typeof Damage| typeof Summon| typeof Morph| typeof Variable| typeof StrengthEffect| typeof EnhancedExtra| typeof MultiplePowers| typeof PowerOptions| typeof Power) {
    if(effectID === 5042) return PowerArray;
    else if(effectID === 5001) return Affliction;
    else if(effectID === 5006) return EnhancedTrait;
    else if(effectID === 5013) return Damage;
    else if(effectID === 5022) return Summon;
    else if(effectID === 5025) return Morph;
    else if(effectID === 5038) return Variable;
    else if(effectID === 5047) return StrengthEffect;
    else if(effectID === 5049) return EnhancedExtra;
    else if(_MultiplePowersList.includes(effectID)) return MultiplePowers;
    else if(_PowerOptionsList.includes(effectID)) return PowerOptions;
    else return Power;
}

/**
 * Informa a descrição da Área.
 * @param {string} areaDesc Nome da Área, infelizmente em string.
 * @param {number} areaRank Graduação da Área.
 * @returns {string} Retorna texto de Área com seu alcance.
**/
export function areaDescription(areaDesc: string, areaRank: number): string {
    let areaText: string = ``;
    
    switch(areaDesc){
        default: areaText = '.'; break;
        case "Cone": 
            areaText = `de ${findDistance(areaRank)} de altura, comprimento e largura`; 
            break;
        case "Cilindro": 
            areaText = `de ${findDistance(areaRank - 1)} de raio e altura`;
            break;
        case "Explosão": 
            areaText = `de ${findDistance(areaRank - 1)} de raio`;
            break;
        case "Linha": 
            areaText = `de ${findDistance(areaRank - 3)} de largura por`
            + ` ${findDistance(areaRank - 1)} de comprimento`;
            break;
        case "Moldável": 
            areaText = `de volume ${findVolume(areaRank + 4)}`;
            break;
        case "Nuvem": 
            areaText = `de ${findDistance(areaRank - 1)} de altura, comprimento e largura`;
            break;
        case "Percepção": areaText = "."; break;
    }
    
    return areaText;
}

/**
 * Informa custo base do poder.
 * @param {Power} power Poder em questão.
 * @returns {number} Custo base do Poder.
**/
export function getBaseCost(power: Power): number {
    if(power.effectID === 5003)
        return (power as PowerOptions).powerOptions.reduce((total, opt) => {return total + opt.rank}, 0);
    return power.baseCost;
}

/**
 * Informa a graduação do poder.
 * @param {Power} power Poder em questão.
 * @returns {number} Graduação do Poder.
**/
export function getBaseRank(power: Power): number {

    // Opções de Poder
    if(typeOfPower(power.effectID) === PowerOptions) {
        // Ambiente
        if(power.effectID === 5003) return power.rank;
		return (power as PowerOptions).powerOptions.reduce(
            (total, opt) => {return total + opt.rank;}, 0);
    }
    // Se Array 5042
    else if(typeOfPower(power.effectID) === PowerArray) {
        let biggest: (Power|undefined) = findBiggest(power as PowerArray);
        if(biggest !== undefined) return getBaseRank(biggest as Power);
        else return 0;
    }
    // Característica Aumentada
    else if(typeOfPower(power.effectID) === EnhancedTrait) {
        let sum: number = 0;
        for(let trait of (power as EnhancedTrait).enhancedTraits) {
            if(trait.affectedTraitID >= 1001 && trait.affectedTraitID <= 1008) {
                sum += (trait.rank * 2)
            }
            else if((trait.affectedTraitID >= 3001 && trait.affectedTraitID <= 3016) || trait.affectedTraitID >= 31000) {
                sum += (Math.ceil(trait.rank / 2))
            }
            else sum += trait.rank;
        }
        sum += (power as EnhancedTrait).enhancedAdvantages.reduce((total, adv) => { return total + adv.rank }, 0);
		return sum;
    }
    // Múltiplos Poderes
    else if(typeOfPower(power.effectID) === MultiplePowers) {
        let sum: number = 0;
        for(let mpPower of (power as MultiplePowers).powers) sum += getBaseRank(mpPower);
        return sum;
    }
    // Feitos de Força
    else if(typeOfPower(power.effectID) === StrengthEffect) {
        let strengthRanks: number = ((power as StrengthEffect).strengthRanks > 0) 
        ? ((power as StrengthEffect).strengthRanks) : 0;

        if((power as StrengthEffect).unboundedStrength) return (power.rank + strengthRanks);
        else return strengthRanks;
    }
    // Dano
    else if(typeOfPower(power.effectID) === Damage) {
        let strengthRanks: number = ((power as Damage).strengthRanks > 0) 
        ? ((power as Damage).strengthRanks) : 0;

        if((power as Damage).strengthBased) {
            return power.rank + strengthRanks;
        }
        else return power.rank;
    }
    return power.rank;
}

/**
 * Valor correto de graduação a ser exibida, feito para atender 
 * Característica Aumentada
 * @param power 
 * @returns 
**/
export function powerRankDisplay(power: Power): number {
    if(typeOfPower(power.effectID) === EnhancedTrait) {
        let ranks: number = 0;
        ranks = (power as EnhancedTrait).enhancedTraits.reduce((total, trait) => {
            return trait.rank + total
        }, 0);
        ranks += power.enhancedAdvantages.reduce((total, adv) => {
            return adv.rank + total;
        }, 0);
        return ranks;
    }
    if(typeOfPower(power.effectID) === Damage) return power.rank;
    if(typeOfPower(power.effectID) === StrengthEffect) {
        if(power.extras.length === 0) {
            return power.flats.reduce((total, flat) => { 
                return total + (flat.extra ? flat.rank : 0); 
            }, 0);
        }
        return getBaseRank(power);
    }
    if(typeOfPower(power.effectID) === EnhancedExtra) {
        let flatsRanks: number = power.flats.reduce((total, flats) => { 
            if(!flats.extra) return total + 0;
            return total + flats.rank; 
        }, 0);
        if(power.extras.length === 0) return flatsRanks;
        return power.rank + flatsRanks;
    }
    return getBaseRank(power);
}

/**
 * Informa o tipo de Poder.
 * @param {number} typeID ID do Tipo de Poder.
 * @returns {string} Descrição do Tipo de Poder.
**/
export function powerType(typeID: number): string {
    switch(typeID){
        default: return "Geral";
        case 0: return "Geral";
        case 1: return "Ataque";
        case 2: return "Controle";
        case 3: return "Defesa";
        case 4: return "Movimento";
        case 5: return "Sensorial";
    }
}

/**
 * Informa a Ação do Poder.
 * @param {number} actionID ID da Ação.
 * @returns {string} Descrição da ação de poder.
**/
export function powerAction(actionID: number): string {
    switch(actionID){
        default: return "Nenhuma";
        case 0: return "Nenhuma";
        case 1: return "Padrão";
        case 2: return "Movimento";
        case 3: return "Livre";
        case 4: return "Reação";
    }
}

/**
 * Informa o alcance do Poder.
 * @param {number} rangeID ID do Alcance.
 * @returns {string} Descrição do Alcance do Poder.
**/
export function powerRange(rangeID: number): string {
    switch(rangeID){
        default: return "Pessoal";
        case 0: return "Pessoal";
        case 1: return "Perto";
        case 2: return "A Distância";
        case 3: return "Percepção";
        case 4: return "Graduação";
    }
}

/**
 * Informa a Duração do Poder.
 * @param {number} durationID ID da Duração.
 * @returns {string} Descrição da Duração do Poder.
**/
export function powerDuration(durationID: number): string {
    switch(durationID){
        default: return "Nenhuma";
        case 0: return "Nenhuma";
        case 1: return "Instantânea";
        case 2: return "Concentração";
        case 3: return "Sustentada";
        case 4: return "Contínua";
        case 5: return "Permanente";
    }
};

/**
 * Informa as graduações Parciais totais do Poder.
 * 30/04: Achado a equação perfeita que ajusta o cálculo.
 * @param {Power} power Poder em questão.
 * @returns {number} Os valores Parciais de todos modificadores.
**/
export function partialRanks(power: Power): number {
    return power.extras.reduce((total, extra) => {
        if(extra.rank === 0) return total + 0;
        return total + (extra.parcial * extra.rank)
    }, 0)
   - power.flaws.reduce((total, flaw) => {
        if(flaw.rank === 0) return total + 0;
        return total + (flaw.parcial * flaw.rank)
    }, 0);
}

/**
 * Informa-se o custo de Efeitos Alternativos.
 * @param {Power} power Poder em questão
 * @returns {number} Custos de Efeitos Alternativos
**/
export function alternatesSpent(power: Power): number {
    let sum: number = 0;
    sum = power.alternateEffects.reduce((total, alt) => {
        return total + ((alt.isDynamicEffect) ? 2 : 1)
    }, 0);
    // if(power.isDynamicEffect) sum += 1;
    return sum;
}

/**
 * Informa-se o total em Vantagens Aumentadas.
 * @param {Power} power Poder a ser buscado as vantagens.
 * @returns {number} Total de graduações de Vantagens Aumentadas
**/
function enhancedAdvantagesSpent(power: Power): number {
    let sum: number = 0;
    sum = power.enhancedAdvantages.reduce((total, enhAdv) => { return total + enhAdv.rank}, 0);
    return sum;
}

/**
 * Informa-se o total de Extras por Graduação.
 * @param {Power} power Poder em questão.
 * @returns {number} Quantidade de Extras.
**/
function totalExtraPerRank(power: Power): number {
    let sum: number = power.extras.reduce((total, extra) => {return total + extra.rank}, 0);
    return sum;
};

/**
 * Informa-se o total de Falhas por Graduação.
 * @param {Power} power Poder em questão.
 * @returns {number} Quantidade de Falhas.
**/
function totalFlawsPerRank(power: Power): number {
    let sum: number = power.flaws.reduce((total, flaw) => {return total + flaw.rank}, 0);
    return sum;
};

/**
 * Informa-se o total de Extras ou Falhas fixas.
 * @param {Power} power Poder em questão.
 * @returns {number} Quantidade de Extras ou Falhas fixas.
**/
export function totalFlat(power: Power): number {
    let sum: number = 0;
    for(let flat of power.flats) {
        // se for Removível, não é para eu somar.
        if(flat.id === 11021) continue;
        sum += (flat.extra) ? flat.rank : -flat.rank;
    }
    return sum;
};

/**
 * Informa-se o custo por graduação de um Poder.
 * @param {Power} power Poder em questão
 * @returns {number} Custo por graduação.
**/
export function costPerRank(power: Power): number { 
    if(typeOfPower(power.effectID) === EnhancedExtra) {
        return (totalExtraPerRank(power) - totalFlawsPerRank(power));
    }
    else if(typeOfPower(power.effectID) === StrengthEffect) {
        return (totalExtraPerRank(power) - totalFlawsPerRank(power));
    }
    return (getBaseCost(power) + totalExtraPerRank(power) - totalFlawsPerRank(power));
};

/**
 * Informa o texto de Cálculo do total gasto do Poder.
 * @param {Power} power Poder em questão.
 * @returns {string} Descrição do custo.
**/
export function powerPointSpentText(power: Power): string {
    // Dano
    if(typeOfPower(power.effectID) === Damage)
        return damageSpentText(power as Damage);
    // Feitos de Força
    if(typeOfPower(power.effectID) === StrengthEffect) {
        return strengthPowerSpentText(power as StrengthEffect);
    }
    // Extra Aumentado
    if(typeOfPower(power.effectID) === EnhancedExtra) 
        return enhancedExtraSpentText(power as EnhancedExtra);
    // Múltiplos Poderes
    if(_MultiplePowersList.includes(power.effectID)) 
        return multiplePowersSpentText(power as MultiplePowers);
    // Arranjo
    if(typeOfPower(power.effectID) === PowerArray)
        return powerArraySpentText(power as PowerArray);
    return defaultSpentText(power);
}

/**
 * Renderiza o texto da conta do poder padrão.
 * @param {Power} power Poder a ser consultado.
 * @returns {string} Texto do cálculo do poder.
**/
function defaultSpentText(power: Power): string {
    let mathSpent: string = "";
    let removablePoints: number = removablePointsFromPower(power);

    if(power.removable === 0)
        mathSpent = `(Base ${getBaseCost(power)} + Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}`:``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else if(power.removable === 1)
        mathSpent = `(Base ${getBaseCost(power)} + Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}) - Removível 1 (-${removablePoints})` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}`:``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else mathSpent = `(Base ${getBaseCost(power)} + Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}) - Removível 2 (-${removablePoints})` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}`:``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;    
    return mathSpent;
};

/**
 * Renderiza o texto da conta do poder de Dano.
 * @param {Damage} power Poder, de Dano, a ser consultado.
 * @returns {string} Texto do cálculo do Poder.
**/
function damageSpentText(power: Damage): string {
    let mathSpent: string = "";
    let strengthRanks: number = power.strengthRanks;
    let removablePoints: number = removablePointsFromPower(power);

    if(power.removable === 0) {
        if(power.strengthBased && power.strengthRanks !== 0) mathSpent += `(`;
        mathSpent += `[(Base ${getBaseCost(power)} `
        + `+ Extras ${totalExtraPerRank(power)} `
        + `- Falhas ${totalFlawsPerRank(power)}) `
        + `* Grads. ${getBaseRank(power) - strengthRanks}]`
        if(power.strengthBased && power.strengthRanks !== 0) {
            mathSpent += ` + `
            + `[(Extras ${totalExtraPerRank(power)} `
            + `- Falhas ${totalFlawsPerRank(power)}) `
            + `* Grads. Força ${strengthRanks}]`
            mathSpent += `)`;
        }
        mathSpent += ` + Fixos ${totalFlat(power)}]` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}`:``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    }
    else if(power.removable === 1) {
        if(power.strengthBased && power.strengthRanks !== 0) mathSpent += `(`;
        mathSpent += `[(Base ${getBaseCost(power)} `
        + `+ Extras ${totalExtraPerRank(power)} `
        + `- Falhas ${totalFlawsPerRank(power)}) `
        + `* Grads. ${getBaseRank(power) - strengthRanks}]`
        if(power.strengthBased && power.strengthRanks !== 0) {
            mathSpent += ` + `
            + `[(Extras ${totalExtraPerRank(power)} `
            + `- Falhas ${totalFlawsPerRank(power)}) `
            + `* Grads. Força ${strengthRanks}]`
            mathSpent += `)`;
        }
        mathSpent += ` + Fixos ${totalFlat(power)} `
        + `- Removível 1 (-${removablePoints})`
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}`:``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    }
    else {
        if(power.strengthBased && power.strengthRanks !== 0) mathSpent += `(`;
        mathSpent += `[(Base ${getBaseCost(power)} `
        + `+ Extras ${totalExtraPerRank(power)} `
        + `- Falhas ${totalFlawsPerRank(power)}) `
        + `* Grads. ${getBaseRank(power) - strengthRanks}]`
        if(power.strengthBased && power.strengthRanks !== 0) {
            mathSpent += ` + `
            + `[(Extras ${totalExtraPerRank(power)} `
            + `- Falhas ${totalFlawsPerRank(power)}) `
            + `* Grads. Força ${strengthRanks}]`
            mathSpent += `)`;
        }
        mathSpent += ` + Fixos ${totalFlat(power)} `
        + `- Removível 2 (-${removablePoints})`
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}`:``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    }
    
    return mathSpent;
};

/**
 * Renderiza o texto da conta do poder de Feitos de Força.
 * @param {StrengthEffect} power Poder, de Feitos de Força, a ser consultado.
 * @returns {string} Texto do cálculo do Poder.
**/
function strengthPowerSpentText(power: StrengthEffect): string {
    let mathSpent: string = "";
    let removablePoints: number = removablePointsFromPower(power);
    
    if(power.removable === 0)
        mathSpent = `(Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else if(power.removable === 1)
        mathSpent = `(Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}) - Removível 1 (-${Math.floor(removablePoints)})` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else mathSpent = `(Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}) - Removível 2 (-${Math.floor(removablePoints)})` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    
    return mathSpent;
}

/**
 * Renderiza o texto da conta do poder de Extra Aumentado.
 * @param {EnhancedExtra} power Poder, de Extra Aumentado, a ser consultado.
 * @returns {string} Texto do cálculo do Poder.
**/
function enhancedExtraSpentText(power: EnhancedExtra): string {
    let mathSpent: string = "";
    let removablePoints: number = removablePointsFromPower(power);
    
    if(power.removable === 0)
        mathSpent = `(Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else if(power.removable === 1)
        mathSpent = `(Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}) - Removível 1 (-${Math.floor(removablePoints)})` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else mathSpent = `(Extras ${totalExtraPerRank(power)} - Falhas ${totalFlawsPerRank(power)}) * Grads. ${getBaseRank(power)} + Fixos ${totalFlat(power)}) - Removível 2 (-${Math.floor(removablePoints)})` 
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ((partialRanks(power) !== 0) ? ` + Mod. Parciais ${partialRanks(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    
    return mathSpent;
}

/**
 * Renderiza o texto da conta do poder de Múltiplos Efeitos.
 * @param {MultiplePowers} power Poder, de Múltiplos Efeitos, a ser consultado.
 * @returns {string} Texto do cálculo do Poder.
**/
export function multiplePowersSpentText(power: MultiplePowers): string {
    let mathSpent = "";
    let removablePoints: number = removablePointsFromPower(power);
    let totalSpent: number = 0;

    // Contenho Ativação?
    let tempMod: (Modifier|undefined) = undefined;
    let activationRank: number = 0;
    if(containsModifier(power, 11002)) tempMod = getModifier(power, 11002);
    if(!(tempMod === undefined)) {
        if(tempMod!.rank === 1) activationRank = 1;
        else activationRank = 2;
    }
    else activationRank = 0;

    for(let mpPower of power.powers) totalSpent += powerPointSpent(mpPower);

    if(power.removable === 0)
        mathSpent = `Poderes ${totalSpent}` 
        + ((activationRank !== 0) ? ` - Ativação -${activationRank}` : ``)
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else if(power.removable === 1)
        mathSpent = `Poderes ${totalSpent} - Removível 1 (-${removablePoints} pontos)` 
        + ((activationRank !== 0) ? ` - Ativação -${activationRank}` : ``)
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`;
    else mathSpent = 
    mathSpent = `Poderes ${totalSpent} - Removível 2 (-${removablePoints} pontos)` 
        + ((activationRank !== 0) ? ` - Ativação -${activationRank}` : ``)
        + ((power.alternateEffects.length > 0) 
        ? ` + Efeitos Alternativos ${alternatesSpent(power)}` : ``)
        + ` + Vantagens Aumentadas ${enhancedAdvantagesSpent(power)}`
    ;

    if(containsModifier(power, 10022)) mathSpent += ' + Inato 1';
    if(containsModifier(power, 10013)) mathSpent += ' + Indestrutível 1';
    return mathSpent;
}

/**
 * Renderiza o texto da conta do poder de Arranjos.
 * @param {PowerArray} power  Poder, de Arranjos, a ser consultado.
 * @returns {string} Texto do cálculo do Poder.
**/
function powerArraySpentText(power: PowerArray): string {
    let biggest = findBiggest(power);
    let removablePoints: number = removablePointsFromPower(power);
    let mathSpent = "";

    let basePP: number = 0;
    if (biggest !== undefined) {
        basePP += powerPointSpent(biggest);
    }
    mathSpent += "Poder Base "+ basePP;
    
    let baseLess: Power[] = baseLessList(power);
    let altList: number = baseLess.filter(
        elem => elem.isAlternateEffect && !elem.isDynamicEffect).length;
    let dynamicList: number = baseLess.filter(
        elem => elem.isAlternateEffect && elem.isDynamicEffect
    ).length;
    // Reducer não quis funcionar, então fiz na marra
    mathSpent += ` + Efeitos Alternativos ${altList}`; 
    mathSpent += ` + Efeitos Alternativos Dinâmicos ${dynamicList}`;

    if(power.removable === 1) mathSpent += ` - Removível 1 (-${removablePoints})`
    else if(power.removable === 2) mathSpent +=  ` - Removível 2 (-${removablePoints})`;
    
    return mathSpent;
}



/**
 * Encontra o maior poder de um Arranjo.
 * @param {PowerArray} power Arranjo de Poder.
 * @returns {Power | undefined} O maior Poder, ou undefined se a lista estiver vazia.
**/
export function findBiggest(power: PowerArray): (Power | undefined) {
    let altPowers: Power[] = power.alternateEffects;

    let biggestPower: (Power | undefined) = undefined;

    if(altPowers.length === 0) return biggestPower;

    // Pego o máximo.
    let maxSpent: number = Math.max.apply(Math, altPowers.map((power) => { 
        return powerPointSpent(power); 
    }));

    // Passo pelos Poderes e pego o primeiro que tem esse valor máximo.
    for(let power of altPowers) {
        if(powerPointSpent(power) === maxSpent) return power;
    }

    return biggestPower;

    /**
     * Equação antiga.
     let maxMax = altPowers.reduce((prev, current) => {
         return (PowerPointSpent(prev) > PowerPointSpent(current)) ? prev : current
     });
   **/
}

/**
 * Informa a lista de Poderes do Arranjo, sem o Poder base.
 * @param {PowerArray} power Arranjo de Poderes.
 * @returns {Power[]} Lista de Poderes, sem o base.
**/
export function baseLessList(power: PowerArray): Power[] {
    let baseLess: Power[] = [];
    let biggest = findBiggest(power);
    if(biggest === undefined) return [];
    for(let alternatePower of power.alternateEffects)
        if(biggest.id !== alternatePower.id) baseLess.push(alternatePower);
    
    baseLess.map(elem => elem.isAlternateEffect = true);
    return baseLess;
}

/**
 * Informo se eu preciso abrir parênteses para renderização de um Poder, como apresentar Extras e Falhas, Opções de Efeito, etc.
 * @param {Power} power Poder em questão.
 * @returns {boolean} Se apresento parênteses.
**/
export function hasPowerTraits(power: Power): boolean {
    // Abrir Parênteses
    let isDynamic: boolean = power.isDynamicEffect;
    let isAffliction: boolean = typeOfPower(power.effectID) === Affliction;
    let hasAffectedTrait: boolean = (power.affectedTrait !== "" && power.affectedTrait !== "Nenhum") ? true : false;
    let isPowerOptions: boolean = (typeOfPower(power.effectID) === PowerOptions);
    let hasPowerOptions: boolean = false;
    if(isPowerOptions) hasPowerOptions = ((power as PowerOptions).powerOptions.length > 0);

    let isEnhancedTrait: boolean = (typeOfPower(power.effectID) === EnhancedTrait);
    let hasEnhancements: boolean = false;
    let hasEnhancedAdvantages: boolean = power.enhancedAdvantages.length > 0;
    if(isEnhancedTrait) hasEnhancements = (((power as EnhancedTrait).enhancedTraits.length > 0));

    let hasDescriptors: boolean = (power.descriptors.length > 0);
    let hasFlats: boolean = (power.flats.length > 0);
    let hasExtras: boolean = (power.extras.length > 0);
    let hasFlaws: boolean = (power.flaws.length > 0);

    // Se tenho qualquer coisa que me exiga parenteses
    let hasPowerFeats: boolean = hasFlats || hasExtras || hasFlaws || (isPowerOptions && hasPowerOptions) || (isEnhancedTrait && hasEnhancements) || hasDescriptors || isDynamic || hasAffectedTrait || isAffliction || hasEnhancedAdvantages;

    return hasPowerFeats;
}

/**
 * Informa as condições de uma Aflição, tomando em consideração os extras e falhas.
 * @param {Affliction} power Aflição em questão.
 * @returns {string} As condições do Poder.
**/
export function getAfflictionConditions(power: Affliction): string {
    let afflictionText: string = '';
    let variableAffMod: (Modifier|undefined) = getModifier(power, 500102);
    let variableCondion: string = '';
    if(variableAffMod !== undefined) variableCondion = variableAffMod.traitText;

    let variableIndex: number = -1;

    switch(variableCondion) {
        default: break;
        case 'Primeiro': variableIndex = 1; break;
        case 'Segundo':  variableIndex = 2; break;
        case 'Terceiro': variableIndex = 3; break;
        case 'Todos':    variableIndex = 4; break;
    }

    let resistedBy: string = (power.resistedBy.length > 0) ? power.resistedBy : 'Vazio';
    let overcomedBy: string = (power.overcomedBy.length > 0) ? power.overcomedBy : 'Vazio';
    
    afflictionText += `Resistido por ${resistedBy}, Superado por ${overcomedBy}. `;

    // Se Totalmente Variável
    if(variableCondion === 'Todos') { return 'Todas Condições Variáveis.'; }

    let condition: string = '';

    // Primeiro Grau
    if(showFirstDegree(power)) {
        condition = (power.conditions.firstDegree.length > 0) ? power.conditions.firstDegree : 'Vazio';
        afflictionText += `1º Grau: ${condition}`;
    }
    else if(variableIndex === 1) { afflictionText = `1º Grau: Variável`; }

    // Segundo Grau.
    if(showSecondDegree(power)) {
        afflictionText += `, `;
        condition = (power.conditions.secondDegree.length > 0) ? power.conditions.secondDegree : 'Vazio';
        afflictionText += `2º Grau: ${condition}`;
    }
    else if(variableIndex === 2)  { 
        afflictionText += `, `;
        afflictionText += `2º Grau: Variável`; 
    }

    // Terceiro Grau
    if(showThirdDegree(power)) {
        afflictionText += `, `;
        condition = (power.conditions.thirdDegree.length > 0) ? power.conditions.thirdDegree : 'Vazio';
        afflictionText += `3º Grau: ${condition}`;
    }
    else if(variableCondion === 'Terceiro')  { 
        afflictionText += `, `;
        afflictionText += `3 Grau: Variável`; 
    }

    afflictionText += '.';

    return afflictionText;
}

/**
 * Informo se deveria apresentar Primeiro Campo de Aflição;
 * @param {Affliction} power Aflição em questão.
 * @returns {boolean} Se devo apresentar o campo.
**/
export function showFirstDegree(power: Affliction): boolean {
    let variableAffMod: (Modifier|undefined) = getModifier(power, 500102);
    let variableCondion: string = '';
    if(variableAffMod !== undefined) variableCondion = variableAffMod.traitText;

    // Se a Condição Variável é o campo atual ou Todos.
    if(variableCondion === 'Primeiro' || variableCondion === 'Todos') {
        return false;
    }
    
    if(limitedDegreeLevel(power) > 0) return true;
    return false;
}

/**
 * Informo se deveria apresentar Segundo Campo de Aflição;
 * @param {Affliction} power Aflição em questão.
 * @returns {boolean} Se devo apresentar o campo.
**/
 export function showSecondDegree(power: Affliction): boolean {
    let variableAffMod: (Modifier|undefined) = getModifier(power, 500102);
    let variableCondion: string = '';
    if(variableAffMod !== undefined) variableCondion = variableAffMod.traitText;

    // Se a Condição Variável é o campo atual ou Todos.
    if(variableCondion === 'Segundo' || variableCondion === 'Todos') {
        return false;
    }

    if(limitedDegreeLevel(power) > 1) return true;
    return false;
}

/**
 * Informo se deveria apresentar Terceira Campo de Aflição;
 * @param {Affliction} power Aflição em questão.
 * @returns {boolean} Se devo apresentar o campo.
**/
 export function showThirdDegree(power: Affliction): boolean {
    let variableAffMod: (Modifier|undefined) = getModifier(power, 500102);
    let variableCondion: string = '';
    if(variableAffMod !== undefined) variableCondion = variableAffMod.traitText;

    // Se a Condição Variável é o campo atual ou Todos.
    if(variableCondion === 'Terceiro' || variableCondion === 'Todos') {
        return false;
    }

    if(limitedDegreeLevel(power) > 2 || limitedDegreeLevel(power) === 0) return true;
    return false;
}

/**
 * Me informo se tenho Grau Limitado ou Limitado a Terceiro Grau.
 * @param {Affliction} power Aflição em questão.
 * @returns {number} Número arbirtário que informa qual nível de Limitação de Condições.
*/
export function limitedDegreeLevel(power: Affliction): number {
    // Se tenho Limitado a Terceiro Grau
    if(containsModifier(power, 500106)) return 0;
    // Contém Grau Limitado
    if(containsModifier(power, 500105)) {
        // Grau Limitado 1
        if(getModifierRank(power, 500105) === 1) return 2;
        // Grau Limitado 2
        return 1;
    }
    return 3;
}

export function listedPowerCostPerRank(power: Power): string {
    if(typeOfPower(power.effectID) === EnhancedTrait) {
        return 'Conforme Característica'
    }
    if(typeOfPower(power.effectID) === PowerOptions) {
        if((power as PowerOptions).powerOptions.length > 0) {
            let spent: number = powerPointSpent(power);
            return `${spent} ponto${spent > 1 ? 's': ''}.`;
        }
    }
    if(costPerRank(power) <= 0) return 'Veja descrição';
    else return `${costPerRank(power)}pp por grad.`;
}

export function copiedPowerDescriptionElement(power: (Power|undefined)): ReactElement {
    if(!power) return <></>;
    let effect: Effect = findEffect(power.effectID)!;
    let effectName: string = effectNameFilter(effect.name);
    return <>
        <h3>Este é um poder copiado • <i>{effectName}</i>, feito do feito abaixo:</h3>
        {effect.descriptionElement}
    </>;
}