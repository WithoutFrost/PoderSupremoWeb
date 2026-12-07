import Character, { PersonalInfo } from "../../../Types/Character";
import { Ability } from "../../../Types/CharactersTraits/Ability";
import Defense from "../../../Types/CharactersTraits/Defense";
import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from "../../../Types/CharactersTraits/Equipment";
import { Damage, MultiplePowers, Power, PowerArray, Variable } from "../../../Types/CharactersTraits/Power";
import { Skill } from "../../../Types/CharactersTraits/Skill";
import Portfolio from "../../../Types/Portfolio";
import { findCloseCombatBonus, findImprovedCriticalRanks, findInitiative, findRangedCombatBonus, throwDamageRanks, totalPowerHitBonusByID } from "../../FindInCharacter/FindBonus";
import { findEnhancements } from "../../FindInCharacter/FindEnhancements";
import { findEquipmentByRange } from "../../FindInCharacter/FindEquipment";
import { findEffectName, findPowersByEffect, findPowersByRange } from "../../FindInCharacter/FindPower";
import { findDefensiveRoll } from "../../FindInCharacter/FindToughness";
import { findExtraCharacters, findImmunity, getEnhancedAbilityByID, getFlightSpeed, getGroundSpeed, getSizeRanks } from "../../FindInCharacter/FindTrait";
import { findDistance, findMass } from "../../FindRanksMeasures";
import { abilitiesSpent, advantagesSpent, defensesSpent, equipmentsSpent, languageSpent, powersSpent, skillsRank, skillsSpent, totalCharacterSpent } from "../../GetPoints";
import { getAbilityByDefenseID, getTotalDefense, getTotalToughness } from "../../GetRanks/Defense";
import { getPowerLevel } from "../../NPCCalculation";
import { effectNameFilter } from "../../StringUtils";
import { equipmentSpent, headquarterSize, typeOfEquip, vehicleSize } from "../../TraitRendering/EquipmentRendering";
import { powerPointSpent } from "../../TraitRendering/PowerPoints";
import { findBiggest, getBaseRank, hasPowerTraits, typeOfPower } from "../../TraitRendering/PowerRendering";
import { powerBenefits, renderAdvantageText, renderSkillText, sortTraitList } from "../../TraitRendering/TraitsRendering";
import { renderOffensivePower, renderPowerTraits } from "../ExportManagment";

export function PortToSimpleHTML(port: Portfolio): string {
    let code: string = "";
    for(let character of port.characters) {
        code += characterToSimpleHTML(character) + "";
        let extraChars: Character[] = findExtraCharacters(character);

        code += `\n<hr/>\n`;
        
        if(extraChars.length > 0) code += ` <br /> <h1>PERSONAGENS EXTRAS</h1> <br />`;
        for(let extraChar of extraChars) {
            code += `${characterToSimpleHTML(extraChar)}`;
        }
    }
    return code;
}

function characterToSimpleHTML(character: Character): string {
    let textSheet: string = "";

    textSheet += `<h2>${character.name}`;
    textSheet += (character.personalInfo.realName !== "") ? ` (${character.personalInfo.realName})` : '';
    textSheet += ` - NP ${getPowerLevel(character)}</h2>`;
    
    // Espaçamento
    textSheet += `<br />`;

    // Habilidades
    textSheet += `${AbilitiesToSimpleHTML(character)}`;    

    // Defesas
    textSheet += `${defensesToSimpleHTML(character)}`;

    // Perícias
    textSheet += `${skillsToSimpleHTML(character)}`;

    // Vantagens
    textSheet += `${advantagesToSimpleHTML(character)}`;

    // Poderes
    textSheet += `${powersToSimpleHTML(character)}`;
    
   // Equipamentos
   if(character.equipment.length > 0) textSheet += `${equipmentsToSimpleHTML(character)}`;

    // Ofensiva
    textSheet += `${offensiveToSimpleHTML(character)}`;

    // Pontos
    textSheet += `${pointsToSimpleHTML(character)}`;

    // Outras Características
    textSheet += `${otherTraitsToSimpleHTML(character)}`;

    // Pessoal
    textSheet += `${personalToSimpleHTML(character)}`;

    // Erros
    textSheet += `${errorsToSimpleHTML(character)}`;

    let beautify_html = require('js-beautify').html;
    textSheet = beautify_html(textSheet, {indent_size: 2});

    return textSheet;
}

function AbilitiesToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    let abilities: Ability[] = character.abilities;

    textSheet += `<b>HABILIDADES (${abilitiesSpent(character)} pontos):</b>\n`;
    //textSheet += `<br />\n`;
    for(let ability of abilities) {
        textSheet += `• ${ability.name} `;
        if(ability.isNull) textSheet += `-`;
        else textSheet += `${ability.rank}`;
        if((getEnhancedAbilityByID(ability.id, character) !== ability.rank))
            textSheet += `/${getEnhancedAbilityByID(ability.id, character)}`;
        textSheet += `\n`;
    }

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function defensesToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    // Defesas
    textSheet += `<b>DEFESAS (${defensesSpent(character)} pontos):</b>\n`;
    //textSheet += `<br />`
    for(let defense of character.defenses) {
        textSheet += `${renderDefenseHTML(defense, character)}`;
    }

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param defense 
 * @param character 
 * @returns 
**/
function renderDefenseHTML(defense: Defense, character: Character): string {
    let textSheet: string = "";

    let defAbility: (Ability|undefined) = getAbilityByDefenseID(defense.id, character);
    if(defAbility === undefined) return '';

    let defenseRank: number = defense.rank;
    // Quero toda a Resistência, mas sem a Habilidade.
    if(defense.id === 2003) {
        defenseRank = getTotalToughness(character) - getEnhancedAbilityByID(1002, character);
    }

    // Defesa Aumentada
    let enhancedDef: number = findEnhancements(defense.id, character);

    // (+Total)
    let totalDefense: number = getTotalDefense(defense.id, character);

    let totalText: string = "";

    // Tenho Imunidade
    let hasImmunity = findImmunity(defense.id, character.powers);

    // Se tenho Imunidade
    if(hasImmunity) {
        totalText = `Imune`;
    }
    // Se for a Habilidade for Null e não for Defesa Resistência
    else if(defAbility.isNull && defense.id !== 2003) {
        // Se não tenho aumento, empacoto e devolvo.
        if(enhancedDef === 0) totalText = `Nulo`;
    }
    else totalText = (totalDefense > -1) ? `+${totalDefense}` : `${totalDefense}`;

    // Comportamento normal.
    if(defense.id === 2003) {
        let defRoll: number = findDefensiveRoll(character);
        if(defRoll > 0) totalText += `/${totalDefense - defRoll} vulnerável`;
    }

    textSheet += `• <b>${defense.name}:</b> Bônus +${defenseRank}`
    //      Defesa Aumentada
    if(enhancedDef !== 0) {
        textSheet += (enhancedDef > -1) ? `/+${enhancedDef + defenseRank} com Poderes` : `/${enhancedDef + defenseRank} com Poderes`;
    }
    //  Total
    textSheet += ` (Total ${totalText})\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function skillsToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    textSheet += `<b>PERÍCIAS (${skillsSpent(character)} pontos):</b>`;
    textSheet += `<p>`;

    let allSkills: Skill[] = sortTraitList(character.skills.concat(character.extraSkills));
    for(let skill of allSkills) textSheet += renderSkillText(skill, character);
    
    // Aqui é /..$/, porque 2 pontos é dois caracteres.
    textSheet = textSheet.replace(/..$/,".");
    textSheet += `</p>\n`;

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function advantagesToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    // Idiomas
    let languageList: string = "";
    for(let language of character.languages) languageList += `${language.text}, `;
    languageList = languageList.replace(/..$/,"");

    // Vantagens
    let advantageList: any[] = character.advantages;
    advantageList = advantageList.concat([
        {id: 4098, name: "Idiomas", rank: languageSpent(character.languages), traitText: languageList, instanceID: -1}, 
        {id: 4099, name: "Equipamento", rank: Math.ceil(equipmentsSpent(character)/5), traitText: "", instanceID: -1}
    ]);
    advantageList = sortTraitList(advantageList);

    textSheet += `<b>VANTAGENS (${advantagesSpent(character)} pontos):</b> `;
    textSheet += `<p>`;
    for(let advantage of advantageList) textSheet += renderAdvantageText(advantage, character);
    if(advantageList.length > 2) textSheet = textSheet.replace(/..$/,".");
    textSheet += `</p>\n`;

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function powersToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    textSheet += `<b>PODERES (${powersSpent(character)} pontos):</b>`;
    textSheet += `<ul>`;
    
    for(let power of character.powers) {
        textSheet += `<li>• ${renderPowerSimpleHTML(power, character, 2)}`;
        textSheet += `</li>`;
    }
    textSheet += `</ul>`;

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param power 
 * @param character 
 * @param tabCount 
 * @returns 
**/
function renderPowerSimpleHTML(power: Power, character: Character, tabCount: number): string {
    let textSheet: string = ``;

    textSheet += `<b>${power.name}</b>`;

    // Se Removível
    if(power.removable > 0) 
        textSheet += (power.removable === 1) ? ` (Removível)` : ` (Facilmente Removível)`;
    
    // Graduação do Poder
    let powerRank: number = getBaseRank(power);

    // Nome do Poder
    let effectName: string = findEffectName(power.effectID);
    //      Evitar efeito e nome serem iguais
    if(power.name !== effectName) {
        textSheet += `: ${effectNameFilter(effectName)}`;
    }

    // Adiciona poder base entre parênteses.
    if(typeOfPower(power.effectID) === PowerArray) {
        let biggest: (Power|undefined) = findBiggest(power as PowerArray);
        if(biggest !== undefined) textSheet += ` (<b>Poder Base: </b> ${biggest.name})`;
    }

    let isPowerStruct: boolean = (typeOfPower(power.effectID) === MultiplePowers) || (typeOfPower(power.effectID) === PowerArray);
    
    if(powerRank !== 0 && !isPowerStruct) {
        if(typeOfPower(power.effectID) === Damage) {
            if((power as Damage).strengthBased) {
                textSheet += ` baseado em Força ${powerRank - (power as Damage).strengthRanks}`;
            }
            else textSheet += ` ${powerRank}`;
        }
        else textSheet += ` ${powerRank}`;
    }

    let powerTraits: string = '';
    if(hasPowerTraits(power)) powerTraits += `${renderPowerTraits(power, 2, character)}`
    if(!(powerTraits.length === 2)) textSheet += ` ${powerTraits}`;

    // Custo 
    textSheet += `• <b>${powerPointSpent(power)} pontos</b>`;

    // Benefícios
    let benefitsText: string = powerBenefits(power);
    if(benefitsText.length > 0) {
        textSheet += `<ul> <li>${benefitsText}</li> </ul>`;
    }

    // Se Dispositivo 5043, Se Múltiplos Efeitos 5046, Variável 5038
    if(typeOfPower(power.effectID) === MultiplePowers || power.effectID === 5038) {
        textSheet += `<ul>`;
        for(let mpPower of (power as (MultiplePowers|Variable)).powers) {
            textSheet += `<li>${renderPowerSimpleHTML(mpPower, character, tabCount + 1)}`;
            textSheet += `</li>`;
        }
        textSheet += `</ul>`;
    }

    // Se tiver Descrição
    if(power.description !== ``) {
        textSheet += `<ul>`;
        textSheet += `<li><b>Descrição</b> ${power.description}</li>`;
        textSheet += `</ul>`;
    }

    // Efeitos Alternativos
    for(let alt of power.alternateEffects) {
        let eaTxt: string = (alt.isDynamicEffect) ? 'EAD' : 'EA';
        textSheet += `<ul>`;
        textSheet += `<li>${eaTxt}: ${renderPowerSimpleHTML(alt, character, tabCount + 1)}`;
        textSheet += `</li>`;
        textSheet += `</ul>`;
    }

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function equipmentsToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    // Equipamentos
    textSheet += `<b>EQUIPAMENTOS (${equipmentsSpent(character)} pontos):</b>`;
    textSheet += `<ul>`;
    
    for(let equipment of character.equipment) {
        textSheet += `<li>${renderEquipmentHTML(equipment, character, 2)}</li>`;
    }
    textSheet += `</ul> \n`;    
    
    return textSheet;
}

/**
 * 
 * @param equipment 
 * @param character 
 * @param tabCount 
 * @returns 
**/
function renderEquipmentHTML(equipment: Equipment, character: Character, tabCount: number): string {
    let textSheet: string = "";
    if(typeOfEquip(equipment) === PowerEquipment) {
        textSheet += `<div>• ${
            renderPowerSimpleHTML((equipment as PowerEquipment).power, character, tabCount + 1)
        }\n`;
        textSheet += `</div>\n`;
    }
    else if(typeOfEquip(equipment) === Vehicle) {
        textSheet += `<b>${(equipment as Vehicle).name}</b> • ${equipmentSpent(equipment)} pontos.`;
        textSheet += `<ul>`;
        textSheet += `<li><b>Tamanho:</b> ${vehicleSize((equipment as Vehicle).sizeID)}.</li>`;
        
        textSheet += `<li><b>Força:</b> ${(equipment as Vehicle).strength + ((equipment as Vehicle).sizeID * 4)}</li>`;

        textSheet += `<li>`;
        textSheet += `<b>Resistência:</b> ${(equipment as Vehicle).toughness 
            + ((equipment as Vehicle).sizeID * 2)}.</li>`;

        textSheet += `<li>`;
        textSheet += `<b>Defesa:</b> ${10 + (equipment as Vehicle).defense 
            + ((equipment as Vehicle).sizeID * -2)}.</li>`;

        if((equipment as Vehicle).features.length > 0) {
            textSheet += `<li>`;
            textSheet += `<b>Características:</b> `;
            for(let feature of (equipment as Vehicle).features) {
                textSheet += `${feature.name}`;
                if(feature.rank !== 1) textSheet += ` ${feature.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>`;
        }
        if((equipment as Vehicle).powers.length > 0) {
            textSheet += `<li>`;
            textSheet += `<b>Poderes:</b> `;
            textSheet += `<ul> `;
            for(let power of (equipment as Vehicle).powers) {
                textSheet += `<li>${renderPowerSimpleHTML(power, character, tabCount + 1)}`;
                textSheet += `</li>`;
            }
            textSheet += `</ul>`;
            textSheet += `</li>`;
        }
        if((equipment as Vehicle).rooms.length > 0) {
            textSheet += `<li><b>Cômodos:</b> `;
            for(let room of (equipment as Vehicle).rooms) {
                textSheet += `${room.name}`;
                if(room.rank !== 1) textSheet += ` ${room.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>`;
        }
        textSheet += `</ul>`;

    }
    else if(typeOfEquip(equipment) === Headquarter) {
        textSheet += `<b>${(equipment as Headquarter).name}</b> • ${equipmentSpent(equipment)} pontos.`;
        textSheet += `<ul>`;

        // Tamanho
        textSheet += `<li><b>Tamanho:</b> ${headquarterSize((equipment as Headquarter).sizeID)}.</li>`;

        // Resistência
        textSheet += `<li>`;
        textSheet += `<b>Resistência:</b> ${(equipment as Headquarter).toughness 
            + ((equipment as Headquarter).sizeID * 2)}.`;
        textSheet += `</li>`;

        // Características
        if((equipment as Headquarter).features.length > 0) {
            textSheet += `<li>`;
            textSheet += `<b>Características:</b> `;
            for(let feature of (equipment as Headquarter).features) {
                textSheet += `${feature.name}`;
                if(feature.rank !== 1) textSheet += ` ${feature.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>`;
        }
        
        // Poderes
        if((equipment as Headquarter).powers.length > 0) {
            textSheet += `<li><b>Poderes:</b> `;
            textSheet += `<ul> `;
            for(let power of (equipment as Headquarter).powers) {
                textSheet += `<li>${
                    renderPowerSimpleHTML(power, character, tabCount + 1)
                }</li>`;
            }
            textSheet += `</ul>`;
            textSheet += `</li>`;
        }

        // Cômodos
        if((equipment as Headquarter).rooms.length > 0) {
            textSheet += `<li><b>Cômodos:</b> `;
            for(let room of (equipment as Headquarter).rooms) {
                textSheet += `${room.name}`;
                if(room.rank !== 1) textSheet += ` ${room.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>`;
        }

        textSheet += `</ul>`;
    }
    else if(typeOfEquip(equipment) === MultipleEquipments) {
        textSheet += `<b>${equipment.name}</b> (Múltiplos Equipamentos) • ${equipmentSpent(equipment)} pontos.`
        if((equipment as MultipleEquipments).equipments.length > 0) {
            textSheet += `<ul>`;
            for(let equip of (equipment as MultipleEquipments).equipments) {
                textSheet += `<li>${renderEquipmentHTML(equip, character, tabCount + 1)}</li>`;
            }
            textSheet += `</ul>`;
        }
    }
    else if(typeOfEquip(equipment) === EquipArray) {
        textSheet += `<b>${equipment.name} (Arranjo de Equipamentos)</b> • ${equipmentSpent(equipment)} pontos.`;
        if((equipment as EquipArray).equipments.length > 0) {
            textSheet += `<ul>`;
            for(let equip of (equipment as EquipArray).equipments) {
                textSheet += `<li>${renderEquipmentHTML(equip, character, tabCount + 1)}</li>`;
            }
            textSheet += `</ul>`;
        }
    }
    else { 
        textSheet += `${equipment.name} • ${equipmentSpent(equipment)} pontos`;
    }
    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function offensiveToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    let closeBonus: number = findCloseCombatBonus(character);
    let closeBonusTxt: string = (closeBonus > -1) ? `+${closeBonus}` : `${closeBonus}`;

    let rangedBonus: number = findRangedCombatBonus(character);
    let rangedBonusTxt: string = (rangedBonus > -1) ? `+${rangedBonus}` : `${rangedBonus}`;

    // Ofensiva
    textSheet += `<b>OFENSIVA</b>`;
    textSheet += `<ul>`;
    textSheet += `  <li>Iniciativa ${findInitiative(character)}</li>`;
    textSheet += `  <li><b>Corpo-a-corpo</b>: Bônus ${closeBonusTxt}</li> `;
    textSheet += `  <ul>`;

    let hitBonus: number = totalPowerHitBonusByID(0, character);
    let hitBonusText: string = (hitBonus > -1) ? `+${hitBonus}` : `${hitBonus}`;

    // - Desarmado
    textSheet += `<li>`;
    textSheet += `Desarmado: Bônus ${hitBonusText}`;
    //      Crítico
    let crit: number = findImprovedCriticalRanks(0, character);
    crit = (crit > 4) ? 4 : crit;
    if(crit === 0) textSheet += `, Crit 20`;
    else textSheet += `, Crit ${20 - crit}`;
        
    textSheet += ` (CD ${15 + getEnhancedAbilityByID(1001, character)} vs Resistência)`;
    textSheet += `</li>`;

    hitBonus = totalPowerHitBonusByID(1, character);
    hitBonusText = (hitBonus > -1) ? `+${hitBonus}` : `${hitBonus}`;

    // - Agarrar
    textSheet += `<li>`;
    textSheet += `Agarrar: Bônus ${hitBonusText}`;
    //      Crítico
    crit = findImprovedCriticalRanks(1, character);
    crit = (crit > 4) ? 4 : crit;
    if(crit === 0) textSheet += `, Crit 20`;
    else textSheet += `, Crit ${20 - crit}`;
        
    textSheet += ` (CD ${10 + getEnhancedAbilityByID(1001, character)} vs Esquiva ou Força/Acrobacias ou Atletismo)`;
    textSheet += `</li>`;

    //      Poderes Perto
    let powerList: Power[] = findPowersByRange(character.powers, 1);
    for(let power of powerList) {
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(power, character, false)}`;
        textSheet += `</li>`;
    }

    //      Equipamento Perto
    let equipList: PowerEquipment[] = [];
    equipList = findEquipmentByRange(character.equipment, 1);
    for(let equipPower of equipList) {
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(equipPower.power, character, true)}`;
        textSheet += `</li>`;
    }
    textSheet += ` </ul>`;

    // À Distância
    textSheet += `<li><b>À Distância</b>: Bônus ${rangedBonusTxt}</li>`;
    textSheet += ` <ul>`;
    // - Arremesso
    hitBonus = totalPowerHitBonusByID(2, character);
    hitBonusText = (hitBonus > -1) ? `+${hitBonus}` : `${hitBonus}`;
    
    textSheet += `<li>`;
    textSheet += `Arremesso: Bônus ${hitBonusText}`;
    //      Crítico
    crit = findImprovedCriticalRanks(2, character);
    crit = (crit > 4) ? 4 : crit;
    if(crit === 0) textSheet += `, Crit 20`;
    else textSheet += `, Crit ${20 - crit}`;
    textSheet += ` (CD ${15 + throwDamageRanks(character)} vs Resistência)`;
    textSheet += `</li>`;

    //      Poderes À Distância
    powerList = findPowersByRange(character.powers, 2);
    for(let power of powerList) {
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(power, character, false)}`;
        textSheet += `</li>`;
    }
    // Equipamento A Distância
    equipList = findEquipmentByRange(character.equipment, 2);
    for(let equipPower of equipList) {
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(equipPower.power, character, true)}`;
        textSheet += `</li>`;
    }
    textSheet += ` </ul>`;

    // Percepção
    powerList = findPowersByRange(character.powers, 3);
    //      Equipamento Percepção
    equipList = findEquipmentByRange(character.equipment, 3);
    if(powerList.length > 0 || equipList.length > 0) {
        textSheet += ` <li><b>Percepção</b></li>`;
        textSheet += ` <ul>`;
        for(let power of powerList) {
            textSheet += `<li>`;
            textSheet += `${renderOffensivePower(power, character, false)}`;
            textSheet += `</li>`;
        }
        for(let equipPower of equipList) {
            textSheet += `<li>`;
            textSheet += `${renderOffensivePower(equipPower.power, character, true)}`;
            textSheet += `</li>`;
        }
        textSheet += ` </ul>`;
    }
    
    textSheet += `</ul>\n`;

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet
}

/**
 * 
 * @param character 
 * @returns 
**/
function otherTraitsToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    // Idiomas
    let languageList: string = "";
    languageList += `<b>Nativo:</b> ${character.languages[0].text}.`
    if(character.languages.length > 1) {
        languageList += ` <b>Adicionais:</b> `;
        for(let language of character.languages.slice(1)) {
            languageList += `${language.text}, `;
        }
        languageList = languageList.replace(/..$/,".");
    }

    // Idiomas
    textSheet += `<b>Idiomas</b>\n`;
    textSheet += `<p>${languageList}</p>\n`;

    //      Espaçamento
    textSheet += `\n<br />\n\n`;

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

    textSheet += `<b>Outras Características</b>`;
    textSheet += `<ul>`
    textSheet += `  <li><b>Carga</b> ${findMass(totalLoad)}.</li>`;
    textSheet += `  <li><b>Tamanho</b> Grad. ${sizeRanks}, até ${findDistance(sizeRanks)}.</li>`;
    textSheet += `<li><b>Velocidade Terrestre</b> ${findDistance(groundSpeed)}/ação de movimento - ${findDistance(groundSpeed + 9)}/hora.</li>`
    if (flightSpeed !== -1) 
        textSheet += `<li><b>Velocidade de Voo</b> ${findDistance(flightSpeed)}/ação de movimento - ${findDistance(flightSpeed + 9)}/hora.</li>`;
    textSheet += `</ul>\n`;

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function personalToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    let personalInfo: PersonalInfo = character.personalInfo;

    let gender: string = character.personalInfo.gender;

    let bgSplit: string[] = personalInfo.story.split('\n');
    textSheet += `<b>Complicações</b>`
    if (character.complications.length > 0) {
        textSheet += `<ul>`;
        for(let complication of character.complications){
            textSheet += `  <li>`
            textSheet += `<b>${complication.title}</b>`;
                if(complication.description.length > 0) 
                    textSheet +=`: ${complication.description}`;
            textSheet += `</li>`;
        }
        textSheet += `</ul>\n`;
    }
    else { textSheet += `<p>Sem Complicações.</p>\n`; }

    // Espaçamento
    textSheet += `<br />`;
        
    // Pessoal
    textSheet += `<b>PESSOAL</b>`;
    textSheet += `<ul>`;
    textSheet += `  <li><b>Nome Heroico:</b> ${character.name}.</li>`;
    if(personalInfo.realName.length > 0) 
        textSheet += `  <li><b>Nome real:</b> ${personalInfo.realName}.</li>`;
    textSheet += `  <li><b>Idade:</b> ${personalInfo.age}.</li>`;
        textSheet += (gender.length > 0) ? `  <li><b>Gênero:</b> ${gender}.</li>` : '';
    textSheet += `  <li><b>Altura:</b> ${personalInfo.height}.</li>`;
    textSheet += `  <li><b>Peso:</b> ${personalInfo.weight} kgs.</li>`;
    if(personalInfo.hair.length > 0) 
        textSheet += `  <li><b>Cor do Cabelo:</b> ${personalInfo.hair}.</li>`;
    if(personalInfo.eyes.length > 0) 
        textSheet += `  <li><b>Cor dos Olhos:</b> ${personalInfo.eyes}.</li>`;
    textSheet += `</ul>\n`;

    if(personalInfo.story.length > 0) {
        textSheet += `<b>História:</b>\n`;
        for(let parag of bgSplit) textSheet += `<p>${parag}</p>\n`;
    }

    //      Espaçamento
    textSheet += `<br />`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function errorsToSimpleHTML(character: Character): string {
    let textSheet: string = '';

    textSheet += `<b>Erros:</b>`
    if (character.errors.length > 0) {
        textSheet += `<ul>`;
        for(let error of character.errors){
            textSheet += `  <li>${error.description}</li>\n`;
        }
        textSheet += `</ul>\n`;
    }
    else { textSheet += `<p>Sem erros.</p>\n`; }

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function pointsToSimpleHTML(character: Character): string {
    let textSheet: string = '';
    
    // Pontuação
    textSheet += `\n<b>PONTOS DE PODER: `;
    textSheet += `Habilidades ${abilitiesSpent(character)} + `;
    textSheet += `Defesas ${defensesSpent(character)} + `;
    textSheet += `Perícias ${skillsSpent(character)} (${skillsRank(character)} graduações) + `;
    textSheet += `Vantagens ${advantagesSpent(character)} + `;
    textSheet += `Poderes ${powersSpent(character)} = `;
    textSheet += `${totalCharacterSpent(character)} pontos`
    textSheet += `</b>\n`;

    textSheet += `<br />`;

    return textSheet;
}