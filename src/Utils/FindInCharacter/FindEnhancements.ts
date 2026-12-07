import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { EnhancedTrait, MultiplePowers, Power, PowerArray, Variable } from "../../Types/CharactersTraits/Power";
import Trait from "../../Types/CharactersTraits/Trait";
import { getBaseRank, typeOfPower } from "../TraitRendering/PowerRendering";
import { findAllPowerEquipments } from "./FindEquipment";
import { containsModifier } from "./FindPower";
import { findTraitByID } from "./FindTrait";

export function findEnhancedTrait(traitID: number, character: Character): number {
    let trait: (Trait|undefined) = findTraitByID(traitID, character);
    if(!trait) return 0;
    return trait.rank + findEnhancements(traitID, character);
}

/**
 * Informa as graduações aumentadas para uma determinada Característica.
 * @param {number} traitID ID da Característica.
 * @param {Power[]} powers Lista de Poderes a buscar as informações.
 * @returns {number} Graduações Aumentadas da Característica.
**/
export function findEnhancements(traitID: number, character: Character): number {
    let sum: number = 0;

    sum += findEnhancementsPowers(traitID, character.powers);
    let equipPowers: Power[] = findAllPowerEquipments(character.equipment);
    sum += findEnhancementsPowers(traitID, equipPowers);

    return sum;
}

/**
 * Busca de Aumento em Características vindo de Poderes de 
 * características Aumentadas.
 * @param {number} traitID ID da Característica a ser buscada.
 * @param {Power[]} powers Lista de Poderes
 * @returns {number} Valor total aumentado.
**/
function findEnhancementsPowers(traitID: number, powers: Power[]): number {
    let effectID: number;
    
    let sum: number = 0;
    for(let power of powers) {

        // Se é Afeta Apenas Outros ou Apenas Outros Objetos, vai nos alternativos.
        if(containsModifier(power, 10006) || containsModifier(power, 10004)) {
            sum += findEnhancementsPowers(traitID, power.alternateEffects);
            continue;
        }

        // Se desligado, vai nos alternativos.
        if(!power.isActive) {
            sum += findEnhancementsPowers(traitID, power.alternateEffects);
            continue;
        }
        
        effectID = Number(power.effectID);

        if(typeOfPower(power.effectID) === EnhancedTrait) {
            for(let enhancements of (power as EnhancedTrait).enhancedTraits) {
                if(enhancements.affectedTraitID === traitID) {
                    sum += enhancements.rank;
                }
            }
        }

        // Múltiplos Efeitos
        if(typeOfPower(effectID) === MultiplePowers) {
            sum += findEnhancementsPowers(traitID, (power as MultiplePowers).powers);
        }

        // Variável
        if(typeOfPower(effectID) === Variable) {
            sum += findEnhancementsPowers(traitID, (power as Variable).powers);
        }

        sum += findEnhancementsPowers(traitID, power.alternateEffects);
    }

    return sum;
}

/**
 * Busca uma determinada Vantagem que esteja Aumentada.
 * @param {number} advID ID da Vantagem.
 * @param {Power[]} powers Lista de Poderes.
 * @returns {Advantage[]} Lista da Vantagem Aumentada, se houver.
**/
export function findEnhancedAdvantage(advID: number, powers: Power[]): Advantage[] {
    let advList: Advantage[] = findEnhancedAdvantages(powers).filter(elem => elem.id === advID);
    return advList;
}

/**
 * Informa as graduações de Vantagem Aumentada específica.
 * @param {number} advID ID da Vantagem.
 * @param {Power[]} powers List ade Poderes.
 * @returns {number} Graduações da Vantagem aumentada.
**/
export function getEnhancedAdvantageRanks(advID: number, powers: Power[]): number {
    let advList = findEnhancedAdvantage(advID, powers);

    return advList.reduce((total, adv) => {return total + adv.rank}, 0);
}

/**
 * Busca todas as Vantagens Aumentadas.
 * @param {Power[]} powers Lista de Poderes.
 * @returns {Advantage[]} Lista de Vantagens.
**/
export function findEnhancedAdvantages(powers: Power[]): Advantage[] {
    let advantageList: Advantage[] = [];

    let effectID: number;
    
    for(let power of powers) {
        if(!power.isActive) continue;

        effectID = Number(power.effectID);
        
        for(let advantage of power.enhancedAdvantages) {
            advantageList.push(advantage);
        }        

        if(typeOfPower(effectID) === PowerArray){
            advantageList = advantageList.concat(
                findEnhancedAdvantages(power.alternateEffects));
        }

        if(typeOfPower(effectID) === MultiplePowers){
            advantageList = advantageList.concat(
                findEnhancedAdvantages((power as MultiplePowers).powers));
        }

        // Variável
        if(typeOfPower(effectID) === Variable) {
            advantageList = advantageList.concat(
                findEnhancedAdvantages((power as Variable).powers));
        }
    }

    return advantageList;
}

/**
 * Busca lista de Poderes de Crescimento ou Encolhimento.
 * @param {Power[]} powers Lista de Poderes a buscar os efeitos.
 * @param {boolean} isGrowth Se é Crescimento.
 * @returns {Power[]} Lista de poderes Crescimento/Encolhimento.
 */
export function findGrowthShrinkPowers(powers: Power[], isGrowth: boolean): Power[] {   
    // Crescimento 	5010
    // Encolhimento 5015
    let growthOrShrinkID: number = (isGrowth) ? 5010 : 5015;

    let powerlist: Power[] = [];

    let effectID: number;
    
    for(let power of powers) {
        if(!power.isActive) continue;

        effectID = Number(power.effectID);

        if(effectID === growthOrShrinkID){
            powerlist.push(power);
        }

        // Múltiplos Poderes.
        if(typeOfPower(effectID) === MultiplePowers){
            powerlist = powerlist.concat(
                findGrowthShrinkPowers((power as MultiplePowers).powers, isGrowth)
           );
        }

        // Variável
        if(typeOfPower(effectID) === Variable) {
            powerlist = powerlist.concat(findGrowthShrinkPowers((power as Variable).powers, isGrowth));
        }
        
        powerlist = powerlist.concat(findGrowthShrinkPowers(power.alternateEffects, isGrowth));
    }

    // Se Crescimento, filtrar os que tiver a falha de Apenas Tamanho.
    // Se Encolhimento, filtrar os que tiver o extra Força Normal.
    
    return powerlist;
}

/**
 * Recebe graduações de Crescimento e de Encolhimento.
 * @param {Power[]} powers Lista de Poderes a pegar os Efeitos.
 * @param {boolean} isGrowth Se é Crescimento ou Encolhimento.
 * @returns {number} Graduações do efeito.
**/
export function getGrowthShrinkRanks(powers: Power[], isGrowth: boolean): number {   
    let powerList: Power[] = findGrowthShrinkPowers(powers, isGrowth);

    // Se Crescimento, filtrar os que tiver a falha de Apenas Tamanho.
    // Se Encolhimento, filtrar os que tiver o extra Força Normal.
    return (powerList.reduce((total, power) => {return total + power.rank}, 0));
}

/**
 * Recebe graduações que Crescimento e Encolhimento proveem para a característica em questão.
 * @param {number} traitID ID da Característica
 * @param {Power[]} powers Lista de Poderes para pegar Crescimento e Encolhimento.
 * @returns {number} Graduações ao poder.
**/
export function getGrowthShrinkRanksByTrait(traitID: number, powers: Power[]): number {
    
    let powerRanks: number = 0;
    // Crescimento e Encolhimento é só para Força e Vigor.
    // Força 1001. Vigor 1002
    let growthList: Power[] = findGrowthShrinkPowers(powers, true);
    let growthRanks: number = (growthList.reduce((total, power) => {
        // Se tenho Densidade
        if(containsModifier(power, 501001)) {
            // Esquiva, Aparar, Furtividade, Intimidação
            if(traitID === 2001 || traitID === 2002 || traitID === 3004 || traitID === 3005) 
                return total + 0;
            else return total + getBaseRank(power);
        }
        // Se tenho Apenas Proteção 501002
        if(containsModifier(power, 501002)) {
            // Esquiva, Aparar, Furtividade, Intimidação
            if(traitID === 1002) return total + 0;
            else return total + getBaseRank(power);
        }
        // Se Somente Aumento de Tamanho
        if(containsModifier(power, 501003)) {
            // Se Força, Vigor, ou Resistência
            if(traitID === 1001 || traitID === 1002 || traitID === 2003) 
                return total + 0;
            else return total + getBaseRank(power);
        }
        return total + getBaseRank(power);
    }, 0));
    
    let shrinkList: Power[] = findGrowthShrinkPowers(powers, false);
    let shrinkRanks: number = (shrinkList.reduce((total, power) => {
        // Se tenho Força Normal
        if(containsModifier(power, 501502)) {
            // Se Força, Vigor, ou Resistência
            if(traitID === 1001) return total + 0;
            else return total + getBaseRank(power);
        }
        return total + getBaseRank(power);
    }, 0));
        
    // Se eu for Força
    if(traitID === 1001) powerRanks += growthRanks - Math.floor(shrinkRanks / 4);
    // Se eu for Vigor.
    else if(traitID === 1002) powerRanks += growthRanks;
    // Se eu for Esquiva ou Aparar.
    else if(traitID === 2001 || traitID === 2002) {
        powerRanks += Math.floor(shrinkRanks / 2) - Math.floor(growthRanks / 2);
    }
    // Se eu for Resistência
    else if(traitID === 2003) powerRanks += growthRanks;
    // Se eu for Furtividade
    else if (traitID === 3004) powerRanks += shrinkRanks - growthRanks;
    // Se eu for Intimidação
    else if (traitID === 3005) 
        powerRanks += Math.floor(growthRanks / 2) - Math.floor(shrinkRanks / 2);
    
    return powerRanks;
}

/**
 * Pego apenas graduações de Crescimento que são Proteção em vez de Dano
 * @param {Power[]} powers Lista de Poderes
 * @returns {number} Graduações de Crescimento.
**/
export function getGrowthProtection(powers: Power[]): number {
    let growthList: Power[] = findGrowthShrinkPowers(powers, true);
    let growthRanks: number = (growthList.reduce((total, power) => {
        // Se tenho Apenas Proteção 501002
        if(power.isActive && containsModifier(power, 501002)) return total + getBaseRank(power);
        else return total + 0;
    }, 0));

    return growthRanks;
}