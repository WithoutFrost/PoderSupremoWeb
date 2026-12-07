import _AllAdvantagesList from "../Database/Advantages";
import { Advantage, ImprovedCritical, MinionSideKick } from "../Types/CharactersTraits/Advantage";
import { ListedFeat } from "../Types/CharactersTraits/Feature";
import { Effect } from "../Types/CharactersTraits/Effect";
import { Affliction, Damage, EnhancedExtra, EnhancedTrait, Morph, MultiplePowers, Power, PowerArray, PowerOptions, StrengthEffect, Summon, Variable } from "../Types/CharactersTraits/Power";
import { Modifier } from "../Types/CharactersTraits/Modifier";
import { _AfflictionModifiers, _AfflictionModList, _CommunicationModifier, _CommunicationModList, _ConcealmentModifiers, _ConcealmentModList, _CreateModifiers, _CreateModList, _DamageModifiers, _DamageModList, _DeflectionModifiers, _DeflectionModList, _FlightModifiers, _FlightModList, _GrowthModifier, _GrowthModList, _HealingModifiers, _HealingModList, _IllusionModifiers, _IllusionModList, _ImmunityModifiers, _ImmunityModList, _InsubstantialModifiers, _InsubstantialModList, _MindReadingModifiers, _MindReadingModList, _ModifiersList, _MorphModifiers, _MorphModList, _MoveObjectsModifiers, _MoveObjectsModList, _NullifyModifiers, _NullifyModList, _QuicknessModifiers, _QuicknessModList, _RegenerationModifiers, _RegenerationModList, _RemoteSensesModifiers, _RemoteSensesModList, _ShrinkingModifiers, _ShrinkingModList, _SummonModifiers, _SummonModList, _TeleportModifiers, _TeleportModList, _VariableModifiers, _VariableModList, _WeakenModifiers, _WeakenModList } from "../Database/Modifiers";
import { _EffectManager } from "../Database/Effects";
import { CombatSkill, ExpertiseSkill, Skill } from "../Types/CharactersTraits/Skill";
import { EffectOption, ListedEffectOption } from "../Types/CharactersTraits/EffectOption";
import { comprehendOptions, concealmentOptions, enviromentOptions, immunityOptions, luckControlOptions, movementOptions, sensesOptions } from "../Database/EffectsOptions";
import { IDSeed, _PortControl } from "./IDGenerator";


/**
 * Cria um Poder a partir de seu Efeito. 
 * Esta função recebe o ID e, a partir do tal, procura o efeito correspondente para fazer o poder de fato.
 * @param {number} effectID - ID do Efeito.
 * @returns {Power} - Poder novo.
**/
export function makePowerByID(effectID: number): (Power|Affliction|Summon|Morph|Damage|EnhancedTrait|Variable|PowerArray|MultiplePowers|StrengthEffect|EnhancedExtra) {
    let allEffects: Effect[] = _EffectManager.getAllEffects();
    let effect: (Effect) = allEffects.find(elem => elem.id === effectID)!;
    return makePowerEffect(effect!);
}

/**
 * Monta um Poder a partir de seu Efeito.
 * @param {Effect} effect - Efeito de Poder.
 * @returns {Power} - Poder pronto.
**/
function makePowerEffect(effect: Effect): Power {
    let effectID: Number = effect.id;
    let power: (Power|Affliction|Summon|Morph|Damage|EnhancedTrait|Variable|PowerArray|MultiplePowers|StrengthEffect|EnhancedExtra);

    switch(effectID){
        default: return new Power(effect);
        case 5001: return new Affliction(effect);
        case 5003:
        case 5004: 
        case 5007: 
        case 5009: 
        case 5020: 
        case 5027: 
        case 5035: return new PowerOptions(effect);
        case 5022: return new Summon(effect);
        case 5025: return new Morph(effect);
        case 5006: return new EnhancedTrait(effect);
        case 5013: return new Damage(effect);
        case 5038: return new Variable(effect);
        case 5042: return new PowerArray(effect);
        case 5043: power = new MultiplePowers(effect); 
            power.removable = 1;
           return power;
        case 5048:
        case 5045: 
        case 5046: return new MultiplePowers(effect);
        case 5047: return new StrengthEffect(effect);
        case 5049: return new EnhancedExtra(effect);
    }
}

/**
 * Cria uma Perícia extra nova.
 * @param {number} type - Tipo de Perícia (1- Especialidade, 2- Combate À Distância, 3- Combate Corpo-a-corpo).
 * @returns {Skill} - Nova Perícia.
**/
export function makeSkill(type: number, abilityID: number = 1006): Skill {
    switch(type){
        default: 
        case 1: return new ExpertiseSkill(IDSeed(), "Especialidade", abilityID);
        case 2: return new CombatSkill(IDSeed(), "Combate A Distância", true);
        case 3: return new CombatSkill(IDSeed(), "Combate Corpo-a-corpo", false);
    }
}

/**
 * Cria uma Vantagem a partir de seu ID.
 * @param {number} advID - ID da Vantagem.
 * @returns {Advantage | ImprovedCritical | MinionSideKick} - Nova Vantagem.
**/
export function makeAdvByID(advID: number): (Advantage|ImprovedCritical|MinionSideKick) {
    let advantage: ListedFeat = _AllAdvantagesList.find(elem => elem.id === advID)!;
    switch(advID){
        default: return new Advantage(advantage);
        case 4039: return new ImprovedCritical(advantage); 
        // Capanga
        case 4037: return makeMinionSidekick(advantage, true);
        // Parceiro
        case 4074: return makeMinionSidekick(advantage, false);
    }
}

/**
 * Cria uma nova vantagem de Capanga ou de Parceiro.
 * @param {ListedFeat} advantage - Listagem de Vantagem com as informações da Vantagem.
 * @param {boolean} isMinion - Se é Capanga ou Parceiro.
 * @returns {MinionSideKick} - Vantagem Capanga/Parceiro.
**/
export function makeMinionSidekick(advantage: ListedFeat, isMinion: boolean): MinionSideKick {
    let adv: MinionSideKick = new MinionSideKick(advantage); 
    adv.character.name = adv.character.personalInfo.heroicName = `${(isMinion) ? "Capanga" : "Parceiro"}`;
    adv.character.powerLevel = _PortControl.currentPowerLevel;
    adv.character.totalPoints = (isMinion) ? (adv.rank * 15) : (adv.rank * 5);
    return adv;
}

// Completa: 15/03/2022
/**
 * Cria um Modificador a partir de seu ID.
 * @param {number} modID - ID do Modificador.
 * @returns {Modifier} - Novo Modificador.
**/
export function makeModByID(modID: number): Modifier {
    if(_DamageModList.includes(modID)) 
        return new Modifier(_DamageModifiers.find(elem => elem.id === modID)!)
    if(_AfflictionModList.includes(modID))
        return new Modifier(_AfflictionModifiers.find(elem => elem.id === modID)!);
    if(_ConcealmentModList.includes(modID))
        return new Modifier(_ConcealmentModifiers.find(elem => elem.id === modID)!);
    if(_CommunicationModList.includes(modID))
        return new Modifier(_CommunicationModifier.find(elem => elem.id === modID)!);
    if(_GrowthModList.includes(modID))
        return new Modifier(_GrowthModifier.find(elem => elem.id === modID)!);
    if(_CreateModList.includes(modID))
        return new Modifier(_CreateModifiers.find(elem => elem.id === modID)!);
    if(_HealingModList.includes(modID))
        return new Modifier(_HealingModifiers.find(elem => elem.id === modID)!);
    if(_DeflectionModList.includes(modID))
        return new Modifier(_DeflectionModifiers.find(elem => elem.id === modID)!);
    if(_ShrinkingModList.includes(modID))
        return new Modifier(_ShrinkingModifiers.find(elem => elem.id === modID)!);
    if(_WeakenModList.includes(modID))
        return new Modifier(_WeakenModifiers.find(elem => elem.id === modID)!);
    if(_IllusionModList.includes(modID))
        return new Modifier(_IllusionModifiers.find(elem => elem.id === modID)!);
    if(_ImmunityModList.includes(modID))
        return new Modifier(_ImmunityModifiers.find(elem => elem.id === modID)!);
    if(_InsubstantialModList.includes(modID))
        return new Modifier(_InsubstantialModifiers.find(elem => elem.id === modID)!);
    if(_MorphModList.includes(modID))
        return new Modifier(_MorphModifiers.find(elem => elem.id === modID)!);
    if(_MindReadingModList.includes(modID))
        return new Modifier(_MindReadingModifiers.find(elem => elem.id === modID)!);
    if(_TeleportModList.includes(modID))
        return new Modifier(_TeleportModifiers.find(elem => elem.id === modID)!);
    if(_FlightModList.includes(modID))
        return new Modifier(_FlightModifiers.find(elem => elem.id === modID)!);
    if(_SummonModList.includes(modID))
        return new Modifier(_SummonModifiers.find(elem => elem.id === modID)!);
    if(_MoveObjectsModList.includes(modID))
        return new Modifier(_MoveObjectsModifiers.find(elem => elem.id === modID)!);
    if(_NullifyModList.includes(modID)) 
        return new Modifier(_NullifyModifiers.find(elem => elem.id === modID)!);
    if(_RegenerationModList.includes(modID))
        return new Modifier(_RegenerationModifiers.find(elem => elem.id === modID)!);
    if(_RemoteSensesModList.includes(modID))
        return new Modifier(_RemoteSensesModifiers.find(elem => elem.id === modID)!);
    if(_QuicknessModList.includes(modID))
        return new Modifier(_QuicknessModifiers.find(elem => elem.id === modID)!);
    if(_VariableModList.includes(modID))
        return new Modifier(_VariableModifiers.find(elem => elem.id === modID)!);
    return new Modifier(_ModifiersList.find(elem => elem.id === modID)!)
}

/**
 * Cria uma nova Opção de Efeito.
 * @param {number} optionID - ID de Opção de Efeito.
 * @returns {EffectOption} - Nova Opção de Efeito.
**/
export function makeEffectOption(optionID: number): EffectOption {
    let option: EffectOption;
    let listedOpt: ListedEffectOption;
    let optionsList: ListedEffectOption[] = enviromentOptions.concat(concealmentOptions, 
    comprehendOptions, luckControlOptions, immunityOptions, movementOptions, sensesOptions);
    listedOpt = optionsList.find(elem => elem.id === optionID)!;
    option = new EffectOption(listedOpt);
    return option;
}