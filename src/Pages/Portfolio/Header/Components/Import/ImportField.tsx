import { ReactElement, useEffect, useState } from "react";
import Modal from "../../../../../Components/Modals/Modal";
import Character from "../../../../../Types/Character";
import { ExportImportSelec } from "../../../../../Types/ExportImportSelec";
import Portfolio from "../../../../../Types/Portfolio";
import { importPortFromJSON } from "../../../../../Utils/Import/ImportManagment";
import ExportImportField from "../ListedImportExportChar/ExportImportField";
import ImportIconH from '../../../../../Media/Icones/ExportImport/PS_ImportIcon-B.png';
import ImportIconN from '../../../../../Media/Icones/ExportImport/PS_ImportIcon-Y.png';
import ReactTooltip from "react-tooltip";
import * as Electron from '../../../../../Utils/ElectronFunctions';
import './style.css';
import { loadingError } from "../../../../../Utils/TraitRendering/NotificationRendering";

import { ipcRenderer } from '../../../../../Utils/WebBridge';

interface portProps { updatePort: any; }

export default function PortImport(props: portProps): ReactElement {
    const [show, setShow] = useState<boolean>(false);
    const [portState, setPortState] = useState<number>(-1);
    const [importedChars, setImported] = useState<ExportImportSelec[]>([]);
    const [importIcon, setIcon] = useState(ImportIconN);

    const hoverIn   = () => { setIcon(ImportIconH); }
    const hoverOut  = () => { setIcon(ImportIconN); }

    useEffect(() => {
        ipcRenderer.removeAllListeners('port-loaded');
        // Caso tenha carregado um arquivo.
        Electron.loadPort(setImportedFromPort);
        
        ipcRenderer.removeAllListeners('openWindow-import');
        ipcRenderer.on('openWindow-import', (event: any, args: any) => {
            setShow(true);
        });
    }, []);

    const openFile = (): void => { ipcRenderer.invoke('open-importChar-file'); }

    /**
     * Recebo portfólio por String JSON e depois trabalho ele.
     * @param {string} loadedPort 
    **/
    function setImportedFromPort(loadedPort: string, portName: string): void {
        let imported: ExportImportSelec[] = [];
        try {
            let upPort: Portfolio = importPortFromJSON(loadedPort);
            for(let character of upPort.characters) {
                imported.push({character: character, isSelected: false});
            }
            setImported([...imported]);
            setPortState(1);
        }
        catch(e: any) {
            console.log(e);
            loadingError();
            setPortState(0);
        }
    }

    /**
     * Agrega os personagens ao portfólio atual.
    **/
    const appendCharacters = (): void => {
        let charList: Character[] = [];
        for(let imports of importedChars) {
            if(imports.isSelected) charList.push(imports.character);
        }
        unselectAll();
        props.updatePort(charList);
    }

    /**
     * Atualiza import em questão. no caso, sua seleção.
     * @param {ExportImportSelec} selection Import Selecionado.
    **/
    const updateSelection = (selection: ExportImportSelec): void => {
        let tempImports: ExportImportSelec[] = importedChars;
        let index: number = tempImports.findIndex(elem => elem.character.id === selection.character.id);
        tempImports[index] = selection;
        setImported([...tempImports]);
    }

    const selectAll = (): void => {
        let tempSelected = importedChars;
        for(let imports of tempSelected) {
            imports.isSelected = true;
        }
        setImported([...tempSelected]);
    }

    const unselectAll = (): void => {
        let tempSelected = importedChars;
        for(let imports of tempSelected) {
            imports.isSelected = false;
        }
        setImported([...tempSelected]);
    }

    const cleanImport = (): void => { 
        setImported([]); 
    }

    /**
     * 
     * @returns {ReactElement} - Elemento 
    **/
    function renderUploadedPort(): ReactElement {
        switch(portState) {
            default: return <p>Ao carregar um arquivo, será mostrado todos personagens daquele portfólio e você pode escolher quais vai querer carregar para esta ficha.</p>;
            case 0: return <p>Houve um erro ao carregar sua ficha. Recomendamos tentar novamente ou, infelizmente, refazer sua ficha no programa do zero.</p>;
            case 1: return <>
            <section className="grid_display">
                <div className="imported_itens_section__grid">
                    {importedChars.map(
                        elem => <ExportImportField 
                        key     = {elem.character.id} 
                        import  = {{character: elem.character, isSelected: elem.isSelected}} 
                        updateSelection={updateSelection}
                        />
                    )}
                </div>
            </section>
            </>;
        }
    }

    function enableButtons(): boolean {
        if(importedChars.length > 0) return true;
        return false;
    }

    return (<>
        <Modal title={'Importar Personagens'} closeButton={true} show={show} 
        onClose={() => setShow(false)} >
            <div id={"import_modal"}>
                <p>Clique no botão abaixo para carregar uma ficha</p>
                {importedChars.length > 0 && 
                <span id="imported_modal__title">Personagens Carregados</span>}
                <button className="import_button" onClick={openFile}>Carregar Ficha</button>

                <div id={"imported_itens__section"} >
                    <>{renderUploadedPort()}</>
                </div>
                <div id="import__action_grid">
                    <button disabled={!enableButtons()} onClick={selectAll}>
                        Selecionar Todos
                    </button>
                    <button disabled={!enableButtons()} onClick={unselectAll}>
                        Limpar Seleção
                    </button>
                    <button disabled={!enableButtons()} onClick={appendCharacters}>
                        Adicionar à Ficha
                    </button>
                    <button disabled={!enableButtons()} onClick={cleanImport}>
                        Apagar Selecionados
                    </button>
                </div>
                
            </div>
        </Modal>

        <button 
        className   = "char_header__port_button"
        data-tip    = {"Importar fichas"}
        data-class  = {'def_toolTipText'}
        onClick     = {() => setShow(true)} 
        onMouseOver = {hoverIn}
        onMouseOut  = {hoverOut}
        >
            <img src={importIcon} />
        </button>
        <ReactTooltip />
    </>);
}