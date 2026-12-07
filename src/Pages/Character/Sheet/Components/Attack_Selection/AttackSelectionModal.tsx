import { ReactElement, useEffect, useState } from "react";
import ChosenAttacks from "../../../../../Types/CharactersTraits/ChosenAttacks";
import { IDSeed } from "../../../../../Utils/IDGenerator";
import Modal from "../../../../../Components/Modals/Modal";
import AttackSelectionComp from "./Components/AttackSelectionComponent";
// Configuração
import ConfigNormal from '../../../../../Media/Icones/Attack_Selection/Gear-Black.png';
import ConfigHover from  '../../../../../Media/Icones/Attack_Selection/Gear-Golden.png';
import { nameClamping } from "../../../../../Utils/StringUtils";
import './style.css';

interface Props {
    traitChosen: ChosenAttacks;
    attackList: any[];
    onChange: any;
}

export default function CombatAttacksModal(props: Props): ReactElement {
    const [show, setShow] = useState<boolean>(false);
    const [descriptor, setDescriptor] = useState<string>(props.traitChosen.descriptor);
    const [list, setList] = useState<number[]>(props.traitChosen.list);
    const [img, setImg] = useState<any>(ConfigHover);

    useEffect(() => {
        setList([...props.traitChosen.list]);
    }, [props]);
    
    /**
     * Abre opção de ataque a ser selecionado
    **/
    const addOption = () => {
        let tempChoices: ChosenAttacks = props.traitChosen;
        let tempList: number[] = list;
        tempList.push(-1);
        tempChoices.list = tempList;
        setList([...tempChoices.list]);
        props.onChange(tempChoices);
    }

    /**
     * Armazena ID de ataque.
     * @param {mumber} index - Index da lista.
     * @param {number} attackID - ID do Ataque.
    **/
    const storeOption = (index: number, attackID: number) => {
        let tempChoices: ChosenAttacks = props.traitChosen;
        let tempList: number[] = list;
        tempList[index] = attackID;
        tempChoices.list = tempList;
        setList([...tempChoices.list]);
        props.onChange(tempChoices);
    }

    /**
     * Remove Seleção.
     * @param {number} attackID - ID do Ataque. Estou filtrando antes do jogador poder adicionar repetidos, então sempre haverá só um.
    **/
    const deleteOption = (attackID: number): void => {
        let tempChoices: ChosenAttacks = props.traitChosen;
        let tempList: number[] = list;
        let index: number = tempList.findIndex(elem => elem === attackID);
        tempList.splice(index, 1);
        tempChoices.list = tempList;
        setList([...tempChoices.list]);
        props.onChange(tempChoices);
    }

    /**
     * Altera o descritor e manda para armazenar.
     * @param e - e de Evento. Input de Texto.
    **/
    const changeDescriptor = (e: any) => {
        let tempChoices: ChosenAttacks = props.traitChosen;
        let _descriptor: string = e.target.value;
        setDescriptor(_descriptor);
        tempChoices.descriptor = _descriptor;
        props.onChange(tempChoices);
    }

    function getAttackName(id: number): string {
        let attack: any = props.attackList.find(elem => elem.id === id);
        if(attack === undefined) return '';
        return attack.name;
    }


    return <>
        <Modal 
        title   = {"Escolha Ataques"}
        show    = {show} 
        onConfirm={() => {}} 
        onClose = {() => setShow(false)} 
        >
            <div className="attack_selection__modal">
                <header>
                    <div 
                    data-class  ={'def_toolTipText'} 
                    data-tip    ={`Escolha ataques que tenham mesmo descritor, 
                    como golpes marciais, armas de fogo, etc.`}>
                        DESCRITOR:
                    </div>
                    <input 
                    type    = 'text' 
                    value   = {descriptor}
                    data-class  ={'def_toolTipText'} 
                    placeholder={"Defina os tipos de ataques que funciona seu bônus (ex: golpes marciais)..."}
                    data-tip = {`"Defina os tipos de ataques que funciona seu bônus (ex: golpes marciais)..."`}
                    onChange= {(e: any) => setDescriptor(e.target.value)}
                    onBlur  = {changeDescriptor}
                    />
                </header>

                <div className="attack_list">
                    {list.map((elem: number, index: number) => 
                    <AttackSelectionComp 
                    key         = {IDSeed() + index}
                    attackID    = {elem} 
                    attackList  = {props.attackList} 
                    index       = {index}
                    onChange    = {storeOption}
                    onDelete    = {deleteOption}
                    />
                    )}

                    {list.length === 0 && <>
                    <span className="attack_selection__add_text">
                    Clique em <b>Adicionar Opção</b> para selecionar ataques que receberão o bônus de acerto da Perícia.
                </span>
                    </>}
                </div>

                <button className="attack_selection__add_option grid_span2" onClick={addOption}>
                    Adicionar Opção
                </button>
            </div>
        </Modal>

        <div className="attack_modal__opener">
            {(descriptor.length > 0) ? <> 
            {/** Se tiver descritor */}
            <span data-tip={descriptor} data-class={'def_toolTipText'}>
                {nameClamping(descriptor, 15)}
            </span>
            <span className="txt_right">
                <button 
                data-class={'def_toolTipText'}
                data-tip= {"Escolha ataques de mesmo descritor qual seu bônus aplica"}
                onClick = {() => setShow(true)}
                style   = {{display: 'grid'}}
                onMouseOver = {() => setImg(ConfigNormal)}
                onMouseOut  = {() => setImg(ConfigHover)} >
                    <img src={img} alt="Selecionar Ataques" />
                </button>
            </span>
            </>
            : (list.length > 0 && getAttackName(list[0]).length > 0) ? <> 
            {/** Se não tiver descritor, mas tiver ataque */}
            <span data-tip={getAttackName(list[0])} data-class={'def_toolTipText'}>
                {nameClamping(getAttackName(list[0]), 15)}
            </span>
            <span className="txt_right">
                <button 
                data-class={'def_toolTipText'}
                data-tip= {"Escolha ataques de mesmo descritor qual seu bônus aplica"}
                onClick = {() => setShow(true)}
                className="grid_display"
                onMouseOver = {() => setImg(ConfigNormal)}
                onMouseOut  = {() => setImg(ConfigHover)} >
                    <img src={img} alt="Selecionar Ataques" />
                </button>
            </span>
            </>
            
            :<> {/** Se não tiver nenhum ataque */}
            <button 
            data-class  = {'def_toolTipText'} 
            data-tip    = {"Escolha ataques de mesmo descritor qual seu bônus aplica"} 
            onClick     = {() => setShow(true)}
            >
                Escolher
            </button>
            </>}
        </div>
    </>;
}