import React, { ReactElement, useEffect, useState } from "react";
import Modal from "../../../Components/Modals/Modal";
import Character from "../../../Types/Character";
import Portfolio from "../../../Types/Portfolio";
import { nameClamping } from "../../../Utils/StringUtils";
import './style.css';

interface reorderProps {
    port: Portfolio;
    reorderList?: any;
    deleteCharacter?: any;
}

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function OrganizePortfolio(props: reorderProps): ReactElement {
    const [characters, setCharacters] = useState<Character[]>(props.port.characters);
    const [showPage, setShow] = useState<boolean>(false);

    // Exibir Tela de Reorganizar os Personagens.
    
    useEffect(() => {
        setCharacters([...props.port.characters]);
        ipcRenderer.removeAllListeners('reorder-chars');
        ipcRenderer.on('reorder-chars', (event: any, args: any) => {
            setShow(true);
        });
    }, [props]);

    /**
     * Move o personagem para cima ou baixo conforme o prompt.
     * @param {boolean} goUp - Direção.
    **/
    function moveUp(charID: number, goUp: boolean): void {
        let tempChars: Character[] = characters;
        let index: number = tempChars.findIndex(elem => elem.id === charID);

        let offset: number = (goUp) ? -1 : 1;

        let newIndex = index + offset;
        if (newIndex < 0 || newIndex == tempChars.length) return; //Already at the top or bottom.
        let indexes = [index, newIndex].sort((a, b) => a - b); //Sort the indixes (fixed)
        tempChars.splice(indexes[0], 2, tempChars[indexes[1]], tempChars[indexes[0]]); //Replace from lowest index, two elements, reverting the order
        props.reorderList(tempChars);
    }

    /**
     * Encaminha ID de personagem a ser deletado.
     * @param {number} charID - ID do personagem.
    **/
    function deleteCharacter(charID: number): void {
        props.deleteCharacter(charID);
    }

    /**
     * Bloqueio de mover o personagem para cima, caso esteja no início da lista.
     * @param {number} charID - ID do personagem
     * @returns {boolean}
    **/
    function blockUp(charID: number): boolean {
        if(characters[0].id === charID) return true;
        return false;
    }

    /**
     * Bloqueio de mover o personagem para baixo, caso esteja no fim da lista.
     * @param {number} charID - ID do personagem
     * @returns {boolean}
    **/
    function blockDown(charID: number): boolean {
        if(characters[characters.length - 1].id === charID) return true;
        return false;
    }

    return <Modal 
    title   = {`Reordernar Portfolio "${nameClamping(props.port.portName)}"`}
    show    = {showPage}
    onClose = {() => setShow(false)}
    >
    <div id={"reorderPage"}>
        <header>
            <p>Use essa página para reordernar os personagens de seu portfólio.</p>
        </header>
        <div id="reorderPage__character_list">
            {characters.map(character => <React.Fragment key={character.id}>
            <div className="reorderPage__listed_character">
                <span>• {character.name}</span>
                <button 
                disabled= {blockUp(character.id)} 
                onClick = {() => moveUp(character.id, true)}
                >
                    ↑
                </button>
                <button 
                disabled= {blockDown(character.id)} 
                onClick = {() => moveUp(character.id, false)}
                >
                    ↓
                </button>
                {characters.length > 1 && 
                <button onClick={() => deleteCharacter(character.id)}>X</button>}
            </div>
            </React.Fragment>)}
        </div>
    </div>
    </Modal>;
}