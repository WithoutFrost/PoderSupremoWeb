import Character from "../../../../Types/Character";
import { Ability } from "../../../../Types/CharactersTraits/Ability";
import { Advantage } from "../../../../Types/CharactersTraits/Advantage";
import Defense from "../../../../Types/CharactersTraits/Defense";
import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from "../../../../Types/CharactersTraits/Equipment";
import Feat from "../../../../Types/CharactersTraits/Feature";
import { Power } from "../../../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill, Skill } from "../../../../Types/CharactersTraits/Skill";
import { filterCombatSkills, findCloseCombatBonus, findInitiative, findRangedCombatBonus } from "../../../FindInCharacter/FindBonus";
import { findEnhancements, getGrowthShrinkRanksByTrait } from "../../../FindInCharacter/FindEnhancements";
import { findEquipmentByRange } from "../../../FindInCharacter/FindEquipment";
import { findPowersByEffect, findPowersByRange } from "../../../FindInCharacter/FindPower";
import { findDefensiveRoll } from "../../../FindInCharacter/FindToughness";
import { findImmunity, getEnhancedAbilityByID, getFlightSpeed, getGroundSpeed, getSizeRanks } from "../../../FindInCharacter/FindTrait";
import { findDistance, findMass } from "../../../FindRanksMeasures";
import { abilitiesSpent, advantagesSpent, defensesSpent, equipmentsSpent, languageSpent, powersSpent, skillsSpent } from "../../../GetPoints";
import { getAbilityByDefenseID, getTotalDefense } from "../../../GetRanks/Defense";
import { findAbilityBySkill, getAbilityRankBySkill, getAdvantageHitBonus, getTotalSkill } from "../../../GetRanks/Skills";
import { getPowerLevel } from "../../../NPCCalculation";
import { equipmentSpent, headquarterSize, typeOfEquip, vehicleSize } from "../../../TraitRendering/EquipmentRendering";
import { renderAdvantageText, sortTraitList, typeOfSkill } from "../../../TraitRendering/TraitsRendering";
import formatAttack, { formatBaseAttacks } from "./FormatAttacks";
import { formatPower } from "./FormatPowers";
import { AbilityData, AttackData, CharacterOtherTraits, DefenseData, EquipmentData, FeatData, MnMCharacterData, PowerData, SkillData } from "./Types/CharacterDataTypes";

/**
 * Estrutura o personagem para um modelo mais simples a ser renderizado.
 * @param {Character} character Personagem a ser formatado.
 * @param {number} characterType ID de tipo de personagem
 * @returns {MnMCharacterData}
 */
export function formatCharacter(character: Character, characterType: number = 0, parentCharacter: string = ''): MnMCharacterData {
    let characterData: MnMCharacterData;

    // 0- Personagem, 1- Capanga, 2- Parceiro, 3- Metamorfose

    characterData =  {
        name: character.name,
        playerName: character.playerName,
        powerLevel: getPowerLevel(character),
        parentCharacter: parentCharacter,
        characterType: characterType,
        abilities: formatAbilities(character),
        defenses: formatDefenses(character),
        skills: formatSkills(character),
        advantages: formatAdvantages(character),
        powers: formatPowers(character),
        equipments: formatEquipments(character),
        offensive: {
            initiative: findInitiative(character),
            closeBonus: findCloseCombatBonus(character),
            rangedBonus: findRangedCombatBonus(character),
            attacks: formatAttacks(character),
        },
        points: {
            abilities: abilitiesSpent(character),
            defenses: defensesSpent(character),
            skills: skillsSpent(character),
            advantages: advantagesSpent(character),
            powers: powersSpent(character),
            equipment: equipmentsSpent(character)
        },
        otherTraits: formatOtherTraits(character),
        personalInfo: character.personalInfo, // Como é só leitura, pode ser referência.
        complications: character.complications, // Como é só leitura, pode ser referência.
        errors: character.errors, // Como é só leitura, pode ser referência.
        journals: character.journals, // Como é só leitura, pode ser referência.
        // gallery: character.gallery,        
    };
    return characterData;
}

/**
 * Estrutura as Habilidades para serem renderizadas.
 * @param {Character} character Personagem com as Habilidades.
 * @returns {AbilityData[]} Informações extraídas do personagem.
**/
function formatAbilities(character: Character): AbilityData[] {
    const abilitiesData: AbilityData[] = [];
    let abilities: Ability[] = character.abilities;

    let totalRanks: number;
    let enhancedRanks: number;

    for(let ability of abilities) {
        totalRanks = getEnhancedAbilityByID(ability.id, character);
        enhancedRanks = (totalRanks - ability.rank);
        abilitiesData.push({
            id: ability.id,
            name: ability.name,
            rank: ability.rank,
            abrev: ability.abrev,
            isNull: ability.isNull,
            enhanced: enhancedRanks,
            total: (ability.isNull) 
                ? ((ability.isNull && enhancedRanks > 0) ? (totalRanks) : '-') 
                : (totalRanks)
        })
    }

    return abilitiesData;
}

/**
 * Estrutura as Defesas para renderização.
 * @param {Character} character Personagem com as defesas.
 * @returns {DefenseData}
**/
function formatDefenses(character: Character): DefenseData[] {
    let defList: DefenseData[] = [];
    let defenses: Defense[] = character.defenses;

    let defenseRank: number;
    let enhancedDef: number;
    let totalDefense: number;
    let totalText: string = "";
    let hasImmunity: boolean;
    let defAbility: (Ability|undefined) = undefined;
    let defRoll: number = findDefensiveRoll(character);
    
    for(let defense of defenses) {
        defAbility = getAbilityByDefenseID(defense.id, character);
        if(!defAbility) throw new Error('Habilidade não encontrada para Defesa.');
        
        totalText = "";
        // Quero toda a Resistência, mas sem a Habilidade.
        // if(defense.id === 2003) defenseRank = getTotalToughness(character) - getEnhancedAbilityByID(1002, character);
        // else defenseRank = defense.rank;

        enhancedDef = findEnhancements(defense.id, character);
        totalDefense = getTotalDefense(defense.id, character);
        hasImmunity = findImmunity(defense.id, character.powers);
        
        // Se tenho Imunidade
        if(hasImmunity) totalText = `Imune`;
        // Se for a Habilidade for Null e não for Defesa Resistência
        else if(defAbility.isNull && defense.id !== 2003) {
            // Se não tenho aumento, empacoto e devolvo.
            if(enhancedDef === 0) totalText = `Nulo`;
        }
        else totalText = (totalDefense > -1) ? `+${totalDefense}` : `${totalDefense}`;

        if(defense.id === 2003 && defRoll > 0) {
            totalText += ((totalDefense - defRoll) > -1) ? `/+${totalDefense - defRoll} vulnerável` : `/${totalDefense - defRoll} vulnerável`;
        }

        // Acrescentar ao bloco
        defList.push({
            id: defense.id, 
            name: defense.name, 
            total: totalDefense,
            totalText: totalText,
        });
    }

    return defList;
}

/**
 * Estrutura as Perícias para renderização.
 * @param {Character} character Personagem com as Perícias.
 * @returns {SkillData} Perícias formatadas para exportação.
**/
function formatSkills(character: Character): SkillData[] {
    let skillList: SkillData[] = [];

    // Perícias
    const baseSkills: Skill[] = character.skills;

    const combatSkills: CombatSkill[] = sortTraitList(filterCombatSkills(character.extraSkills));
    const closeCombatSkills: CombatSkill[] = combatSkills.filter(elem => !elem.isRanged);
    const rangedCombatSkills: CombatSkill[] = combatSkills.filter(elem => elem.isRanged);
    const expertises: ExpertiseSkill[] = sortTraitList(character.extraSkills.filter(elem => (typeOfSkill(elem) === 1))) as ExpertiseSkill[];

    // Acrobacias 0
    skillList.push({
        id: baseSkills[0].id,
        name: baseSkills[0].name,
        rank: baseSkills[0].rank,
        abiValues: `${findAbilityBySkill(baseSkills[0], character).abrev} ${getAbilityRankBySkill(baseSkills[0], character)}`,
        otherValues: `${
            findEnhancements(baseSkills[0].id, character) + getGrowthShrinkRanksByTrait(baseSkills[0].id, character.powers)
        }`,
        total: getTotalSkill(baseSkills[0], character)
    });
    
    // Atletismo 1
    skillList.push({
        id: baseSkills[1].id,
        name: baseSkills[1].name,
        rank: baseSkills[1].rank,
        abiValues: `${findAbilityBySkill(baseSkills[1], character).abrev} ${getAbilityRankBySkill(baseSkills[1], character)}`,
        otherValues: `${
            findEnhancements(baseSkills[1].id, character) + getGrowthShrinkRanksByTrait(baseSkills[1].id, character.powers)
        }`,
        total: getTotalSkill(baseSkills[1], character)
    });
    
    // Perícias Combate À Distância
    if(rangedCombatSkills.length > 0) {
        skillList.push({
            id: 3014,
            name: 'Combate À Distância',
            rank: '',
            abiValues: '',
            otherValues: '',
            total: ''
        });
        
        let rangedName: string = ''
        for(let rangedSkill of rangedCombatSkills) {
            rangedName = (rangedSkill.name).replace('Combate A Distância', '•').replace('Combate À Distância', '•').replace(':', '');
            skillList.push({
                id: rangedSkill.id,
                name: rangedName,
                rank: rangedSkill.rank,
                abiValues: `${findAbilityBySkill(rangedSkill, character).abrev} ${getAbilityRankBySkill(rangedSkill, character)}`,
                otherValues: `${findEnhancements(rangedSkill.id, character) + getAdvantageHitBonus(character, true)}`,
                total: getTotalSkill(rangedSkill, character)
            });
        }
    }

    // Perícias Combate Corpo-a-corpo
    if(closeCombatSkills.length > 0) {
        skillList.push({
            id: 3015,
            name: 'Combate Corpo-a-Corpo',
            rank: '',
            abiValues: '',
            otherValues: '',
            total: ''
        });
        
        let closeName: string = '';
        for(let closeSkill of closeCombatSkills) {
            closeName = (closeSkill.name).replace('Combate Corpo-a-corpo', '•').replace(':', '');
            skillList.push({
                id: closeSkill.id,
                name: closeName,
                rank: closeSkill.rank,
                abiValues: `${findAbilityBySkill(closeSkill, character).abrev} ${getAbilityRankBySkill(closeSkill, character)}`,
                otherValues: `${findEnhancements(closeSkill.id, character) + getAdvantageHitBonus(character, false)}`,
                total: getTotalSkill(closeSkill, character)
            });
        }
    }

    // Enganação 2
    skillList.push({
        id: baseSkills[2].id,
        name: baseSkills[2].name,
        rank: baseSkills[2].rank,
        abiValues: `${findAbilityBySkill(baseSkills[2], character).abrev} ${getAbilityRankBySkill(baseSkills[2], character)}`,
        otherValues: '',
        total: getTotalSkill(baseSkills[2], character)
    });

    // Especialidades
    if(expertises.length > 0) {
        let expertiseName: string = '';
        skillList.push({
            id: 3016,
            name: 'Especialidades',
            rank: '',
            abiValues: '',
            otherValues: '',
            total: ''
        });
        
        let abrev: string = '';
        for(let expertise of expertises) {
            expertiseName = expertise.name.replace('Especialidade', '•').replace(':', '');
            abrev = `${findAbilityBySkill(expertise, character).abrev}` || '';
            skillList.push({
                id: expertise.id,
                name: `${expertiseName} (${abrev})`,
                rank: expertise.rank,
                abiValues: `${abrev} ${getAbilityRankBySkill(expertise, character)}`,
                otherValues: `${findEnhancements(expertise.id, character)}`,
                total: getTotalSkill(expertise, character)
            });
        }
    }

    // Restante das Perícias
    for(let skill of baseSkills.slice(3)) {
        skillList.push({
            id: skill.id,
            name: skill.name,
            rank: skill.rank,
            abiValues: `${findAbilityBySkill(skill, character).abrev} ${getAbilityRankBySkill(skill, character)}`,
            otherValues: `${findEnhancements(skill.id, character) + getGrowthShrinkRanksByTrait(skill.id, character.powers)}`,
            total: getTotalSkill(skill, character)
        });
    }

    return skillList;
}

/**
 * Estrutura as Vantagens para renderização.
 * @param character Personagem com as vantagens.
 * @returns {FeatData[]}
**/
function formatAdvantages(character: Character): FeatData[] {
    let advData: FeatData[] = [];
    let advantageList: any[] = character.advantages; 
    
    // Idiomas
    let languageList: string = "";
    for(let language of character.languages) languageList += `${language.text}, `;
    languageList = languageList.replace(/..$/,"");

    // Se tem idiomas
    let languagePoints = languageSpent(character.languages);
    if(languagePoints > 0) {
        advantageList = advantageList.concat([{id: 4098, name: "Idiomas", rank: languagePoints, traitText: languageList, instanceID: -1}]);
    }
    
    // Se tem equipamentos
    let equipPoints = Math.ceil(equipmentsSpent(character)/5);
    if(equipPoints > 0) {
        advantageList = advantageList.concat([{id: 4099, name: "Equipamento", rank: equipPoints, traitText: "", instanceID: -1}]);
    }

    advantageList = sortTraitList(advantageList);

    advData = advantageList.map((elem) => formatAdvantage(elem));

    return advData;
}

/**
 * Estrutura Vantagem para ser renderizada.
 * @param advantage Vantagem a ser estruturada.
 * @returns {FeatData}
**/
export function formatAdvantage(advantage: (Advantage | any)): FeatData {
    let advData: FeatData;
    advData = {
        id: `${advantage.id}${advantage.instanceID}`,
        name: advantage.name,
        rank: advantage.rank,
        trait: (advantage.traitText) ? advantage.traitText : ''
    }
    return advData;
}

/**
 * Estrutura característica para ser renderizada.
 * @param feat Característica a ser renderizada (Vantagens, Características, Cômodos, etc.)
 * @returns {FeatData}
**/
function formatFeat(feat: (Feat | any)): FeatData {
    let featData: FeatData;
    featData = {
        id: `${feat.id}${feat.instanceID}`,
        name: feat.name, 
        rank: feat.rank, 
        trait: (feat.traitText) ? feat.traitText : ''
    }
    return featData;
}

/**
 * Estrutura as Vantagens em um parágrafo para renderização.
 * @param character Personagem com as vantagens.
 * @returns {string}
**/
export function formatAdvantagesAsText(character: Character): string {

    // Idiomas
    let languageList: string = "";
    for(let language of character.languages) languageList += `${language.text}, `;
    languageList = languageList.replace(/..$/,"");

    let advantageList: any[] = character.advantages;
    advantageList = advantageList.concat([
        {id: 4098, name: "Idiomas", rank: languageSpent(character.languages), traitText: languageList, instanceID: -1}, 
        {id: 4099, name: "Equipamento", rank: Math.ceil(equipmentsSpent(character)/5), traitText: "", instanceID: -1}
    ]);
    advantageList = sortTraitList(advantageList);

    let output: string = '';
    for(let advantage of advantageList) output += renderAdvantageText(advantage, character);
    if(output.endsWith(', ')) output = output.replace(/..$/,".");

    return output;
}

/**
 * Estrutura poderes para renderização.
 * @param character Personagem com os poderes
 * @returns {PowerData[]}
**/
function formatPowers(character: Character): PowerData[] {
    let powersData: PowerData[] = [];
    powersData = character.powers.map((elem: Power) => formatPower(elem));
    powersData = sortTraitList(powersData) as PowerData[];
    return powersData;
}

/**
 * Estrutura equipamentos para renderização.
 * @param {Character} character Personagem com os Equipamentos.
 * @returns {EquipmentData[]}
**/
function formatEquipments(character: Character): EquipmentData[] {
    let equipments: Equipment[] = character.equipment;
    let equipmentData: EquipmentData[] = equipments.map(elem => formatEquipment(elem));
    
    return equipmentData;
}

/**
 * Estrutura equipamento para renderização.
 * @param {Equipment} equipment Equipamento a ser estruturado
 * @returns {EquipmentData}
 */
function formatEquipment(equipment: Equipment): EquipmentData {
    let equipData: EquipmentData;

    // NORMAL | PODER | VEÍCULO | QUARTEL-GENERAL | MÚLTIPLOS | ARRANJO
    // Tipos: NE | PE | V | QG | ME | AE

    if(typeOfEquip(equipment) === PowerEquipment) {
        equipData = {
            id: `${equipment.id}${equipment.instanceID}`,
            name: (equipment as PowerEquipment).power.name,
            equipType: 'Poder',
            totalPoints: equipmentSpent(equipment),
            powerEquipData: formatPower((equipment as PowerEquipment).power)
        };
    }
    else if(typeOfEquip(equipment) === Vehicle) {
        equipData = {
            id: `${equipment.id}${equipment.instanceID}`,
            name: equipment.name,
            equipType: 'Veículo',
            totalPoints: equipmentSpent(equipment),
            size: vehicleSize((equipment as Vehicle).sizeID),
            strength: (equipment as Vehicle).strength,
            toughness: (equipment as Vehicle).toughness,
            defense: (10 + (equipment as Vehicle).defense + ((equipment as Vehicle).sizeID * -2)),
            features: (equipment as Vehicle).features.map(elem => formatFeat(elem)),
            rooms: (equipment as Vehicle).rooms.map(elem => formatFeat(elem)),
            powers: (equipment as Vehicle).powers.map(elem => formatPower(elem))
        };
    }
    else if(typeOfEquip(equipment) === Headquarter) {
        equipData = {
            id: `${equipment.id}${equipment.instanceID}`,
            name: equipment.name,
            equipType: 'Quartel-General',
            totalPoints: equipmentSpent(equipment),
            size: headquarterSize((equipment as Headquarter).sizeID),
            toughness: (equipment as Headquarter).toughness,
            features: (equipment as Headquarter).features.map(elem => formatFeat(elem)),
            rooms: (equipment as Headquarter).rooms.map(elem => formatFeat(elem)),
            powers: (equipment as Headquarter).powers.map(elem => formatPower(elem))
        };
    }
    else if(typeOfEquip(equipment) === MultipleEquipments) {
        equipData = {
            id: `${equipment.id}${equipment.instanceID}`,
            name: equipment.name,
            equipType: 'Múltiplos Equipamentos',
            totalPoints: equipmentSpent(equipment),
            equipList: (equipment as MultipleEquipments).equipments.map(elem => formatEquipment(elem))
        };
    }
    else if(typeOfEquip(equipment) === EquipArray) {
        equipData = {
            id: `${equipment.id}${equipment.instanceID}`,
            name: equipment.name,
            equipType: 'Arranjo Equipamentos',
            totalPoints: equipmentSpent(equipment),
            equipList: (equipment as MultipleEquipments).equipments.map(elem => formatEquipment(elem))
        };
    }
    else {
        equipData = {
            id: `${equipment.id}${equipment.instanceID}`,
            name: equipment.name,
            equipType: 'NE',
            totalPoints: equipmentSpent(equipment)
        }
    }

    return equipData;
}

function formatAttacks(character: Character): AttackData[] {
    let attacksData: AttackData[] = [];

    let baseAttacks: AttackData[] = formatBaseAttacks(character);

    let closePowers: Power[] = findPowersByRange(character.powers, 1);
    let closeEquip: PowerEquipment[] = findEquipmentByRange(character.equipment, 1);
    let rangedPowers: Power[] = findPowersByRange(character.powers, 2);
    let rangedEquip: PowerEquipment[] = findEquipmentByRange(character.equipment, 2);
    let perceptionPowers: Power[] = findPowersByRange(character.powers, 3);
    let perceptionEquip: PowerEquipment[] = findEquipmentByRange(character.equipment, 3);

    let closeAttacksData: AttackData[] = closePowers.map(elem => formatAttack(elem, character, false));
    let rangedAttacksData: AttackData[] = rangedPowers.map(elem => formatAttack(elem, character, false));
    let perceptionAttacksData: AttackData[] = perceptionPowers.map(elem => formatAttack(elem, character, false));
    
    let closeEquipAttacksData: AttackData[] = closeEquip.map(elem => formatAttack(elem.power, character, true));
    let rangedEquipAttacksData: AttackData[] = rangedEquip.map(elem => formatAttack(elem.power, character, true));
    let perceptionEquipAttacksData: AttackData[] = perceptionEquip.map(elem => formatAttack(elem.power, character, true));

    attacksData = attacksData.concat(
        baseAttacks[0], baseAttacks[1], sortTraitList(closeAttacksData), sortTraitList(closeEquipAttacksData), 
        baseAttacks[2], sortTraitList(rangedAttacksData), sortTraitList(rangedEquipAttacksData),
        sortTraitList(perceptionAttacksData), sortTraitList(perceptionEquipAttacksData)
    );

    return attacksData;
}

function formatOtherTraits(character: Character): CharacterOtherTraits {
    // Carga
    let totalLoad: number = getEnhancedAbilityByID(1001, character);
    // + levantamento de peso.
    let powerLiftingList: Power[] = findPowersByEffect(5050, character.powers);
    totalLoad += powerLiftingList.reduce((total, power) => {return total + power.rank}, 0);

    // Tamanho
    let sizeRanks: number = getSizeRanks(character);
    // Velocidade
    //      Terrestre
    let groundSpeed: number = getGroundSpeed(character);
    //      Velocidade de Voo
    let flightSpeed: number = getFlightSpeed(character);

    let isStrNull: boolean = character.abilities[0].isNull;

    // Outros Movimentos
    // Idiomas
    // alert(totalLoad)
    let payload: string = (isStrNull || totalLoad < -6) ? 'Nenhuma' : findMass(totalLoad);
    let sizeTxt: string = `Grad. ${sizeRanks}, até ${findDistance(sizeRanks)}`;
    let groundMovementTxt: string = `${findDistance(groundSpeed)}/ação de movimento - ${findDistance(groundSpeed + 9)}/hora.`;
    let flightMovementTxt: string = `${findDistance(flightSpeed)}/ação de movimento - ${findDistance(flightSpeed + 9)}/hora.`;

    let languages: string[] = character.languages.map(elem => elem.text);

    let otherTraits: CharacterOtherTraits = {
        liftingCap: payload,
        languages: languages.join(', '),
        size: sizeTxt,
        groundSpeed: groundMovementTxt,
        flightSpeed: (flightSpeed > 0) ? flightMovementTxt : '',
    }

    return otherTraits;
}