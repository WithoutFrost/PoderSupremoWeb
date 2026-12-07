import Character from "../Types/Character";
import Portfolio from "../Types/Portfolio";
import { CharacterToHTML } from "./Export/HTML/CharacterToHTML";
import { formatCharacter } from "./Export/PDF/Utils/FormatData";
import { findMetamorphs, findSummons } from "./FindInCharacter/FindPower";
import { findExtraCharacters, getAllMinionsSidekicks } from "./FindInCharacter/FindTrait";

/**
 * Descubro se a String recebida é um JSON válido.
 * @param {string} str - String a ser testada.
 * @returns {boolean}
**/
export function isJSONString(str: string): boolean {
    try { JSON.parse(str); } 
    catch (e) { return false; }
    return true;
}

/**
 * Transforma o Portfólio em uma String JSON.
 * @param {Portfolio} port - Portfólio
 * @returns {string} - String JSON.
**/
export function portToJSON(port: Portfolio): string { 
    let extraCharacters: Character[] = [];
    
    // 1.11.1: Tipo de Personage para ser adicionado no ExportData
    let charType: number = -1;

    for(let character of port.characters) {
        extraCharacters = findExtraCharacters(character);

        let minions: number[] = getAllMinionsSidekicks(character, true).map(elem => elem.id);
        let sideKicks: number[] = getAllMinionsSidekicks(character, false).map(elem => elem.id);
        let summons: number[] = findSummons(character).map(elem => elem.id);
        let metamorphs: number[] = findMetamorphs(character).map(elem => elem.id);

        // 1.11.0: Export Data
        character.exportData = formatCharacter(character);
        
        for(let extraChar of extraCharacters) {

            // 1.11.2: Tipo de Personage para ser adicionado no ExportData
            if(minions.includes(extraChar.id)) charType = 1;
            else if(sideKicks.includes(extraChar.id)) charType = 2;
            else if(summons.includes(extraChar.id)) charType = 3;
            else if(metamorphs.includes(extraChar.id)) charType = 4;
            else charType = 0;

            extraChar.exportData = formatCharacter(extraChar, charType, character.name);
        }
    }

    return JSON.stringify(port);
}

/**
 * Cria uma string de 
 * @param {Portfolio} port - Portfólio
 * @returns {string} - String do Portfólio em HTML
**/
export function portToHTML(port: Portfolio): string {
    let code: string = "";
    for(let character of port.characters) {
        code += CharacterToHTML(character) + "\n";
        let extraChars: Character[] = findExtraCharacters(character);
        code += `\n<hr/>\n`;
        if(extraChars.length > 0) code += `\n <br/> <h1>PERSONAGENS EXTRAS</h1> <br />\n`;
        for(let extraChar of extraChars) {
            code += `\n${CharacterToHTML(extraChar)}\n`;
        }
    }
    return code;
}

/**
 * Crio um Portfólio a partir de uma lista de Personagens.
 * @param {Character[]} characters - Lista de Personagens
 * @returns {Portfolio} - Novo Portfólio
**/
export function portFromList(characters: Character[]): Portfolio {
    let port: Portfolio = new Portfolio();
    port.characters = characters;
    return port;
}