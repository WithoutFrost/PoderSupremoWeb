import Character from "../../Types/Character";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedTrait, Power, PowerOptions } from "../../Types/CharactersTraits/Power";
import Trait from "../../Types/CharactersTraits/Trait";
import Portfolio from "../../Types/Portfolio";
import { portToHTML } from "../PortManagment";
import { findImprovedCriticalRanks, totalEquipHitBonus, totalPowerHitBonusByID } from "../FindInCharacter/FindBonus";
import { containsModifier, findEffectName, findParentName, getModifier } from "../FindInCharacter/FindPower";
import { findTraitByID } from "../FindInCharacter/FindTrait";
import { areaDescription, getAfflictionConditions, getBaseRank, typeOfPower } from "../TraitRendering/PowerRendering";
import { renderAdvantageText } from "../TraitRendering/TraitsRendering";
import { PortToSimpleHTML as portToSimpleHTML } from "./HTML/CharacterToSimpleHTML";
import { genericError, genericSuccess } from "../TraitRendering/NotificationRendering";
// @ts-ignore
import html2pdf from 'html2pdf.js';

import { ipcRenderer } from '../WebBridge';

ipcRenderer.on('sucess-pdf-download', (event: any, args: any) => {
    genericSuccess(`PDF salvo com sucesso`);
});

ipcRenderer.on('error-pdf-download', (event: any, args: any) => {
    genericError(`Erro em salvar o PDF. ${args}`);
});

/**
* Renderizo o texto para exportação do Personagem.
* @param {Portfolio} port - Portfólio.
* @param {number} type - Tipo de Exportçaão.
* @returns {string} - Ficha em formato especial.
*/
export function exportRender(port: Portfolio, type: number): string {
    let textSheet: string = '';
    
    textSheet = portToSimpleHTML(port);
    
    let reworkedSheet: string;
    
    /**
    * BB Code 11
    * Nova Era 12
    * Discord 2
    * HTML 31
    * HTML Simples 32
    * Texto 4
    * Wikitext 5
    * WhatsApp 6
    * PDF 
    *  Formato 1: 71
    *  Formato 2: 72
    **/
    
    switch(type) {
        default: reworkedSheet =  textSheet; break;
        case 11: reworkedSheet =  portHTMLToBB(textSheet); break;
        case 12: reworkedSheet =  portToNovaEra(portHTMLToBB(textSheet)); break;
        case 2: reworkedSheet =  portHTMLToDiscord(textSheet); break;
        // HTML
        case 31: reworkedSheet =  portToHTML(port); break;
        case 4: reworkedSheet =  portHTMLToText(textSheet); break;
        case 5: reworkedSheet =  portHTMLToWikiText(textSheet); break;
        case 6: reworkedSheet =  portToWhatsApp(portHTMLToDiscord(textSheet)); break;
    }
    
    reworkedSheet = reworkedSheet.replaceAll('.)•', `) •`);
    
    return reworkedSheet;
}

function portHTMLToBB(htmlSheet: string): string {
    htmlSheet = htmlSheet.replaceAll('<br />', '\n');
    htmlSheet = htmlSheet.replaceAll('<p>', '');
    htmlSheet = htmlSheet.replaceAll('</p>', '');
    htmlSheet = htmlSheet.replaceAll('<div>', '');
    htmlSheet = htmlSheet.replaceAll('</div>', '');
    htmlSheet = htmlSheet.replaceAll('<', '[');
    htmlSheet = htmlSheet.replaceAll('>', ']');
    htmlSheet = htmlSheet.replaceAll('[hr/]', '[hr]');
    // Removo excesso de linhas em branco mas deixou uma.
    htmlSheet = htmlSheet.replaceAll(/^\s*$(?:\r\n?|\n)/gm, "\n")
    return htmlSheet;
}

function portToNovaEra(htmlSheet: string): string {
    htmlSheet = htmlSheet.replaceAll('[ul]', '[list]');
    htmlSheet = htmlSheet.replaceAll('[li]', '[*]');
    htmlSheet = htmlSheet.replaceAll('[/li]', '');
    htmlSheet = htmlSheet.replaceAll('[/ul]', '[/list]');
    htmlSheet = htmlSheet.replaceAll('[h2]', '[h3]');
    htmlSheet = htmlSheet.replaceAll('[/h2]', '[/h3]');
    htmlSheet = htmlSheet.replaceAll('[h1]', '[h2]');
    htmlSheet = htmlSheet.replaceAll('[/h1]', '[/h2]');
    // Remove Tags HTML
    htmlSheet = htmlSheet.replace(/<\/?[^>]+(>|$)/mg, "");
    // Removo excesso de linhas em branco mas deixou uma.
    // htmlSheet = htmlSheet.replaceAll(/^\s*$(?:\r\n?|\n)/gm, "\n");
    htmlSheet = htmlSheet.replaceAll('\n\n[', '\n[');
    
    // Removo todas as linhas em branco
    htmlSheet = htmlSheet.replaceAll(/^\s*$(?:\r\n?|\n)/gm, "");
    // Quebrar linhas nos títulos.
    htmlSheet = htmlSheet.replaceAll('[b]HABILIDADES', '\n[b]HABILIDADES');
    htmlSheet = htmlSheet.replaceAll('[b]DEFESAS', '\n[b]DEFESAS');
    htmlSheet = htmlSheet.replaceAll('[b]PERÍCIAS', '\n[b]PERÍCIAS');
    htmlSheet = htmlSheet.replaceAll('[b]VANTAGENS', '\n[b]VANTAGENS');
    htmlSheet = htmlSheet.replaceAll('[b]PODERES', '\n[b]PODERES');
    htmlSheet = htmlSheet.replaceAll('[b]EQUIPAMENTOS', '\n[b]EQUIPAMENTOS');
    htmlSheet = htmlSheet.replaceAll('[b]OFENSIVA', '\n[b]OFENSIVA');
    htmlSheet = htmlSheet.replaceAll('[b]Idiomas', '\n[b]Idiomas');
    htmlSheet = htmlSheet.replaceAll('[b]Outras Características', '\n[b]Outras Características');
    htmlSheet = htmlSheet.replaceAll('[b]Complicações', '\n[b]Complicações');
    htmlSheet = htmlSheet.replaceAll('[b]PESSOAL', '\n[b]PESSOAL');
    htmlSheet = htmlSheet.replaceAll('[b]PONTOS DE PODER', '\n[b]PONTOS DE PODER');
    htmlSheet = htmlSheet.replaceAll('[b]Erros', '\n[b]Erros');
    htmlSheet = htmlSheet.replaceAll('[hr]', '\n[hr]\n');
    
    return htmlSheet;
}

function portHTMLToDiscord(htmlSheet: string): string {
    htmlSheet = htmlSheet.replaceAll('<br />', '\n');
    htmlSheet = htmlSheet.replaceAll('<b>', '***');
    htmlSheet = htmlSheet.replaceAll('</b>', '***');
    // Remove Tags HTML
    htmlSheet = htmlSheet.replaceAll(/<\/?[^>]+(>|$)/mg, "");
    // Removo excesso de linhas em branco mas deixou uma.
    htmlSheet = htmlSheet.replaceAll(/^\s*$(?:\r\n?|\n)/gm, "\n");
    
    return htmlSheet;
}

function portToWhatsApp(htmlSheet: string): string {
    htmlSheet = htmlSheet.replaceAll('***', '*');
    return htmlSheet;
}

function portHTMLToText(htmlSheet: string): string {
    htmlSheet = htmlSheet.replaceAll('<br />', '\n');
    htmlSheet = htmlSheet.replaceAll('<hr />', '\n▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n');
    // Remove Tags HTML
    htmlSheet = htmlSheet.replace(/<\/?[^>]+(>|$)/mg, "");
    // Removo excesso de linhas em branco mas deixou uma.
    htmlSheet = htmlSheet.replaceAll(/^\s*$(?:\r\n?|\n)/gm, "\n");
    return htmlSheet;
}

function portHTMLToWikiText(htmlSheet: string): string {
    htmlSheet = htmlSheet.replaceAll('<br />', '\n');
    htmlSheet = htmlSheet.replaceAll('<b>', "'''");
    htmlSheet = htmlSheet.replaceAll('</b>', "'''");
    htmlSheet = htmlSheet.replaceAll(`<li>`, '*');
    // Remove Tags HTML
    htmlSheet = htmlSheet.replace(/<\/?[^>]+(>|$)/mg, "");
    // Removo excesso de linhas em branco mas deixou uma.
    htmlSheet = htmlSheet.replaceAll(/^\s*$(?:\r\n?|\n)/gm, "\n");
    return htmlSheet;
}

/**
* Renderiza as características do Poder, diga-se extras, falhas, entre outros.
* @param {Power} power - Poder em questão.
* @param {number} type - Informa o tipo de extração a ser renderizado. Ex: Índice 2
* informará que são tags HTML.
* @param {Character} character - Personagem, para conseguir informações adicionais.
* @returns {string} - Todas características do Poder renderizada.
**/
export function renderPowerTraits(power: Power, type: number, character: Character): string {
    // Opening e Closing Tags
    let tags: string[] = [];
    switch(type) {
        default: break;
        // BB
        case 0: tags = ['[b]', '[/b]']; break;
        // Discord
        case 1: tags = ['***', '***']; break;
        // HTML/JSX
        case 2: tags = ['<b>', '</b>']; break;
        // Text
        case 3: tags = ['', '']; break;
        // Wikitext
        case 4: tags = [`'''`, `'''`]; break;
    }
    
    let textSheet: string = '';
    let powerRank: number = getBaseRank(power);
    
    let isDynamic: boolean = power.isDynamicEffect;
    let isAffliction: boolean = typeOfPower(power.effectID) === Affliction;
    let hasAffectedTrait: boolean = (power.affectedTrait !== "" && power.affectedTrait !== "Nenhum") ? true : false;
    let isPowerOptions: boolean = typeOfPower(power.effectID) === PowerOptions;
    
    let isEnhancedTrait: boolean = typeOfPower(power.effectID) === EnhancedTrait;
    let hasEnhancements: boolean = false;
    if(isEnhancedTrait) hasEnhancements = ((power as EnhancedTrait).enhancedTraits.length > 0);
    let hasEnhAdv: boolean = power.enhancedAdvantages.length > 0;
    
    let hasDescriptors: boolean = (power.descriptors.length > 0);
    let hasFlats: boolean = (power.flats.length > 0);
    let hasExtras: boolean = (power.extras.length > 0);
    let hasFlaws: boolean = (power.flaws.length > 0);
    
    // É dinâmico
    if(isDynamic) {
        textSheet += `Dinâmico.`;
        
        // Espaçamento
        textSheet += ` `;
    }
    
    // Afeta alguma característica
    if(hasAffectedTrait) {
        textSheet += `${power.affectedTrait}.`;
        
        // Espaçamento
        textSheet += ` `;
    }
    
    
    // Aflição
    if(isAffliction) {        
        textSheet += getAfflictionConditions(power as Affliction);
        // Espaçamento
        textSheet += ` `;
    }
    
    // Característica Aumentada
    if(isEnhancedTrait && hasEnhancements) {
        let foundTrait: (Trait|undefined);
        let traitRankTxt: string = ``;
        
        let hasTraits: boolean = ((power as EnhancedTrait).enhancedTraits.length > 0);
        
        // Procuro as Características Aumentadas
        if(hasTraits) {
            textSheet += `${tags[0]}Modificações:${tags[1]} `;
            for(let trait of (power as EnhancedTrait).enhancedTraits) {
                // Se foi escolhido, eu mostro.
                if(trait.affectedTraitID !== -1) {
                    // Procuro a Característica
                    foundTrait = findTraitByID(trait.affectedTraitID, character);
                    // Não achei, continuo.
                    if(foundTrait === undefined) continue;
                    // Achei, ponho nome e o trait.
                    traitRankTxt = (trait.rank > -1) ? `+${trait.rank}` : `${trait.rank}`;
                    textSheet += `${foundTrait.name} ${traitRankTxt}, `;
                }
            }
            // Troco o ', ' final por '.'
            textSheet = textSheet.replace(/..$/,".");
            
            // Espaçamento
            textSheet += ` `;
        }
    }
    
    // Opções de Poder
    if(isPowerOptions) {
        for(let opt of (power as PowerOptions).powerOptions) {
            textSheet += `${opt.name}`;
            if(opt.rank !== 1) textSheet += ` ${opt.rank}`;
            if(opt.hasTrait) textSheet += ` [${opt.traitText}]`;
            textSheet += `, `;
        }
        textSheet = textSheet.replace(/..$/,". ");
        
        // Espaçamento
        textSheet += ` `;
    }
    
    // Adicionar Fixos
    if(hasFlats) {
        textSheet += `${tags[0]}Fixos:${tags[1]} `;
        for(let flat of power.flats) {
            textSheet += `${flat.name} `;
            textSheet += (flat.extra) ? `+${flat.rank}` : `-${flat.rank}`;
            if(flat.traitText !== "") textSheet += ` [${flat.traitText}]`
            textSheet += `, `;
        }
        textSheet = textSheet.replace(/..$/,".");
        
        // Espaçamento
        textSheet += ` `;
    }
    
    // Adicionar Extras
    if(hasExtras) {
        
        textSheet += `${tags[0]}Extras:${tags[1]} `;
        for(let extra of power.extras) {
            textSheet += `${extra.name} +${extra.rank}`;
            if(extra.traitText !== "") textSheet += ` [${extra.traitText}]`;
            if(extra.parcial !== 0) {
                textSheet += ` [${tags[0]}Parcial:${tags[1]} ${powerRank - extra.parcial}]`;
            }
            // Dano
            if(typeOfPower(power.effectID) === Damage && (power as Damage).strengthBased) {
                let strength: number = (power as Damage).strengthRanks;
                if(strength > 0) textSheet += ` [Grads. de Força +${strength}]`;
            }
            textSheet += `, `;
        }
        textSheet = textSheet.replace(/..$/,".");
        
        // Espaçamento
        textSheet += ` `;
    }
    
    // Adicionar Falhas
    if(hasFlaws) {
        // Se eu tinha Flats ou Extras, ponho espacinho
        if(hasFlats || hasExtras) textSheet += ` `;
        
        textSheet += `${tags[0]}Falhas:${tags[1]} `;
        for(let flaw of power.flaws) {
            textSheet += `${flaw.name} -${flaw.rank}`;
            if(flaw.traitText !== "") textSheet += ` [${flaw.traitText}]`;
            if(flaw.parcial !== 0) {
                let partialText: string = (flaw.parcial > -1) ? `+${flaw.parcial}` : `${flaw.parcial}`;
                textSheet += ` [${tags[0]}Parcial:${tags[1]} ${partialText}]`;
            }
            // Dano
            if(typeOfPower(power.effectID) === Damage && (power as Damage).strengthBased) {
                let strength: number = (power as Damage).strengthRanks;
                if(strength > 0) textSheet += ` [Grads. de Força +${strength}]`;
            }
            textSheet += `, `;
        }
        
        textSheet = textSheet.replace(/..$/,".");
        
        // Espaçamento
        textSheet += ` `;
    }
    
    // Vantagens Aumentadas.
    if(hasEnhAdv) {
        textSheet += `${tags[0]}Vantagens Aumentadas:${tags[1]} `;
        for(let advantage of power.enhancedAdvantages) {
            textSheet += renderAdvantageText(advantage, character);
        }
        // Troco o ', ' final por '.'
        textSheet = textSheet.replace(/..$/,".");
        
        // Espaçamento
        textSheet += ` `;
    }
    
    // Adiciona Descritores.
    if(hasDescriptors) {
        
        textSheet += `${tags[0]}Descritores:${tags[1]} `;
        for(let descriptor of power.descriptors) 
            textSheet += `${descriptor.text}, `;
        textSheet = textSheet.replace(/..$/,".");
        
        // Espaçamento
        textSheet += ` `;
    }
    
    return `(${textSheet.trim()})`;
}

/**
* Renderiza as informações ofensivas do Poder em questão.
* @param {Power} power - Poder a ser renderizado.
* @param {Character} character - Personagem, para informações adicionais.
* @param {boolean} isEquip - Se é Equipamento, para determinar qual bônus de 
* acerto é buscado.
* @returns {string} - Renderziação em texto do ataque/poder.
**/
export function renderOffensivePower(power: Power, character: Character, isEquip: boolean): string {
    let textSheet: string = ``;
    let _parents: string = findParentName(power.id, character.powers);
    if(_parents.length > 0) textSheet += `<b>${_parents}</b> - `
    
    textSheet += `<b>${power.name}</b>`;
    
    // Nome do Poder
    let effectName: string = findEffectName(power.effectID);
    
    //      Evitar efeito e nome serem iguais
    if(power.name !== effectName) {
        textSheet += `: ${effectName}, `;
    }
    else textSheet += `: `;
    
    let powerRank: number = getBaseRank(power);
    
    let hitBonus: number = (!isEquip) ? totalPowerHitBonusByID(power.id, character) 
    : totalEquipHitBonus(power, character);
    let hitBonusText: string = `${hitBonus}`;
    
    let areaModifier: (Modifier|undefined) = getModifier(power, 10010);
    let hasFullArea: boolean = false;
    if(areaModifier) {
        hasFullArea = (areaModifier.parcial === 0);
    }
    // Se alcance menor que Percepção
    if(power.rangeID < 3) {
        if(!hasFullArea) { 
            textSheet += `Bônus ${hitBonusText}`;
            // Crítico
            let crit: number = findImprovedCriticalRanks(power.id, character);
            crit = (crit > 4) ? 4 : crit;
            if(crit === 0) textSheet += `, Crit 20`;
            else textSheet += `, Crit ${20 - crit}-20`;
        }   
    }
    else textSheet += ` em Alcance Percepção`;
    
    
    // Se Aflição
    if(typeOfPower(power.effectID) === Affliction) {
        textSheet += ` (CD ${10 + powerRank} vs `;        
        textSheet += getAfflictionConditions(power as Affliction);
    }
    else if(typeOfPower(power.effectID) === Damage) {
        let dmgRanks: number = powerRank;
        textSheet += ` (CD ${15 + dmgRanks} vs `;
        // Se tem salvamento alternativo
        if(containsModifier(power, 10030)) {
            let altSave: Modifier = getModifier(power, 10030)!;
            textSheet += `${altSave.traitText}`;
        }
        else textSheet += `Resistência.`;
    }
    else textSheet += ` (CD ${10 + powerRank} vs ${power.resistedBy}.`;
    
    if(containsModifier(power, 10010)) {
        let areaMod: Modifier = getModifier(power, 10010)!;
        let areaParcial: number = areaMod.parcial;
        let areaDesc: string = areaDescription(areaMod.traitText, areaMod.rank);
        textSheet += ` CD ${10 + (powerRank - areaParcial)} vs Esquiva para metade do efeito em Área ${areaMod.traitText} ${areaDesc}`;
        // Seletivo: 10033.
        if(containsModifier(power, 10033)) textSheet += ` Seletivo.`;
    }
    
    // Descritores
    if(power.descriptors.length > 0){
        textSheet += ` <b>Descritores: </b>`
        for(let descriptor of power.descriptors) {
            textSheet += `${descriptor.text}, `
        }
        textSheet = textSheet.replace(/..$/,"");
    }
    
    textSheet += `)`;
    return textSheet;
}

export function printPort(port: Portfolio, format: number) {
    
    const options = {
        margin: [0, 0, 0, 0], // Remove margens
        filename: `${port.portName}.pdf`,
        html2canvas: { scale: 2 },
        pageBreak: { mode: 'css' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    // Classe conforme o formato
    let sheetClass: string =  '';
    switch(format) {
        default:
        case 71: sheetClass = 'character-sheet'; break;
        case 72: sheetClass = 'npcs_character-sheet'; break;
    }

    const sheetExport = document.createElement('div');
    sheetExport.id = 'sheet-export';

    let clonedNode;
    let sheets = Array.from(document.querySelectorAll(`#sheets_preview .${sheetClass}`));
    
    for (let index = 0; index < sheets.length; index++) {
        clonedNode = sheets[index].cloneNode(true);
        
        // Reestrutura os divs para o modelo sem posicionamento absoluto e escala
        (clonedNode as HTMLElement).style.position = 'static'; // Posicionamento normal
        (clonedNode as HTMLElement).style.transform = 'none';
        (clonedNode as HTMLElement).style.transformOrigin = 'none';
        
        // Garantir que page-break-inside: avoid funcione
        (clonedNode as HTMLElement).style.pageBreakInside = 'avoid';
        
        sheetExport.appendChild(clonedNode);
        
        // Não adicionar divisor ou espaçamento entre as fichas
    }
    
    const html2pdfFn = (html2pdf as any)?.default || html2pdf;
    Promise.resolve(html2pdfFn().set(options).from(sheetExport).save())
        .then(() => {
            genericSuccess(`PDF salvo com sucesso`);
        })
        .catch((err: any) => {
            genericError(`Erro em salvar o PDF. ${err || ''}`);
        })
        .finally(() => {
            sheetExport.remove();
        });
}
