import './style.css';
import React, { ReactElement, useEffect, useState } from "react";
import { Morph, Summon } from "../../../../../../../../Types/CharactersTraits/Power";
import Character from '../../../../../../../../Types/Character';
import { getBaseRank, typeOfPower } from '../../../../../../../../Utils/TraitRendering/PowerRendering';
import Modal from '../../../../../../../../Components/Modals/Modal';
import { ImportCharacterToPower } from './ImportCharacterToPower';
import SummonMorphItem from './Components/SummonMorphItem';
import { containsModifier } from '../../../../../../../../Utils/FindInCharacter/FindPower';
import { useDisplayContext } from '../../../../../../../../Components/Context/CharacterDisplayProvider';
import { getFullPoints, getPowerLevel } from '../../../../../../../../Utils/NPCCalculation';
import * as CharacterBuilder from '../../../../../../../../Utils/Builders-Factories/CharacterBuilder';
import * as CopyFactory from '../../../../../../../../Utils/Builders-Factories/CopyFactory';
import { genericInfo, _NotificationHub, _NotificationStyle } from '../../../../../../../../Utils/TraitRendering/NotificationRendering';
import { nameClamping } from '../../../../../../../../Utils/StringUtils';
import { toast } from 'react-toastify';
import ReactTooltip from 'react-tooltip';

interface Props {
    power: (Summon | Morph);
    onChange: any;
}

import { ipcRenderer } from '../../../../../../../../Utils/WebBridge';

export function SummonMorphManager(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const [show, setShow] = useState<boolean>(false);
    const effectID: number = props.power.effectID;
    const isSummon: boolean = typeOfPower(effectID) === Summon;
    const [characters, setCharacters] = useState<Character[]>(isSummon ? (props.power as Summon).summons : (props.power as Morph).characters);

    useEffect(() => {
        setCharacters(isSummon ? (props.power as Summon).summons : (props.power as Morph).characters);
    }, [props])

    function moveOnList(charID: number, goUp: boolean): void {
        let tempChars: Character[] = characters;
        let index: number = tempChars.findIndex(elem => elem.id === charID);

        let offset: number = (goUp) ? -1 : 1;

        let newIndex = index + offset;
        if (newIndex < 0 || newIndex == tempChars.length) return; // Already at the top or bottom.
        let indexes = [index, newIndex].sort((a, b) => a - b); // Sort the indixes (fixed)
        // Replace from lowest index, two elements, reverting the order
        tempChars.splice(indexes[0], 2, tempChars[indexes[1]], tempChars[indexes[0]]); 
        setCharacters([...tempChars]);
        let tempPower = props.power;
        if(isSummon) (tempPower as Summon).summons = tempChars;
        else (tempPower as Morph).characters = tempChars;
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

    function changeMinionName(charName: string, charID: number): void {
        let tempPower = props.power;
        let charList: Character[] = [];
        if(isSummon) charList = (tempPower as Summon).summons;
        else charList = (tempPower as Morph).characters;

        let index: number = charList.findIndex(elem => elem.id === charID);
        if(index !== -1) { charList[index].name = charName; }

        props.onChange(tempPower);
    }

    function addExtraCharacter(): void {
        let tempPower = props.power;
        let nameList: string[] = characters.map(elem => { return elem.name; });

        let minionName: string = CharacterBuilder.createCharacterName(nameList, isSummon ? 'Invocação' : 'Metamorfose');
        let newMinion = CharacterBuilder.createCharacter(minionName);

        if(isSummon) {    
            newMinion.powerLevel = getPowerLevel(character);
            newMinion.isMinion = true;
            newMinion.totalPoints = (getBaseRank(tempPower) * 15);
            (tempPower as Summon).summons.push(newMinion);
            setCharacters([...(tempPower as Summon).summons]);
        }
        else {
            newMinion.powerLevel = getPowerLevel(character);
            newMinion.totalPoints = getFullPoints(character);
            newMinion.isMinion = true;
            (tempPower as Morph).characters.push(newMinion);
            setCharacters([...(tempPower as Morph).characters]);
        }

        props.onChange(tempPower);
    }

    function deleteCharacter(charID: number): void {
        let tempPower = props.power;
        let popChar: (Character);
        
        if(isSummon) {
            let tempSummon: Summon = tempPower as Summon;
            let index: number = tempSummon.summons.findIndex(elem => elem.id === charID);
            popChar = tempSummon.summons[index];
            tempSummon.summons.splice(index, 1);
    
            if(tempSummon.summons.length === 0) addExtraCharacter();
            else {
                setCharacters([...tempSummon.summons]);
                props.onChange(tempPower);
            }
        }
        else {
            let tempMorph: Morph = tempPower as Morph;
            let index: number = tempMorph.characters.findIndex(elem => elem.id === charID);
            popChar = tempMorph.characters[index];
            tempMorph.characters.splice(index, 1);
    
            if(tempMorph.characters.length === 0) addExtraCharacter();
            else {
                setCharacters([...tempMorph.characters]);
                props.onChange(tempPower);
            }
        }

        // Notificação
        toast.error(<>
            <div className="grid_display">
                <b>Poder "{nameClamping(popChar.name)}" Removido</b>
                <span>Clique aqui para restaurá-lo.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            onClick: () => { if(popChar !== undefined) restoreSummon(popChar); },
            style: _NotificationStyle
        }); //
    }

    function restoreSummon(character: Character): void {
        let tempPower = props.power;

        if(isSummon) {
            let tempSummon: Summon = tempPower as Summon;
            tempSummon.summons.push(CopyFactory.copyCharacter(character));
            setCharacters([...tempSummon.summons]);

            _NotificationHub.restoredItemNotification('Personagem', nameClamping(character.name), nameClamping(props.power.name));
        }
        else {
            let response: boolean = ipcRenderer.sendSync('override-morph');
            if(response) {
                (tempPower as Morph).characters[0] = character;
                _NotificationHub.restoredItemNotification('Personagem', nameClamping(character.name), nameClamping(props.power.name));
                props.onChange(tempPower);
            }
            else {
                // Notificação
                genericInfo('Operação Cancelada');
                return;
            }
        }

        props.onChange(tempPower);
    }

    function addImportedToPower(tempPower: (Summon|Morph)): void {
        let charList: Character[] = [];
        if(isSummon) charList = (tempPower as Summon).summons;
        else charList = (tempPower as Morph).characters;
        setCharacters([...charList]);
        props.onChange(tempPower);
    }

    return <>
    <Modal 
    title   = {`Gerenciamento de ${isSummon ? 'Invocações' : 'Metamorfoses'}`} 
    show    = {show} 
    onClose = {() => setShow(false)} 
    >
        <div className='manager_summon_modal'>
            <header className='align_center'>
                <p className='txt_center'>
                    {isSummon ? 'Invocações' : 'Metamorfoses'} do poder <span className='summon_morph__power_name'>{props.power.name}</span>
                </p>
                <div className='grid_column'>
                    <ImportCharacterToPower 
                    power   = {props.power} 
                    onChange= {addImportedToPower} 
                    />
                    <button 
                    onClick     = {() => addExtraCharacter()}
                    className   = {`bordered_item def_fs ${!isSummon && 'vis_hidden'}`}
                    disabled    = {!(containsModifier(props.power, 502209))}
                    >
                        Adicionar Invocação Extra
                    </button>
                </div>
            </header>
            <section className='summon_morph_manager__list'>
                {characters.map(character => <SummonMorphItem key={character.id}
                character   = {character}
                moveOnList  = {moveOnList}
                blockUp     = {blockUp}
                blockDown   = {blockDown}
                changeName  = {changeMinionName}
                showDeletion= {!(!isSummon && characters.length > 1)}
                deleteCharacter= {deleteCharacter}
                />)}
                {!(containsModifier(props.power, 502209)) && <p className='txt_center'><small>Você precisa do extra Tipo Variável para incluir mais Invocações.</small></p>}
            </section>
        </div>            
    </Modal>
    <div className="power_config__opt exclusive_option" onClick={() => setShow(true)}>
        Gerenciar {isSummon ? <>Invocações</> : <>Metamorfoses</>}
    </div>
    </>;
}