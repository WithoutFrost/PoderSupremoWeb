import Character, { PersonalInfo } from "../../../Types/Character";
import { Ability } from "../../../Types/CharactersTraits/Ability";
import Defense from "../../../Types/CharactersTraits/Defense";
import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from "../../../Types/CharactersTraits/Equipment";
import { Damage, MultiplePowers, Power, PowerArray, Variable } from "../../../Types/CharactersTraits/Power";
import { Skill } from "../../../Types/CharactersTraits/Skill";
import { findCloseCombatBonus, findImprovedCriticalRanks, findInitiative, findRangedCombatBonus, throwDamageRanks, totalPowerHitBonusByID } from "../../FindInCharacter/FindBonus";
import { findEnhancements } from "../../FindInCharacter/FindEnhancements";
import { findEquipmentByRange } from "../../FindInCharacter/FindEquipment";
import { findEffectName, findPowersByEffect, findPowersByRange } from "../../FindInCharacter/FindPower";
import { findDefensiveRoll } from "../../FindInCharacter/FindToughness";
import { findImmunity, getEnhancedAbilityByID, getFlightSpeed, getGroundSpeed, getSizeRanks } from "../../FindInCharacter/FindTrait";
import { findDistance, findMass } from "../../FindRanksMeasures";
import { abilitiesSpent, advantagesSpent, defensesSpent, equipmentsSpent, languageSpent, powersSpent, skillsRank, skillsSpent, totalCharacterSpent } from "../../GetPoints";
import { getAbilityByDefenseID, getTotalDefense, getTotalToughness } from "../../GetRanks/Defense";
import { getPowerLevel } from "../../NPCCalculation";
import { effectNameFilter, identText } from "../../StringUtils";
import { equipmentSpent, headquarterSize, typeOfEquip, vehicleSize } from "../../TraitRendering/EquipmentRendering";
import { powerPointSpent } from "../../TraitRendering/PowerPoints";
import { findBiggest, getBaseRank, hasPowerTraits, typeOfPower } from "../../TraitRendering/PowerRendering";
import { powerBenefits, renderAdvantageText, renderSkillText, sortTraitList } from "../../TraitRendering/TraitsRendering";
import { renderOffensivePower, renderPowerTraits } from "../ExportManagment";

export function CharacterToHTML(character: Character): string {
    let textSheet: string = "";

    textSheet += `<div class="CharacterHeader">\n`;
    textSheet += `  <h2>${character.name}`;
    textSheet += (character.personalInfo.realName !== "") ? ` (${character.personalInfo.realName})` : '';
    textSheet += ` - NP ${getPowerLevel(character)}</h2>\n`;
    textSheet += `</div>\n`;
    
    // Espaçamento
    textSheet += `\n<br />\n\n`;

    // Habilidades
    textSheet += `${abilitiesToHTML(character)}`;

    // Defesas
    textSheet += `${defensesToHTML(character)}`;

    // Perícias
    textSheet += `${skillsToHTML(character)}`;

    // Vantagens
    textSheet += `${advantagesToHTML(character)}`;

    // Poderes
    if(character.powers.length > 0) {
        textSheet += `${powersToHTML(character)}`;
    }
    
    // Equipamentos
    if(character.equipment.length > 0) {
        textSheet += `${equipmentsToHTML(character)}`;
    }
    // Ofensiva
    textSheet += `${offensiveToHTML(character)}`;

    // Pontos
    textSheet += `${pointsToHTML(character)}`;

    // Outras Características
    textSheet += `${otherTraitsToHTML(character)}`;

    // Pessoal
    textSheet += `${personalToHTML(character)}`;

    // Erros
    textSheet += `${errorsToHTML(character)}`;

    let beautify_html = require('js-beautify').html;
    textSheet = beautify_html(textSheet);

    textSheet = textSheet.replaceAll(".) •", ") •");

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function abilitiesToHTML(character: Character): string {
    let textSheet: string = '';

    let abilities: Ability[] = character.abilities;

    textSheet += `<!-- HABILIDADES -->\n`;
    textSheet += `<span class='SectionTitle'>HABILIDADES (${abilitiesSpent(character)} pontos)`
    textSheet += `</span>\n`
    textSheet += `<div style='display: grid; grid-template-columns: repeat(4, auto)'>\n`;
    for(let ability of abilities) {
        textSheet += identText(2);
        textSheet += `<div>• ${ability.name} `;
        if(ability.isNull) textSheet += `-`;
        else textSheet += `${ability.rank}`;
        if((getEnhancedAbilityByID(ability.id, character) !== ability.rank))
            textSheet += `/${getEnhancedAbilityByID(ability.id, character)}`;
        textSheet += identText(2);
        textSheet += `</div>\n`;
    }
    textSheet += `</div>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function defensesToHTML(character: Character): string {
    let textSheet: string = '';

    // Defesas
    textSheet += `<!-- DEFESAS -->\n`;
    textSheet += `<span class='SectionTitle'>DEFESAS (${defensesSpent(character)} pontos)</span>\n`;
    textSheet += `<div style='display: grid; grid-template-columns: repeat(2, auto);'>\n`;
    for(let defense of character.defenses) 
        textSheet += `${renderDefenseHTML(defense, character)}`;
    textSheet += `</div>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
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

    // Defense Span: 2 Tough, 1 others
    let divSpan: number = (defense.id === 2003) ? 2 : 1;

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

    textSheet += identText(2);
    textSheet += `<div style='grid-column: span ${divSpan};'>\n`
    textSheet += identText(4);
    textSheet += `<span>• <b>${defense.name}</b> Bônus +${defenseRank}`
    //      Defesa Aumentada
    if(enhancedDef !== 0) {
        textSheet += (enhancedDef > -1) ? `/+${enhancedDef + defenseRank} com Poderes` : `/${enhancedDef + defenseRank} com Poderes`;
    }
    //  Total
    textSheet += ` (Total ${totalText})`;
    textSheet += `</span>\n`;
    textSheet += identText(2);
    textSheet += `</div>\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function skillsToHTML(character: Character): string {
    let textSheet: string = '';

    textSheet += `<!-- PERÍCIAS -->\n`;
    textSheet += `<span class='SectionTitle'>PERÍCIAS (${skillsSpent(character)} pontos)</span>\n`;
    textSheet += `<p>`;

    let allSkills: Skill[] = sortTraitList(character.skills.concat(character.extraSkills));
    for(let skill of allSkills) textSheet += renderSkillText(skill, character);
    
    // Aqui é /..$/, porque 2 pontos é dois caracteres.
    textSheet = textSheet.replace(/..$/,".");
    textSheet += `</p>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function advantagesToHTML(character: Character): string {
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

    textSheet += `<!-- VANTAGENS --> \n`;
    textSheet += `<span class='SectionTitle'>VANTAGENS (${advantagesSpent(character)} pontos)</span> \n`;
    textSheet += `<p>`;
    for(let advantage of advantageList) textSheet += renderAdvantageText(advantage, character);
    if(textSheet.endsWith(', ')) textSheet = textSheet.replace(/..$/,".");
    textSheet += `</p>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function powersToHTML(character: Character): string {
    let textSheet: string = '';

    textSheet += `<!-- PODERES -->\n`;
    textSheet += `<span class='SectionTitle'>PODERES (${powersSpent(character)} pontos)</span>\n`;
    textSheet += `<div style='display: grid'>\n`;
    
    for(let power of character.powers) {
        textSheet += `<div>• ${renderPowerHTML(power, character, 2)}\n`;
        textSheet += `</div>\n`;
    }
    textSheet += `</div>\n`;

    //      Espaçamento
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function renderPowerHTML(power: Power, character: Character, tabCount: number): string {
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
        textSheet += identText(tabCount + 1);
        textSheet += `\n<ul> <li>${benefitsText}</li> </ul>`;
    }

    // Se Dispositivo 5043, Se Múltiplos Efeitos 5046, Variável 5038
    if(typeOfPower(power.effectID) === MultiplePowers || power.effectID === 5038) {
        textSheet += identText(tabCount);
        textSheet += `\n<ul>\n`;
        for(let mpPower of (power as (MultiplePowers|Variable)).powers) {
            textSheet += identText(tabCount + 1);
            textSheet += `<li>${renderPowerHTML(mpPower, character, tabCount + 1)}`;
            textSheet += identText(tabCount + 1);
            textSheet += `</li>\n`;
        }
        textSheet += identText(tabCount);
        textSheet += `</ul>`;
    }

    // Se tiver Descrição
    if(power.description !== ``) {
        textSheet += identText(tabCount);
        textSheet += `\n<ul>\n`;
        textSheet += identText(tabCount + 1);
        textSheet += `<li><b>Descrição</b>: ${power.description}</li>\n`;
        textSheet += identText(tabCount);
        textSheet += `</ul>`;
    }

    // Efeitos Alternativos
    for(let alt of power.alternateEffects) {
        let eaTxt: string = (alt.isDynamicEffect) ? 'EAD' : 'EA';
        textSheet += identText(tabCount);
        textSheet += `\n<ul>\n`;
        textSheet += identText(tabCount + 1);
        textSheet += `<li>${eaTxt}: ${renderPowerHTML(alt, character, tabCount + 1)}\n`;
        textSheet += identText(tabCount + 1);
        textSheet += `</li>\n`;
        textSheet += identText(tabCount);
        textSheet += `</ul>\n`;
    }

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function equipmentsToHTML(character: Character): string {
    let textSheet: string = '';

    // Equipamentos
    textSheet += `<!-- EQUIPAMENTOS -->\n`;
    textSheet += `<span class='SectionTitle'>EQUIPAMENTOS (${equipmentsSpent(character)} pontos)</span>\n`;
    textSheet += `<ul>\n`;
    
    for(let equipment of character.equipment) {
        textSheet += identText(2);
        textSheet += `<li>${renderEquipmentHTML(equipment, character, 2)}`;
        textSheet += identText(2);
        textSheet += `</li>\n`;
    }
    textSheet += `</ul>\n`;

    // Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;
    
    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function renderEquipmentHTML(equipment: Equipment, character: Character, tabCount: number): string {
    let textSheet: string = "";
    if(typeOfEquip(equipment) === PowerEquipment) {
        textSheet += `<div>• ${
            renderPowerHTML((equipment as PowerEquipment).power, character, tabCount + 1)
        }\n`;
        textSheet += `</div>\n`;
    }
    else if(typeOfEquip(equipment) === Vehicle) {
        textSheet += `<div>• <b>${(equipment as Vehicle).name}</b> • ${equipmentSpent(equipment)} pontos\n`;
        textSheet += `<ul>\n`;
        textSheet += identText(tabCount);
        textSheet += `<li><b>Tamanho:</b> ${vehicleSize((equipment as Vehicle).sizeID)}.</li>\n`;
        
        textSheet += identText(tabCount);
        textSheet += `<li><b>Força:</b> ${(equipment as Vehicle).strength + ((equipment as Vehicle).sizeID * 4)}.</li>\n`;

        textSheet += identText(tabCount);
        textSheet += `<li>`;
        textSheet += `<b>Resistência:</b> ${(equipment as Vehicle).toughness 
            + ((equipment as Vehicle).sizeID * 2)}.</li>\n`;

        textSheet += identText(tabCount);
        textSheet += `<li>`;
        textSheet += `<b>Defesa:</b> ${10 + (equipment as Vehicle).defense 
            + ((equipment as Vehicle).sizeID * -2)}</li>\n`;

        if((equipment as Vehicle).features.length > 0) {
            textSheet += identText(tabCount);
            textSheet += `<li>`;
            textSheet += `<b>Características:</b> `;
            for(let feature of (equipment as Vehicle).features) {
                textSheet += `${feature.name}`;
                if(feature.rank !== 1) textSheet += ` ${feature.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>\n`;
        }
        if((equipment as Vehicle).powers.length > 0) {
            textSheet += identText(tabCount);
            textSheet += `<li>`;
            textSheet += `<b>Poderes:</b> `;
            textSheet += identText(tabCount + 1);
            textSheet += `<ul>\n`;
            for(let power of (equipment as Vehicle).powers) {
                textSheet += identText(tabCount + 2);
                textSheet += `<li>${renderPowerHTML(power, character, tabCount + 2)}</li>\n`;
            }
            textSheet += identText(tabCount + 1);
            textSheet += `</ul>\n`;
            textSheet += `</li>\n`;
        }
        if((equipment as Vehicle).rooms.length > 0) {
            textSheet += `<li><b>Cômodos:</b> `;
            for(let room of (equipment as Vehicle).rooms) {
                textSheet += `${room.name}`;
                if(room.rank !== 1) textSheet += ` ${room.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>\n`;
        }
        textSheet += `</ul>\n`;

        textSheet += `</div>\n`;
    }
    else if(typeOfEquip(equipment) === Headquarter) {
        textSheet += `<div>• <b>${(equipment as Headquarter).name}</b> • ${equipmentSpent(equipment)} pontos.\n`;
        textSheet += `<ul>\n`;

        // Tamanho
        textSheet += identText(tabCount);
        textSheet += `<li><b>Tamanho:</b> ${headquarterSize((equipment as Headquarter).sizeID)}.</li>\n`;

        // Resistência
        textSheet += identText(tabCount);
        textSheet += `<li>`;
        textSheet += `<b>Resistência:</b> ${(equipment as Headquarter).toughness 
            + ((equipment as Headquarter).sizeID * 2)}.`;
        textSheet += `</li>\n`;

        // Características
        if((equipment as Headquarter).features.length > 0) {
            textSheet += identText(tabCount);
            textSheet += `<li>`;
            textSheet += `<b>Características:</b> `;
            for(let feature of (equipment as Headquarter).features) {
                textSheet += `${feature.name}`;
                if(feature.rank !== 1) textSheet += ` ${feature.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>\n`;
        }
        
        // Poderes
        if((equipment as Headquarter).powers.length > 0) {
            textSheet += identText(tabCount);
            textSheet += `<li><b>Poderes:</b> `;
            textSheet += identText(tabCount + 1);
            textSheet += `<ul>\n`;
            for(let power of (equipment as Headquarter).powers) {
                textSheet += identText(tabCount + 2);
                textSheet += `<li>${renderPowerHTML(power, character, tabCount + 2)}</li>\n`;
            }
            textSheet += identText(tabCount + 1);
            textSheet += `</ul>\n`;
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>\n`;
        }

        // Cômodos
        if((equipment as Headquarter).rooms.length > 0) {
            textSheet += identText(tabCount);
            textSheet += `<li><b>Cômodos:</b> `;
            for(let room of (equipment as Headquarter).rooms){
                textSheet += `${room.name}`;
                if(room.rank !== 1) textSheet += ` ${room.rank}`
                textSheet += `, `;
            }
            textSheet = textSheet.replace(/..$/,".");
            textSheet += `</li>\n`;
        }

        textSheet += `</ul>\n`;

        textSheet += `</div>\n`;
    }
    else if(typeOfEquip(equipment) === MultipleEquipments) {
        textSheet += `<div><b>${equipment.name} (Múltiplos Equipamentos)</b> • ${equipmentSpent(equipment)} pontos.\n`
        if((equipment as MultipleEquipments).equipments.length > 0) {
            textSheet += identText(tabCount);
            textSheet += `<ul>\n`;
            for(let equip of (equipment as MultipleEquipments).equipments) {
                textSheet += identText(tabCount + 1);
                textSheet += `<li style='list-style-type: none;'>${
                    renderEquipmentHTML(equip, character, tabCount + 1)
                }</li>\n`;
            }
            textSheet += identText(tabCount);
            textSheet += `</ul>\n`;
            textSheet += `</div>\n`;
        }
    }
    else if(typeOfEquip(equipment) === EquipArray) {
        textSheet += `<div><b>${equipment.name} (Arranjo de Equipamentos)</b> • ${equipmentSpent(equipment)} pontos.\n`;
        if((equipment as EquipArray).equipments.length > 0) {
            textSheet += `<ul>\n`;
            for(let equip of (equipment as EquipArray).equipments) {
                textSheet += identText(tabCount);
                textSheet += `<li style='list-style-type: none;'>${
                    renderEquipmentHTML(equip, character, tabCount + 1)
                }</li>\n`;
            }
            textSheet += `</ul>\n`;
            textSheet += `</div>\n`;
        }
    }
    else { 
        textSheet += identText(tabCount);
        textSheet += `<div>${equipment.name} • ${equipmentSpent(equipment)} pontos</div>\n`;
    }
    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function offensiveToHTML(character: Character): string {
    let textSheet: string = '';

    let closeBonus: number = findCloseCombatBonus(character);
    let closeBonusTxt: string = (closeBonus > -1) ? `+${closeBonus}` : `${closeBonus}`;

    let rangedBonus: number = findRangedCombatBonus(character);
    let rangedBonusTxt: string = (rangedBonus > -1) ? `+${rangedBonus}` : `${rangedBonus}`;

    // Ofensiva
    textSheet += `<!-- OFENSIVA -->\n`;
    textSheet += `<span class='SectionTitle'>OFENSIVA</span>\n`;
    textSheet += `<ul>\n`;
    textSheet += `  <li>Iniciativa ${findInitiative(character)}</li>\n`;
    textSheet += `  <li><b>Corpo-a-corpo</b>: Bônus ${closeBonusTxt}</li> \n`;
    textSheet += `  <ul>\n`;

    let hitBonus: number = totalPowerHitBonusByID(0, character);
    let hitBonusText: string = (hitBonus > -1) ? `+${hitBonus}` : `${hitBonus}`;

    // - Desarmado
    textSheet += identText(2);
    textSheet += `<li>`;
    textSheet += `Desarmado: Bônus ${hitBonusText}`;
    //      Crítico
    let crit: number = findImprovedCriticalRanks(0, character);
    crit = (crit > 4) ? 4 : crit;
    if(crit === 0) textSheet += `, Crit 20`;
    else textSheet += `, Crit ${20 - crit}-20`;
        
    textSheet += ` (CD ${15 + getEnhancedAbilityByID(1001, character)} vs Resistência)`;
    textSheet += `</li>\n`;

    hitBonus = totalPowerHitBonusByID(1, character);
    hitBonusText = (hitBonus > -1) ? `+${hitBonus}` : `${hitBonus}`;

    // - Agarrar
    textSheet += identText(2);
    textSheet += `<li>Agarrar: Bônus ${hitBonusText}`;
    //      Crítico
    crit = findImprovedCriticalRanks(1, character);
    crit = (crit > 4) ? 4 : crit;
    if(crit === 0) textSheet += `, Crit 20`;
    else textSheet += `, Crit ${20 - crit}-20`;
        
    textSheet += ` (CD ${10 + getEnhancedAbilityByID(1001, character)} vs Esquiva ou Força/Acrobacias ou Atletismo)`;
    textSheet += `</li>\n`;

    //      Poderes Perto
    let powerList: Power[] = findPowersByRange(character.powers, 1);
    for(let power of powerList) {
        textSheet += identText(2);
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(power, character, false)}`;
        textSheet += `</li>\n`;
    }

    //      Equipamento Perto
    let equipList: PowerEquipment[] = [];
    equipList = findEquipmentByRange(character.equipment, 1);
    for(let equipPower of equipList) {
        textSheet += identText(2);
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(equipPower.power, character, true)}`;
        textSheet += `</li>\n`;
    }
    textSheet += ` </ul>\n`;

    // À Distância
    textSheet += identText(2);
    textSheet += `<li><b>À Distância</b>: Bônus ${rangedBonusTxt}</li>\n`;
    textSheet += ` <ul>\n`;
    // - Arremesso
    hitBonus = totalPowerHitBonusByID(2, character);
    hitBonusText = (hitBonus > -1) ? `+${hitBonus}` : `${hitBonus}`;
    
    textSheet += identText(2);
    textSheet += `<li>`;
    textSheet += `Arremesso: Bônus ${hitBonusText}`;
    //      Crítico
    crit = findImprovedCriticalRanks(2, character);
    crit = (crit > 4) ? 4 : crit;
    if(crit === 0) textSheet += `, Crit 20`;
    else textSheet += `, Crit ${20 - crit}-20`;
    textSheet += ` (CD ${15 + throwDamageRanks(character)} vs Resistência)`;
    textSheet += `</li>\n`;

    //      Poderes À Distância
    powerList = findPowersByRange(character.powers, 2);
    for(let power of powerList) {
        textSheet += identText(2);
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(power, character, false)}`;
        textSheet += `</li>\n`;
    }
    // Equipamento A Distância
    equipList = findEquipmentByRange(character.equipment, 2);
    for(let equipPower of equipList) {
        textSheet += identText(2);
        textSheet += `<li>`;
        textSheet += `${renderOffensivePower(equipPower.power, character, true)}`;
        textSheet += `</li>\n`;
    }
    textSheet += ` </ul>\n`;

    // Percepção
    powerList = findPowersByRange(character.powers, 3);
    //      Equipamento Percepção
    equipList = findEquipmentByRange(character.equipment, 3);
    if(powerList.length > 0 || equipList.length > 0) {
        textSheet += ` <li><b>Percepção</b></li>\n`;
        textSheet += ` <ul>\n`;
        for(let power of powerList) {
            textSheet += identText(2);
            textSheet += `<li>`;
            textSheet += `${renderOffensivePower(power, character, false)}`;
            textSheet += `</li>\n`;
        }
        for(let equipPower of equipList) {
            textSheet += identText(2);
            textSheet += `<li>`;
            textSheet += `${renderOffensivePower(equipPower.power, character, true)}`;
            textSheet += `</li>\n`;
        }
        textSheet += ` </ul>\n`;
    }
    
    textSheet += `</ul>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet
}

/**
 * 
 * @param character 
 * @returns 
**/
function otherTraitsToHTML(character: Character): string {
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
    textSheet += `<span class='SectionTitle'>Idiomas</span>\n`;
    textSheet += `<p>${languageList}</p>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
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

    textSheet += `<span class='SectionTitle'>Outras Características</span>\n`;
    textSheet += `<ul>\n`
    textSheet += `  <li><b>Carga</b>: ${findMass(totalLoad)}.</li>\n`;
    textSheet += `  <li><b>Tamanho</b>: Grad. ${sizeRanks}, até ${findDistance(sizeRanks)}.</li>\n`;
    textSheet += `<li><b>Velocidade Terrestre</b>: ${findDistance(groundSpeed)}/ação de movimento - ${findDistance(groundSpeed + 9)}/hora.</li>\n`
    if (flightSpeed !== -1) 
        textSheet += `<li><b>Velocidade de Voo</b>: ${findDistance(flightSpeed)}/ação de movimento - ${findDistance(flightSpeed + 9)}/hora.</li>\n`;
    textSheet += `</ul>\n`;

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function personalToHTML(character: Character): string {
    let textSheet: string = '';

    let personalInfo: PersonalInfo = character.personalInfo;

    let gender: string = character.personalInfo.gender;

    let bgSplit: string[] = personalInfo.story.split('\n');
    textSheet += `<span class='SectionTitle'>Complicações</span>`
    if (character.complications.length > 0) {
        textSheet += `<ul>`;
        for(let complication of character.complications){
            textSheet += `  <li>`
            textSheet += `<b>${complication.title}</b>`;
                if(complication.description.length > 0) 
                    textSheet +=`: ${complication.description}`;
            textSheet += `</li>\n`;
        }
        textSheet += `</ul>\n`;
    }
    else { textSheet += `<p>Sem Complicações.</p>\n`; }

    // Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;
        
    // Pessoal
    textSheet += `<span class='SectionTitle'>PESSOAL</span>\n`;
    textSheet += `<ul>\n`;
    textSheet += `  <li><b>Nome Heroico</b>: ${character.name}.</li>\n`;
    if(personalInfo.realName.length > 0) 
        textSheet += `  <li><b>Nome real</b>: ${personalInfo.realName}.</li>\n`;
    textSheet += `  <li><b>Idade</b>: ${personalInfo.age}.</li>\n`;
        textSheet += (gender.length > 0) ? `  <li><b>Gênero</b>: ${gender}.</li>\n` : '';
    textSheet += `  <li><b>Altura</b>: ${personalInfo.height}.</li>\n`;
    textSheet += `  <li><b>Peso</b>: ${personalInfo.weight} kgs.</li>\n`;
    if(personalInfo.hair.length > 0) 
        textSheet += `  <li><b>Cor do Cabelo</b>: ${personalInfo.hair}.</li>\n`;
    if(personalInfo.eyes.length > 0) 
        textSheet += `  <li><b>Cor dos Olhos</b>: ${personalInfo.eyes}.</li>\n`;
    textSheet += `</ul>\n`;

    if(personalInfo.story.length > 0) {
        textSheet += `<span class='SectionTitle'>História</span>\n`
        for(let parag of bgSplit) textSheet += `<p>${parag}</p>\n`;
    }

    //      Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}

/**
 * 
 * @param character 
 * @returns 
**/
function errorsToHTML(character: Character): string {
    let textSheet: string = '';

    textSheet += `<span class='SectionTitle'>Erros:</span>`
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
function pointsToHTML(character: Character): string {
    let textSheet: string = '';
    
    // Pontuação
    textSheet += `<div style='text-align: center; font-size: 18px;'>\n`;
    textSheet += `  <span class='SectionTitle'>PONTOS DE PODER: <br />\n`;
    textSheet += `Habilidades ${abilitiesSpent(character)} + `;
    textSheet += `Defesas ${defensesSpent(character)} + `;
    textSheet += `Perícias ${skillsSpent(character)} (${skillsRank(character)} graduações) + `;
    textSheet += `Vantagens ${advantagesSpent(character)} + `;
    textSheet += `Poderes ${powersSpent(character)} = `;
    textSheet += `${totalCharacterSpent(character)} pontos`
    textSheet += `</span>\n`;
    textSheet += `</div>\n`;

    // Espaçamento
    textSheet += `\n<!-- Espaçamento -->`;
    textSheet += `\n<br />\n\n`;

    return textSheet;
}