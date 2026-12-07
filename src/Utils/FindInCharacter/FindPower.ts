import { _EffectManager } from "../../Database/Effects";
import { _AfflictionModifiers, _AfflictionModList, _CommunicationModifier, _CommunicationModList, _ConcealmentModifiers, _ConcealmentModList, _CreateModifiers, _CreateModList, _DamageModifiers, _DamageModList, _DeflectionModifiers, _DeflectionModList, _FlightModifiers, _FlightModList, _GrowthModifier, _GrowthModList, _HealingModifiers, _HealingModList, _IllusionModifiers, _IllusionModList, _ImmunityModifiers, _ImmunityModList, _InsubstantialModifiers, _InsubstantialModList, _MindReadingModifiers, _MindReadingModList, _ModifiersList, _MorphModifiers, _MorphModList, _MoveObjectsModifiers, _MoveObjectsModList, _NullifyModifiers, _NullifyModList, _QuicknessModifiers, _QuicknessModList, _RegenerationModifiers, _RegenerationModList, _RemoteSensesModifiers, _RemoteSensesModList, _ShrinkingModifiers, _ShrinkingModList, _SummonModifiers, _SummonModList, _TeleportModifiers, _TeleportModList, _VariableModifiers, _VariableModList, _WeakenModifiers, _WeakenModList } from "../../Database/Modifiers";
import Character from "../../Types/Character";
import { Effect } from "../../Types/CharactersTraits/Effect";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { ListedModifier, Modifier } from "../../Types/CharactersTraits/Modifier";
import { PowerArray, MultiplePowers, Power, Summon, Morph, PowerOptions, Variable } from "../../Types/CharactersTraits/Power";
import { effectNameFilter } from "../StringUtils";
import { typeOfPower } from "../TraitRendering/PowerRendering";

/**
 * Busco nome de Container e/ou Arranjo onde se encontra um Poder.
 * @param {number} powerID ID do Poder.
 * @param {Power[]} powers Lista de Poderes
 * @returns {string} Nome do Poder ou String vazia se não houver.
**/
export function findParent(powerID: number, powers: Power[]): (Power|undefined) {

    // Procuro Containers
    let containerID: number = -1;
    let containerList: MultiplePowers[] = getAllContainers(powers, false);
    for(let container of containerList) {
        if(findPowerByID(powerID, container.powers) !== undefined) 
        containerID = container.id;
    }
    let containerParent: (Power|undefined) = findPowerByID(containerID, powers);

    // Procuro Arranjos
    let arrayID: number = -1;
    let arrayList: PowerArray[] = getAllArrays(powers, false);
    for(let pwrArray of arrayList) {
        if(findPowerByID(powerID, pwrArray.alternateEffects) !== undefined) 
        arrayID = pwrArray.id;
    }
    let powerArray: (Power|undefined) = findPowerByID(arrayID, powers);

    // Priorizo Arranjo.
    if(powerArray !== undefined) return powerArray;
    if(containerParent !== undefined) return  containerParent;

    return undefined;
}

/**
 * Busco nome de Container e/ou Arranjo onde se encontra um Poder.
 * @param {number} powerID ID do Poder.
 * @param {Power[]} powers Lista de Poderes
 * @returns {string} Nome do Poder ou String vazia se não houver.
**/
export function findParentName(powerID: number, powers: Power[]): string {
    let parent = findParent(powerID, powers);
    return (parent) ? parent.name : '';
}

/**
 * Busco e retorno um Efeito.
 * @param {number} effectID ID do Efeito.
 * @returns {Effect|undefined} O Efeito, ou Undefined, se não encontrado.
**/
export function findEffect(effectID: number): (Effect|undefined) {
    let allEffects: Effect[] = _EffectManager.getAllEffects();
    return allEffects.find(elem => elem.id === effectID);
}

/**
 * Retorna o nome do Efeito.
 * @param effectID ID do Efeito.
 * @returns {string} Nome do Efeito.
**/
export function findEffectName(effectID: number): string {
    let effectName: string = '';
    let effect: (Effect|undefined) = findEffect(effectID);
    if(effect) effectName = effectNameFilter(effect.name);
    return effectName;
}

/**
 * Procura um poder por seu ID.
 * @param {number} powerID ID do Poder.
 * @param {Power[]} powers Lista de Poderes a ser buscado.
 * @returns {(Power|undefined)} Retorna o Poder ou Undefined se não encontrado.
**/
export function findPowerByID(powerID: number, powers: Power[]): (Power | undefined) {
    let effectID: number;
    let foundPower: (Power|undefined);

    for(let power of powers) {
        effectID = Number(power.effectID);
        if(power.id === powerID) { return power; }
        else {
            // Se são Dispositivos, Múltiplos Efeitos e Efeitos Ligados
            if(typeOfPower(effectID) === MultiplePowers){
                foundPower = findPowerByID(powerID, (power as MultiplePowers).powers);
                if(foundPower !== undefined) return foundPower;
            }
            // Se Variável
            if(typeOfPower(effectID) === Variable){
                foundPower = findPowerByID(powerID, (power as Variable).powers);
                if(foundPower !== undefined) return foundPower;
            }
            foundPower = findPowerByID(powerID, power.alternateEffects);
            if(foundPower !== undefined) return foundPower;
        }
    }
    return undefined;
}

/**
 * Encontra todos os poderes em um determinado Alcance.
 * @param {Power[]} powers Lista de Poderes.
 * @param {number} rangeID ID do Alcance.
 * @returns {Power[]} Lista de Poderes de determinado alcance.
**/
export function findPowersByRange(powers: Power[], rangeID: number): Power[] {
    let powerList: Power[] = [];
    let effectID: number;

    // Poderes para ignorar de alcance. 
    // Característica Aumentada, Cura, Invocar
    let powersToIgnore: number[] = [5006, 5012, 5022];
    
    for(let power of powers){
        effectID = Number(power.effectID);

        if(powersToIgnore.includes(effectID)) continue;
        
        powerList = powerList.concat(findPowersByRange(power.alternateEffects, rangeID));

        // Se é do Alcance
        if(power.rangeID === rangeID) { 
            powerList.push(power); 
        }
        // Se são Dispositivos, Múltiplos Efeitos e Efeitos Ligados
        if(typeOfPower(power.effectID) === MultiplePowers){
            powerList = powerList.concat(
                findPowersByRange((power as MultiplePowers).powers, rangeID)
            );
        }
        // Se é Variável
        if(typeOfPower(power.effectID) === Variable){
            powerList = powerList.concat(
                findPowersByRange((power as Variable).powers, rangeID)
            );
        }
    }
    return powerList;
}

/**
 * Encontra todos Poderes de um determinado Efeito.
 * @param {number} effectID ID do Efeit.
 * @param {Power[]} powers Poderes a ser consultados.
 * @returns {Power[]} Lista de Poderes do efeito.
**/
export function findPowersByEffect(effectID: Number, powers: Power[], isTest: boolean = true): Power[] {
    let powerList: Power[] = [];

    for(let power of powers){
        if(isTest && !power.isActive) continue;

        // É o efeito que busco.
        if(power.effectID === effectID) { 
            powerList.push(power); 
        }

        // Se são Dispositivos, Múltiplos Efeitos e Efeitos Ligados
        if(typeOfPower(power.effectID) === MultiplePowers){
            powerList = powerList.concat(
                findPowersByEffect(effectID, (power as MultiplePowers).powers, isTest)
            );
        }
        // Se é Variável
        if(typeOfPower(power.effectID) === Variable){
            powerList = powerList.concat(
                findPowersByEffect(effectID, (power as Variable).powers, isTest)
            );
        }
        
        powerList = powerList.concat(
            findPowersByEffect(effectID, power.alternateEffects, isTest)
        );
    }

    return powerList;
}

/**
 * Busca encontrar Arranjo Pai de um determinado Poder.
 * @param {number} powerID ID do Poder.
 * @param {Power[]} powerList Lista de Poderes
 * @returns {number} ID do Arranjo. -1 se não encontrar.
**/
export function findPowerInArrays(powerID: number, powerList: Power[]): number {
    let arrayList: PowerArray[] = findPowersByEffect(5042, powerList) as PowerArray[];
    if(arrayList.length === 0) return -1;

    for(let powerArray of arrayList) {
        for(let power of powerArray.alternateEffects) {
            if(power.id === powerID) {
                return powerArray.id;
            }
        }
    }
    return -1;
}

/**
 * Busca encontrar Múltiplos Efeitos Pai de um determinado Poder.
 * @param {number} powerID ID do Poder.
 * @param {Power[]} powerList Lista de Poderes
 * @returns {number} ID do Múltiplos Efeitos. -1 se não encontrar.
**/
export function findPowerInContainer(powerID: number, powerList: Power[]): number {

    let containerList: MultiplePowers[] = [];
    // Dispositivo 5043, Efeitos Ligados 5045, 
    // Múltiplos Efeitos 5046, Forma Alternativa 5048.
    containerList = containerList.concat(
        findPowersByEffect(5043, powerList) as MultiplePowers[]);
    containerList = containerList.concat(
        findPowersByEffect(5045, powerList) as MultiplePowers[]);
    containerList = containerList.concat(
        findPowersByEffect(5046, powerList) as MultiplePowers[]);
    containerList = containerList.concat(
        findPowersByEffect(5048, powerList) as MultiplePowers[]);

    if(containerList.length === 0) return -1;

    for(let container of containerList) {
        if(findPowerByID(powerID, container.powers) !== undefined) return container.id;
    }
    
    return -1;
}



function getAllArrays(powers: Power[], isTest: boolean = true): PowerArray[] {
    let arrayList: PowerArray[] = findPowersByEffect(5042, powers, isTest) as PowerArray[];
    return arrayList;
}

function getAllContainers(powers: Power[], isTest: boolean = true): MultiplePowers[] {
    let containerList: MultiplePowers[] = [];
    // Dispositivo 5043, Efeitos Ligados 5045, 
    // Múltiplos Efeitos 5046, Forma Alternativa 5048.
    containerList = containerList.concat(
        findPowersByEffect(5043, powers, isTest) as MultiplePowers[]);
    containerList = containerList.concat(
        findPowersByEffect(5045, powers, isTest) as MultiplePowers[]);
    containerList = containerList.concat(
        findPowersByEffect(5046, powers, isTest) as MultiplePowers[]);
    containerList = containerList.concat(
        findPowersByEffect(5048, powers, isTest) as MultiplePowers[]);

    return containerList;
}

/**
 * Busca encontrar Variável Pai de um determinado Poder.
 * @param {number} powerID ID do Poder.
 * @param {Power[]} powerList Lista de Poderes
 * @returns {number} ID do Variável. -1 se não encontrar.
**/
export function findPowerInVariable(powerID: number, powerList: Power[]): number {
    let variableList: Variable[] = [];
    // Variável 5038.
    variableList = variableList.concat(findPowersByEffect(5038, powerList) as Variable[]);
    if(variableList.length === 0) return -1;

    for(let variable of variableList) {
        if(findPowerByID(powerID, variable.powers) !== undefined) return variable.id;
    }
    
    return -1;
}

/**
 * Encontra todas Invocações dentro de uma lista de Personagens.
 * @param {Character[]} characters Lista de personagens. Geralmente de um Portfólio.
 * @returns {Character[]} Lista de Invocações.
**/
export function findAllSummons(characters: Character[]): Character[] {
    let summonList: Character[] = [];
    for(let character of characters) {
        summonList = summonList.concat(findSummons(character));
    }
    return summonList;
}

/**
 * Encontra todas Invocações de um determinado Personagem;
 * @param {Character} character Personagem a ser conferido.
 * @returns {Character[]} Lista de Invocações.
**/
export function findSummons(character: Character): Character[] {
    let summonList: Character[] = [];
    let summonPowers: Summon[] = findPowersByEffect(5022, character.powers, false) as Summon[];
    for(let sumPower of summonPowers) summonList = summonList.concat([...sumPower.summons]);
    return summonList;
}

/**
 * Busca todos personagens de Metamorfose em um Personagem específico.
 * @param {Character} character Personagem a ser conferido.
 * @returns {Character[]} Lista de Metamorfos.
**/
export function findMetamorphs(character: Character): Character[] {
    let metamorphList: Character[] = [];
    let morphs = findPowersByEffect(5025, character.powers, false) as Morph[];
    for(let morph of morphs) metamorphList = metamorphList.concat(morph.characters);
    return metamorphList;
}

/**
 * Informa se determinada Opção de Poder se encontra em um Poder.
 * @param {Power} power Poder a ser buscado.
 * @param {number} optionID ID da Opção de Poder.
 * @returns {boolean}
**/
export function containsEffectOption(power: PowerOptions, optionID: number): boolean {
    for(let option of power.powerOptions) if(option.id === optionID) return true;
    return false;
}

/**
 * Informa se determinada Opção de Poder se encontra em um Poder.
 * @param {Power} power Poder a ser buscado.
 * @param {number} optionID ID da Opção de Poder.
 * @returns {boolean}
**/
export function getEffectOption(power: PowerOptions, optionID: number): (EffectOption|undefined) {
    for(let option of power.powerOptions) if(option.id === optionID) return option;
    return undefined;
}

/**
 * Busca Modificador dentro de um Poder.
 * @param {Power} power Poder a ser conferido
 * @param {number} modID ID do Modificador.
 * @returns {(Modifier|undefined)} O Modificador, se encontrado. Undefined se não encontrado.
**/
export function getModifier(power: Power, modID: number): (Modifier | undefined) {
    for(let extra of power.extras) if(extra.id === modID) return extra;
    for(let flaw of power.flaws) if(flaw.id === modID) return flaw;
    for(let flat of power.flats) if(flat.id === modID) return flat;
    return undefined;
}

/**
 * Busca a graduação de um determinado Modificador.
 * @param power Poder a ser conferido.
 * @param modID ID do Modificador
 * @returns {number} Graduação do Modificador. 0 se não houver nenhum modificador.
**/
export function getModifierRank(power: Power, modID: number): number {
    for(let extra of power.extras) if(extra.id === modID) return extra.rank;
    for(let flaw of power.flaws) if(flaw.id === modID) return flaw.rank;
    for(let flat of power.flats) if(flat.id === modID) return flat.rank;
    return 0;
}

/**
 * Informa se Modificador está no Poder em questão.
 * @param {Power} power Poder a ser conferido.
 * @param modID ID do Modificador
 * @returns {boolean}
*/
export function containsModifier(power: Power, modID: number): boolean {
    for(let extra of power.extras) if(extra.id === modID) return true;
    for(let flaw of power.flaws) if(flaw.id === modID) return true;
    for(let flat of power.flats) if(flat.id === modID) return true;
    return false;
}

/**
 * Estou removendo a descrição de MOdificadores para reduzir o arquivo JSON.
 * Agora, quando preciso exibir essa descrição, vou caçar ela.
 * @param {number} modID ID do Modificador.
 * @returns {string} Descrição do Modificador.
*/
export function getModifierDescription(modID: number): string {
    let tempListedMod: ListedModifier;

    if(_DamageModList.includes(modID)) {
        tempListedMod = _DamageModifiers.find(elem => elem.id === modID)!
        return tempListedMod.description;
    }
    if(_AfflictionModList.includes(modID)) {
        tempListedMod = _AfflictionModifiers.find(elem => elem.id === modID)!
        return tempListedMod.description;
    }
    if(_ConcealmentModList.includes(modID)) {
        tempListedMod = _ConcealmentModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_CommunicationModList.includes(modID)) {
        tempListedMod = _CommunicationModifier.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_GrowthModList.includes(modID)) {
        tempListedMod = _GrowthModifier.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_CreateModList.includes(modID)) {
        tempListedMod = _CreateModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_HealingModList.includes(modID)) {
        tempListedMod = _HealingModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_DeflectionModList.includes(modID)) {
        tempListedMod = _DeflectionModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_ShrinkingModList.includes(modID)) {
        tempListedMod = _ShrinkingModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_WeakenModList.includes(modID)) {
        tempListedMod = _WeakenModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_IllusionModList.includes(modID)) {
        tempListedMod = _IllusionModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_ImmunityModList.includes(modID)) {
        tempListedMod = _ImmunityModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_InsubstantialModList.includes(modID)) {
        tempListedMod = _InsubstantialModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_MorphModList.includes(modID)) {
        tempListedMod = _MorphModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_MindReadingModList.includes(modID)) {
        tempListedMod = _MindReadingModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_TeleportModList.includes(modID)) {
        tempListedMod = _TeleportModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_FlightModList.includes(modID)) {
        tempListedMod = _FlightModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_SummonModList.includes(modID)) {
        tempListedMod = _SummonModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_MoveObjectsModList.includes(modID)) {
        tempListedMod = _MoveObjectsModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_NullifyModList.includes(modID))  {
        tempListedMod = _NullifyModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_RegenerationModList.includes(modID)) {
        tempListedMod = _RegenerationModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_RemoteSensesModList.includes(modID)) {
        tempListedMod = _RemoteSensesModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_QuicknessModList.includes(modID)) {
        tempListedMod = _QuicknessModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    if(_VariableModList.includes(modID)) {
        tempListedMod = _VariableModifiers.find(elem => elem.id === modID)!;
        return tempListedMod.description;
    }
    tempListedMod = _ModifiersList.find(elem => elem.id === modID)!;
    
    if(tempListedMod) return tempListedMod.description
    else return '';
}