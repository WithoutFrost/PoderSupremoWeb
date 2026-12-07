import React, { ReactElement, useEffect, useState } from "react";
import Portfolio from "../../../../../Types/Portfolio";
import { portFromList as portFromList, portToHTML, portToJSON } from "../../../../../Utils/PortManagment";
import { PortToSimpleHTML } from "../../../../../Utils/Export/HTML/CharacterToSimpleHTML";
import { exportRender, printPort } from "../../../../../Utils/Export/ExportManagment";
import { ExportImportSelec } from "../../../../../Types/ExportImportSelec";
import ExportImportField from "../ListedImportExportChar/ExportImportField";
import Character from "../../../../../Types/Character";
import './style.css';
import { findExtraCharacters } from "../../../../../Utils/FindInCharacter/FindTrait";
import NPCSheet from "../../../../../Utils/Export/PDF/SimpleNPC/PdMSheet";
import ExtractionOptions from "./Components/ExtractionOptions/ExtractionOptions";
import { PSDefaultSheet } from "../../../../../Utils/Export/PDF/PSSheetDefault/PSDefaultSheet";
import ExportPreviewComponent from "./Components/ExportPreviewComponent";

import { ipcRenderer } from '../../../../../Utils/WebBridge';

interface Props { 
    port: Portfolio;
}

export default function ExtractionWindow(props: Props) {
    const [extractionText, setExtText] = useState<string>("");
    const [exportType, setExpType] = useState<number>(-1);

    const [portToExport, setPort] = useState<Portfolio>(portFromList(props.port.characters));
    const [toExportChars, setToExport] = useState<ExportImportSelec[]>(props.port.characters.map(elem => {return {character: elem, isSelected: true}}));

    /**
     * Caso eu mude minha seleção, monto novo portfólio com 
     * personagens selecionados para extração.
    **/
    useEffect(() => {
        let port: Portfolio = portFromList(
            toExportChars.filter(elem => elem.isSelected).map(elem => elem.character)
        );
        port.portName = props.port.portName;
        setPort({...port});
    }, [toExportChars]);

    useEffect(() => { setExtractionTxt(exportType); }, [portToExport]);
    
    /**
     * Atualiza import em questão. no caso, sua seleção.
     * @param {ExportImportSelec} selection - Import Selecionado.
    **/
    const updateSelection = (selection: ExportImportSelec): void => {
        let tempImports: ExportImportSelec[] = toExportChars;
        let index: number = tempImports.findIndex(elem => elem.character.id === selection.character.id);
        tempImports[index] = selection;
        setToExport([...tempImports]);
    }

    /**
     * Marca todos personagens importados como selecionados.
    */
    const selectAll = (): void => {
        let tempSelected = toExportChars;
        for(let imports of tempSelected) {
            imports.isSelected = true;
        }
        setToExport([...tempSelected]);
    }

    /**
     * Marca todos personagens importados como não selecionados.
    */
    const unselectAll = (): void => {
        let tempSelected = toExportChars;
        for(let imports of tempSelected) {
            imports.isSelected = false;
        }
        setToExport([...tempSelected]);
    }

    /**
     * Atualiza e define o texto de extração
     * @param {number} index - Index de tipo de Extração
    */
    const setExtractionTxt = (index: number): void => {
        switch(index) {
            default: setExtText(''); break;
            // 11- BB Code
            case 11: setExtText(exportRender(portToExport, 11)); break;
            // 12- Nova Era.
            case 12: setExtText(exportRender(portToExport, 12)); break;
            // 2- Discord
            case 2: setExtText(exportRender(portToExport, 2)); break;
            // 31- HTML
            case 31: setExtText(exportRender(portToExport, 31)); break;
            // 32- HTML Simples
            case 32: setExtText(exportRender(portToExport, 32)); break;
            // 4- Texto
            case 4: setExtText(exportRender(portToExport, 4)); break;
            // 5- Wikitext.
            case 5: setExtText(exportRender(portToExport, 5)); break;
            // 6- WhatsApp.
            case 6: setExtText(exportRender(portToExport, 6)); break;
        }
        setExpType(index);
    }

    const savePort = (): void => {
        let port: Portfolio = portFromList(toExportChars.filter(elem => elem.isSelected).map(elem => elem.character));
        ipcRenderer.sendSync('ExportPortAs', portToJSON(port), `${port.portName}.json`);
    }
    
    const exportPort = (): void => {
        let port: Portfolio = portFromList(toExportChars.filter(elem => elem.isSelected).map(elem => elem.character));
        ipcRenderer.sendSync('ExportOutputAs', extractionText, `${port.portName}`);
    }

    const pdfIndexes: number[] = [71, 72];

    return(<>
        <div id="extraction_modal">
            <header id="extraction_text">
                <p>Selecione <strong>Enviar Personagens para Novo Portfólio</strong> caso deseje exportar personagens diferentes para um novo portfólio de personagens.</p> 
                <p>Caso deseje salvar sua ficha em outro formato, selecione uma das opções abaixo e clique no primeiro botão para exportar em Texto ou salvar em PDF (limitado à 30 páginas do arquivo).</p>
            </header>

            <section id='extraction_options__selection_block'>
                <ExtractionOptions setDisplay={setExtractionTxt} />

                {/** Botões de opções salvar arquivo da extração */}
                <div id="store_options__block" className="flex_start">
                    {pdfIndexes.includes(exportType) ?
                    <button onClick={() => printPort(portToExport, exportType)}>
                        Salvar em PDF
                    </button>
                    : <button disabled={exportType === -1} onClick={exportPort}>
                        Exportar Fichas para arquivo de texto.
                    </button>}
                    <button onClick={savePort}>Enviar Personagens para Novo Portfólio</button>
                </div>
            </section>

            {/** Campo de Prévia da Ficha e Personagens */}
            <section className="extractPreview">
                {/** Campo com seleção de Personagens */}
                <section className="export_block">
                    <div className="export_char__list">
                        {toExportChars.map(elem => <>
                            <ExportImportField 
                            key     ={elem.character.id}
                            import  ={elem}
                            updateSelection={updateSelection} 
                            />
                        </>)}
                    </div>
                    {/** Botões de Selecionar e Deselecionar Personagens */}
                    <div className="export_block__actions_block">
                        <button onClick={selectAll}>    Selecionar Todos    </button>
                        <button onClick={unselectAll}>  Deselecionar Todos  </button>
                    </div> 
                </section>

                {/** Campo com prévia da ficha, no formato de extração */}
                {pdfIndexes.includes(exportType) 
                ?   <ExportPreviewComponent characters={portToExport.characters} displayType={exportType} />
                :   <textarea value={extractionText} readOnly={true} />}
            </section>
        </div>
    </>);
}