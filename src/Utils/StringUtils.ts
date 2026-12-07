import { ReactElement } from "react";
import ReactDOMServer from 'react-dom/server';
import { Power } from "../Types/CharactersTraits/Power";
import { findEffectName } from "./FindInCharacter/FindPower";

/**
 * Adiciona Identação ao texto.
 * @param {number} identCC - Quantidade de Identação.
 * @param {string} text - Texto usado para identar. Normalmente, um espaço em branco.
 * @returns {string} - Retorna um espaço de string identado.
 */
export function identText(identCC: number, text: string = ' '): string {
    return text.repeat(identCC);
}

/**
 * Transforma elemento React em String HTML.
 * @param {ReactElement} _element - Elemento React.
 * @returns {string} - Texto HTML do Elemento React.
 */
export function reactElementToString(_element: ReactElement): string {
    return ReactDOMServer.renderToString(_element);
}

/**
 * Reduz texto, cortando em partes e retorna o mesmo com reticiências.
 * @param {string} name - Texto a ser reduzido.
 * @param {number} qtn - Número máximo de caracteres. Padrão 25.
 * @returns {string} - Texto reduzido.
 */
export function nameClamping(name: string, qtn: number = 25): string {
    if(name.length > qtn) return `${name.substring(0, qtn - 3)}...`;
    return name;
}

/**
 * Ajusta nome do Efeito para não ter espaços e nem travessões.
 * @param {string} name - Nome do Efeito.
 * @returns {string} - Nome do Efeito filtrado sem espaços nos fins e sem travessão.
 */
export function effectNameFilter(name: string): string {
    return (name.replace('- ', '')).replace(' -', '').trim();
}

export function shouldFilter(itemName: string, filter: string): boolean {
    return itemName.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(filter.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
}

export function shouldFilterPowerEffect(power: Power, filter: string): boolean {
    let flagName: boolean = power.name.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(filter.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    let effectName:string = findEffectName(power.effectID);
    let flagEffect: boolean = effectName.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(filter.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));;
    return flagName || flagEffect;
}