import Character from "../../Types/Character";
import { Ability } from "../../Types/CharactersTraits/Ability";
import { Advantage, ImprovedCritical, MinionSideKick } from "../../Types/CharactersTraits/Advantage";
import { Complication } from "../../Types/CharactersTraits/Complication";
import Defense from "../../Types/CharactersTraits/Defense";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from "../../Types/CharactersTraits/Equipment";
import Feat from "../../Types/CharactersTraits/Feature";
import TextTrait from "../../Types/CharactersTraits/TextTrait";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, PowerArray, Damage, EnhancedTrait, TraitEnhancement, MultiplePowers, Power, Summon, Variable, PowerOptions, StrengthEffect, Morph } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill, Skill } from "../../Types/CharactersTraits/Skill";
import { IDSeed } from "../IDGenerator";
import { typeOfEquip } from "../TraitRendering/EquipmentRendering";
import { typeOfSkill } from "../TraitRendering/TraitsRendering";
import ChosenAttacks from "../../Types/CharactersTraits/ChosenAttacks";
import { findEffect } from "../FindInCharacter/FindPower";
import { Effect } from "../../Types/CharactersTraits/Effect";
import { Journal } from "../../Types/CharactersTraits/Journal";
import * as CharacterBuilder from "./CharacterBuilder";
import { _EffectManager } from "../../Database/Effects";

export function copyCharacter(character: Character): Character {
    let newChar = CharacterBuilder.createCharacter();
    newChar.id = IDSeed();
    newChar.powerLevel      = character.powerLevel;
    newChar.pointsPerLevel  = character.pointsPerLevel;
    newChar.totalPoints = character.totalPoints;
    newChar.personalInfo  = {...character.personalInfo};
    newChar.name = newChar.personalInfo.heroicName = CharacterBuilder.createCharacterName([character.name], character.name.split("nº")[0].trim());
    newChar.abilities     = copyAbilities(character.abilities);
    newChar.defenses      = copyDefenses(character.defenses);
    newChar.skills        = copySkills(character.skills);
    newChar.extraSkills   = copyExtraSkills(character.extraSkills);
    newChar.advantages    = copyAdvantages(character.advantages);
    newChar.languages     = copyLanguages(character.languages);
    newChar.powers        = copyPowers(character.powers);
    newChar.equipment     = copyEquipments(character.equipment);
    newChar.gallery       = [...character.gallery];
    newChar.complications = copyComplications(character.complications);
    newChar.journals      = copyProgression(character.journals);
    return newChar;
}

function copyAbilities(abilities: Ability[]): Ability[] {
    let _abilities: Ability[] = [
        {...abilities[0]},
        {...abilities[1]},
        {...abilities[2]},
        {...abilities[3]},
        {...abilities[4]},
        {...abilities[5]},
        {...abilities[6]},
        {...abilities[7]},
    ];    
    return _abilities;
}

function copyDefenses(defenses: Defense[]): Defense[] {
    let _defenses: Defense[] = [
        {...defenses[0]}, 
        {...defenses[1]},
        {...defenses[2]},
        {...defenses[3]},
        {...defenses[4]},
    ];
    return _defenses;
}

function copySkills(skills: Skill[]): Skill[] {
    let _skills: Skill[] = [
        {...skills[0]}, 
        {...skills[1]}, 
        {...skills[2]}, 
        {...skills[3]}, 
        {...skills[4]}, 
        {...skills[5]}, 
        {...skills[6]}, 
        {...skills[7]}, 
        {...skills[8]}, 
        {...skills[9]}, 
        {...skills[10]}, 
        {...skills[11]}, 
        {...skills[12]},
    ];
    return _skills;
}

function copyExtraSkills(extraSkills: Skill[]): Skill[] {
    let _extras: Skill[] = [];
    let _expSk: ExpertiseSkill;
    let combatSkill: CombatSkill;
    let _newAttacks: ChosenAttacks;

    for(let extraSkill of extraSkills) {
        if(typeOfSkill(extraSkill) === 1) {
            _expSk = new ExpertiseSkill(extraSkill.id, extraSkill.name);
            _expSk.rank = extraSkill.rank;
            _expSk.trait = (extraSkill as ExpertiseSkill).trait;
            _extras.push(_expSk);
        }
        else {
            combatSkill = new CombatSkill(extraSkill.id, extraSkill.name, (extraSkill as CombatSkill).isRanged);
            combatSkill.rank = extraSkill.rank;
            _newAttacks = new ChosenAttacks(combatSkill.id);
            _newAttacks.descriptor = (extraSkill as CombatSkill).chosenAttacks.descriptor;
            _newAttacks.list = [...(extraSkill as CombatSkill).chosenAttacks.list];
            combatSkill.chosenAttacks = (extraSkill as CombatSkill).chosenAttacks;
            _extras.push(combatSkill);
        }
    }

    return _extras;
}

function copyAdvantages(advantages: Advantage[]): Advantage[] {
    let _advantages: Advantage[] = [];
    for(let advantage of advantages) {
        // Crítico Aprimorado
        if(advantage.id === 4039) {
            let _chosenAttacks = new ChosenAttacks(advantage.instanceID);
            _chosenAttacks.descriptor = (advantage as ImprovedCritical).chosenAttacks.descriptor;
            for(let attack of (advantage as ImprovedCritical).chosenAttacks.list) {
                _chosenAttacks.list.push(attack);
            }
            _advantages.push({...advantage, chosenAttacks: _chosenAttacks} as ImprovedCritical);
        }
        // Parceiro ou Capanga.
        else if(advantage.id === 4074 || advantage.id === 4037) {
            _advantages.push({...advantage as MinionSideKick, character: copyCharacter((advantage as MinionSideKick).character)} as MinionSideKick);
        }
        else _advantages.push({...advantage});
    }
    return _advantages;
}

function copyLanguages(languages: TextTrait[]): TextTrait[] {
    let _languages: TextTrait[] = [];
    for(let language of languages) {
        _languages.push({id: language.id, text: language.text});
    }
    return _languages;
}

function copyPowers(powers: Power[]): Power[] {
    let _nPowers: Power[] = [];
    for(let power of powers) _nPowers.push(copyPower(power));
    return _nPowers;
}

/**
 * Copia Poder do Personagem.
 * @param {Power} power Poder a ser Copiado.
 * @returns {Power} Cópia do Poder.
**/
function copyPower(power: Power): Power {
    let copyPwr: Power;
    let effect: (Effect|undefined) = findEffect(power.effectID)!;

    switch(power.effectID){
        default: copyPwr = new Power(effect); break;
        // Aflição
        case 5001: copyPwr = new Affliction(effect); 
            (copyPwr as Affliction).conditions.firstDegree  = 
                (power as Affliction).conditions.firstDegree;
            (copyPwr as Affliction).conditions.secondDegree  = 
                (power as Affliction).conditions.secondDegree;
            (copyPwr as Affliction).conditions.thirdDegree  = 
                (power as Affliction).conditions.thirdDegree;
            
            (copyPwr as Affliction).overcomedBy = (power as Affliction).overcomedBy;
            break;
        // Dano
        case 5013: 
            copyPwr = new Damage(effect);
            (copyPwr as Damage).strengthBased = (power as Damage).strengthBased;
            (copyPwr as Damage).strengthRanks = (power as Damage).strengthRanks;
            break;
        // Morfar
        case 5025: 
            copyPwr = new Morph(effect);
            for(let character of (power as Morph).characters) {
                (copyPwr as Morph).characters.push(copyCharacter(character));
            }
        break;
        // Opções de Poder
        case 5003: 
        case 5004: 
        case 5007: 
        case 5009: 
        case 5020: 
        case 5027: 
        case 5035: 
            copyPwr = new PowerOptions(effect); 
            (copyPwr as PowerOptions).powerOptions = copyPowerOptions((power as PowerOptions).powerOptions);
        break;
        // Característica Aumentada
        case 5006: 
            copyPwr = new EnhancedTrait(effect); 
            (copyPwr as EnhancedTrait).enhancedTraits = copyModifications((power as EnhancedTrait).enhancedTraits);
            break;
        case 5022: copyPwr = new Summon(effect); 
            (copyPwr as Summon).summons = [];
            for(let summon of (power as Summon).summons) {
                (copyPwr as Summon).summons.push(copyCharacter(summon));
            }
        break;
        // Variável
        case 5038: 
            copyPwr = new Variable(effect); 
            (copyPwr as Variable).powers = copyPowers((power as Variable).powers);
            break;
        // Arranjo
        case 5042: copyPwr = new PowerArray(effect); break;
        /**
         * Dispositivo 5043
         * Efeitos Ligados 5045
         * Múltiplos Efeitos 5046
         * Forma Alternativa 5048
        **/
        case 5043:
        case 5048:
        case 5045: 
        case 5046: 
            copyPwr = new MultiplePowers(effect); 
            (copyPwr as MultiplePowers).powers = copyPowers((power as MultiplePowers).powers);
            break;
        // Feitos de Força
        case 5047: copyPwr = new StrengthEffect(effect); 
            (copyPwr as StrengthEffect).unboundedStrength = (power as StrengthEffect).unboundedStrength;
            (copyPwr as StrengthEffect).strengthRanks = (power as StrengthEffect).strengthRanks;
        break;
    }

    copyPwr.id         	  = power.id;
    copyPwr.name       	  = power.name;
    copyPwr.effectID   	  = power.effectID;
    copyPwr.baseCost   	  = power.baseCost;
    copyPwr.rank   		  = power.rank;
    copyPwr.typeID     	  = effect.type;
    copyPwr.actionID   	  = power.actionID;
    copyPwr.rangeID    	  = power.rangeID;
    copyPwr.durationID 	  = power.durationID;
    copyPwr.maxRank    	  = effect.maxRank;
    copyPwr.resistedBy	  = power.resistedBy;
    copyPwr.affectedTrait = power.affectedTrait;
    copyPwr.descriptors   = [...power.descriptors];
    copyPwr.description   = power.description;

    copyPwr.extras = copyModifiers(power.extras);
    copyPwr.flaws  = copyModifiers(power.flaws);
    copyPwr.flats  = copyModifiers(power.flats);
    copyPwr.alternateEffects = copyPowers(power.alternateEffects);
    copyPwr.enhancedAdvantages = copyAdvantages(power.enhancedAdvantages);

    copyPwr.isAlternateEffect   = power.isAlternateEffect;
    copyPwr.isDynamicEffect     = power.isDynamicEffect;

    copyPwr.removable		= power.removable;
    copyPwr.isActive 		= power.isActive;

    return copyPwr;
}

export function copyPowerAsNew(power: Power): Power {
    let _newPower: Power = copyPower(power);
    _newPower.id = IDSeed();
    return _newPower;
}

function copyModifiers(modifiers: Modifier[]): Modifier[] {
    let _modList: Modifier[] = [];
    for(let mod of modifiers) _modList.push(copyModifier(mod));
    return _modList;
}

function copyModifier(modifier: Modifier): Modifier {
    let _mod: Modifier = {...modifier};
    return _mod;
}

/**
 * Copia Opções de Efeito de um Poder.
 * @param {EffectOption[]} powerOptions Opções de Poder a ser copiadas.
 * @returns {EffectOptions[]} Cópia das Opções de Efeitos.
**/
function copyPowerOptions(powerOptions: EffectOption[]): EffectOption[] {
    let _optionList: EffectOption[] = [];
    for(let option of powerOptions) _optionList.push({...option});
    return _optionList;
}

/**
 * Copia Modificações de Características de um Poder.
 * @param {TraitEnhancement[]} traits - Modificações de Características a ser copiadsa.
 * @returns {TraitEnhancement[]} - Cópia das Modificações de Características.
**/
function copyModifications(traits: TraitEnhancement[]): TraitEnhancement[] {
    let _enhTraits: TraitEnhancement[] = [];
    for(let trait of traits) _enhTraits.push({...trait});
    return _enhTraits;
}

/**
 * Copia os Equipamentos de um Personagem.
 * @param {Equipment[]} equipments - Equipamentos a ser copiados.
 * @returns {Equipment[]} - Cópia dos Equipamentos.
**/
function copyEquipments(equipments: Equipment[]): Equipment[] {
    let _equipments: Equipment[] = [];
    for(let equip of equipments) _equipments.push(copyEquipment(equip)); 
    return _equipments;
}

/**
 * Copia um Equipamento, independente do tipo.
 * @param {Equipment} equipment Equipamento a ser copiado.
 * @returns {Equipment} Equipamento Copiado.
***/
export function copyEquipment(equip: Equipment): Equipment {
    if(typeOfEquip(equip) === PowerEquipment) {
        return copyPowerEquipment(equip as PowerEquipment);
    }
    else if(typeOfEquip(equip) === Vehicle) {
        return copyVehicle(equip as Vehicle);
    }
    else if(typeOfEquip(equip) === Headquarter) {
        return copyHeadquarter(equip as Headquarter);
    }
    else if(typeOfEquip(equip) === MultipleEquipments) {
        return copyMultipleEquipments(equip as MultipleEquipments);
    }
    else if(typeOfEquip(equip) === EquipArray) {
        return copyEquipArray(equip as EquipArray);
    }
    return copySimpleEquipment(equip);
}

/**
 * Copia um Equipamento simples.
 * @param {Equipment} equip Equipamento a ser copiado.
 * @returns {Equipment} Cópia do Equipamento.
**/
function copySimpleEquipment(equip: Equipment): Equipment {
    let equipment: Equipment = new Equipment({id: equip.id, name: equip.name, description: equip.description, cost: equip.cost});
    equipment.instanceID = IDSeed();
    return equipment;
}

/**
 * Copia Equipamento com Poder.
 * @param {PowerEquipment} equipPower Equipamento de Poder a ser copiado.
 * @returns {PowerEquipment} Cópia do Poder de Equipamento.
**/
export function copyPowerEquipment(equipPower: PowerEquipment): PowerEquipment {
    let equipment = new PowerEquipment({id: equipPower.id, name: equipPower.name, description: equipPower.description, cost: equipPower.cost}, equipPower.power, equipPower.standard);
    // Não tenho certeza, mas acho que isto pode dar problema 03/05.
    equipment.power = copyPower(equipPower.power);
    equipment.instanceID = IDSeed();
    return equipment;
}

/**
 * Copia um Veículo.
 * @param {Vehicle} vehicle Veículo a ser copiado.
 * @returns {Vehicle} Cópia do Veículo.
**/
export function copyVehicle(vehicle: Vehicle): Vehicle {
    let newVehicle: Vehicle = new Vehicle({id: vehicle.id, name: vehicle.name, description: vehicle.description, cost: vehicle.cost});
    newVehicle.sizeID       = vehicle.sizeID;
    newVehicle.strength     = vehicle.strength;
    newVehicle.defense      = vehicle.defense;
    newVehicle.toughness    = vehicle.toughness;
    newVehicle.powers       = copyPowers(vehicle.powers);
    newVehicle.features     = copyFeatures(vehicle.features);
    newVehicle.rooms        = copyRooms(vehicle.rooms);
    return newVehicle;
}

/**
 * Copia um Quartel-General.
 * @param {Headquarter} headquarter Quartel-General a ser copiado.
 * @returns {Headquarter} Cópia do Quartel-General.
**/
export function copyHeadquarter(headquarter: Headquarter): Headquarter {
    let newHeadquarter: Headquarter = new Headquarter({id: headquarter.id, name: headquarter.name, description: headquarter.description, cost: headquarter.cost});
    newHeadquarter.sizeID       = headquarter.sizeID;
    newHeadquarter.toughness    = headquarter.toughness;
    newHeadquarter.powers       = copyPowers(headquarter.powers);
    newHeadquarter.features     = copyFeatures(headquarter.features);
    newHeadquarter.rooms        = copyRooms(headquarter.rooms);
    return newHeadquarter;
}

/**
 * Copia um Múltiplos Equipamentos.
 * @param {MultipleEquipments} multipleEquip Múltiplos Equipamentos a ser copiado.
 * @returns {MultipleEquipments} Cópia do Múltiplos Equipamentos.
**/
function copyMultipleEquipments(multipleEquip: MultipleEquipments): MultipleEquipments {
    let newMultiEquipment: MultipleEquipments = new MultipleEquipments({id: multipleEquip.id, name: multipleEquip.name, description: multipleEquip.description, cost: multipleEquip.cost});
    newMultiEquipment.equipments = copyEquipments(multipleEquip.equipments);
    return newMultiEquipment;
}

/**
 * Copia um Arranjo de Equipamentos.
 * @param {EquipArray} introEquipArray Arranjo de Equipamentos a ser copiado.
 * @returns {EquipArray} Cópia do Arranjo de Equipamentos.
**/
function copyEquipArray(introEquipArray: EquipArray): EquipArray {
    let newEquipArray: EquipArray = new EquipArray({id: introEquipArray.id, name: introEquipArray.name, description: introEquipArray.description, cost: introEquipArray.cost});
    newEquipArray.equipments = copyEquipments(introEquipArray.equipments);
    return newEquipArray;
}

/**
 * Copia uma lista de Características de um equipamento (Quartel-General ou Veículos).
 * @param {Feat[]} featList Características de equipamento a ser copiada.
 * @returns {Feat[]} Cópia das Características de um Equipamento.
**/
function copyFeatures(featList: Feat[]): Feat[] {
    let list: Feat[] = [];
    for(let feat of featList) {
        list.push(
            new Feat({id: feat.id, name: feat.name, description: feat.description,maxRank: feat.maxRank, ranked: feat.ranked, exclusive: feat.exclusive, hasTrait: feat.hasTrait})
        );
    }
    return list;
}

/**
 * Copia uma lista de Cômodos de um equipamento (Quartel-General ou Veículos).
 * @param {Feat[]} featList Cômodos de equipamento a ser copiada.
 * @returns {Feat[]} Cópia das Cômodos de um Equipamento.
**/
function copyRooms(roomList: Feat[]): Feat[] {
    let list: Feat[] = [];
    for(let room of roomList) {
        list.push(new Feat(
            {id: room.id, name: room.name, description: room.description,
            maxRank: room.maxRank, ranked: room.ranked, exclusive: room.exclusive, 
            hasTrait: room.hasTrait}
        ));
    }
    return list;
}

/**
 * Copia Complicações do Personagem.
 * @param {Complication[]} complications Complicações a serem copiadas.
 * @returns {Complication[]} Cópia das Complicações.
**/
function copyComplications(complications: Complication[]): Complication[] {
    let list: Complication[] = [];
    for(let complication of complications) list.push({...complication});
    return list;
}

/**
 * Copia todos jornais de progresso do personagem.
 * @param {Journal[]} journals Lista de Jornais de programação.
 * @returns {Journal[]} 
**/
function copyProgression(journals: Journal[]): Journal[] {
    let list: Journal[] = [];
    for(let journal of journals) list.push({...journal});
    return list;
}