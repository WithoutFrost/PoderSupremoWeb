import { ReactElement, useEffect, useState } from "react";
import Modal from "../../../../../../../../Components/Modals/Modal";
import { Morph, Summon } from "../../../../../../../../Types/CharactersTraits/Power";
import { typeOfPower } from "../../../../../../../../Utils/TraitRendering/PowerRendering";
import * as Electron from '../../../../../../../../Utils/ElectronFunctions';
import Portfolio from "../../../../../../../../Types/Portfolio";
import { importPortFromJSON } from "../../../../../../../../Utils/Import/ImportManagment";
import { ExportImportSelec } from "../../../../../../../../Types/ExportImportSelec";
import { genericInfo, genericSuccess, genericWarning, loadingError } from "../../../../../../../../Utils/TraitRendering/NotificationRendering";
import { containsModifier } from "../../../../../../../../Utils/FindInCharacter/FindPower";
import Character from "../../../../../../../../Types/Character";
import { useDisplayContext } from "../../../../../../../../Components/Context/CharacterDisplayProvider";
import { getPowerLevel } from "../../../../../../../../Utils/NPCCalculation";
import './style.css';
import { removeAdvantageFromCharacter, removeEffectFromPowers } from "../../../../../../../../Utils/CharacterTreatment/RemoveFromCharacter";

interface Props {
    power: (Summon | Morph);
    onChange: any;
}

import { ipcRenderer } from '../../../../../../../../Utils/WebBridge';

export function ImportCharacterToPower(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const isSummon: boolean = typeOfPower(props.power.effectID) === Summon;
    const [show, setShow] = useState<boolean>(false);
    const [portState, setPortState] = useState<number>(-1);
    const [importedChars, setImported] = useState<ExportImportSelec[]>([]);

    useEffect(() => {
        // Caso tenha carregado um arquivo.
        ipcRenderer.removeAllListeners('port-loaded');
        Electron.loadPort(loadPortCharacters);
    }, []);

    const openFile = (): void =>    { ipcRenderer.invoke('open-summon-file'); }
    const cleanFiles = (): void =>  { setImported([]); }

    const addToPower = (): void => {
        let tempPower = props.power;
        let tempExport  = importedChars.find(elem => elem.isSelected);
        if(!tempExport) {
            genericWarning('Por favor, selecione um personagem');
            return;
        }
        let toAddChar: (Character|undefined) = tempExport.character;
        if(isSummon) toAddChar.isMinion = true;
        else toAddChar.isMorph = true;

        // Limpar Invocar, Capangas e Parceiros que ele pode ter.
        if(toAddChar.isMinion) {
            removeEffectFromPowers(5022, toAddChar.powers); // Remover Invocações
            removeAdvantageFromCharacter(4037, toAddChar); // Remover Capangas
            removeAdvantageFromCharacter(4074, toAddChar); // Removere Parceiros
        }
        else {
            removeAdvantageFromCharacter(4037, toAddChar); // Remover Capangas
            removeAdvantageFromCharacter(4074, toAddChar); // Removere Parceiros
        }

        if(typeOfPower(tempPower.effectID) === Summon) {
            // Tipo Variável: só concatenar no fim.
            if(containsModifier(tempPower, 502209)) {
                toAddChar.powerLevel = getPowerLevel(character);
                toAddChar.totalPoints = tempPower.rank * character.pointsPerLevel;
                (tempPower as Summon).summons.push(toAddChar);
                props.onChange(tempPower);
            }
            else {
                let response: boolean = ipcRenderer.sendSync('override-summon');
                if(response) {
                    (tempPower as Summon).summons = [toAddChar];
                    props.onChange(tempPower);
                }
                else {
                    // Notificação
                    genericInfo('Operação Cancelada');
                    return;
                }
            }
        }
        // É Morfar.
        else {
            let response: boolean = ipcRenderer.sendSync('override-morph');
            if(response) {
                (tempPower as Morph).characters[0] = toAddChar;
                props.onChange(tempPower);
            }
            else {
                // Notificação
                genericInfo('Operação Cancelada');
                return;
            }
        }
    }

    function selectCharacter(charID: number): void {
        for(let importedChar of importedChars) {
            if(importedChar.character.id === charID) importedChar.isSelected = true;
            else importedChar.isSelected = false;
        }
    }

    function activateButton(): boolean { return importedChars.length === 0; }

    function loadPortCharacters(loadedPort: string): void {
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

    return <>
    <Modal title="Importar Personagem" show={show} onClose={() => setShow(false)} >
        <section className="imported_summon_modal">
            <header className="grid_span2">
                <p>Carregue um personagem para ser agregado ao seu poder como {isSummon ? <>Invocação</> : <>Metamorfose</>}.</p>
                <p>Capangas e Parceiros serão removidos da ficha importada.</p>
                {portState === 0 && <p className="invalidCell">Houve problemas em carregar sua ficha.</p>}
            </header>
            <div className="imported_characters grid_display">
                {importedChars.map(elem => <>
                    <div>
                        <input 
                        id      = {`${elem.character.id}`}
                        name    = {"selected_char"}
                        value   = {elem.character.id}
                        type    = {'radio'}
                        onChange= {() => selectCharacter(elem.character.id)}
                        />
                        <label htmlFor={`${elem.character.id}`}>
                            {elem.character.name}
                        </label>
                    </div>
                </>)}
            </div>
            <div className="imported_summon_modal__buttons">
                <button 
                className   = {"bordered_item def_fs"}
                disabled    = {activateButton()}
                onClick     = {addToPower}
                >
                    Adicionar Personagem ao Poder
                </button>
                <button className="bordered_item def_fs" onClick={openFile}>
                    Carregar Ficha
                </button>
                <button className="bordered_item def_fs" onClick={cleanFiles}>
                    Limpar Personagens
                </button>
            </div>
        </section>
    </Modal>
    <button className="import_summon_morph__button" onClick={() => setShow(true)}>
        Importar {isSummon ? <>Invocações</> : <>Metamorfoses</>}
    </button>
    </>;
}