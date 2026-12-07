import { useEffect, useState } from "react";

import {ListedModifier, Modifier} from "../../../../../../Types/CharactersTraits/Modifier";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { modifierRemoval, modifierTreatment } from "../../../../../../Utils/CharacterTreatment/ModifierTreatment";
import { addedItemNotification, _NotificationStyle, restoredItemNotification } from "../../../../../../Utils/TraitRendering/NotificationRendering";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import Modal from "../../../../../../Components/Modals/Modal";
import DefaultModifier from "../../Modifiers/Pages/DefaultModifier";
import AreaModifier from "../../Modifiers/Pages/AreaModifier";
import { nameClamping } from "../../../../../../Utils/StringUtils";
import AttackModifier from "../../Modifiers/Pages/AttackModifier";
import VariableAffliction from "../../Modifiers/Pages/VariableAffliction";
import { toast } from 'react-toastify';
import ConfigN from '../../../../../../Media/Icones/PowerConfig/Config-Normal.png';
import ConfigH from '../../../../../../Media/Icones/PowerConfig/Config-HoverB.png';
import ModifiersModal from "../../Modifiers/Modal/ModifiersModal";
import ReactTooltip from "react-tooltip";
import SubtleModifier from "../../Modifiers/Pages/SubtleModifier";
import './style.css';
import DimensionalModifier from "../../Modifiers/Pages/DimensionalModifier";
import IndirectModifier from "../../Modifiers/Pages/IndirectModifier";

type modListProps = {
    power: Power,
    modList: Modifier[],
    storeMod: any,
    hasErrors: boolean
}

export default function ModifiersList(props: modListProps) {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [modList, setModList] = useState<Modifier[]>(props.modList);
    const [hasErrors, setError] = useState<boolean>(props.hasErrors);
    const [configIMG, setIMG]   = useState(ConfigN);

    // useEffect(() => { setError(props.hasErrors); }, [modList]);

    const hoverIn   = () => { setIMG(ConfigH); }
    const hoverOut  = () => { setIMG(ConfigN); }

    /**
     * Adiciona Modificador ao Poder.
     * @param {ListedModifier} mod = Modificador a ser adicionado.
    **/
    const addModifier = (mod: ListedModifier) => {
        let _newMod = new Modifier(mod);
        let tempList = props.modList;
        /**
         * 08/04: Removido Reação da conferência aqui pois não foi o bastante.
         * Movido o teste para ModifierTreatment.
        **/
        // Resistência Alternativa
        if(_newMod.id === 10030 && props.power.effectID === 5013) _newMod.rank = 1;
        
        tempList.push(_newMod);

        modifierTreatment(props.power, _newMod);
        props.storeMod(tempList);
        // setModList([...tempList]);

        addedItemNotification('Modificador', _newMod.name, props.power.name);
    }

    /**
     * Armazena Alteração no Modificador.
     * @param {Modifier} mod - Modificador Alterado.
    **/
    const storeModifier = (mod: Modifier) => {
        let tempPower = props.power;
        let tempList = props.modList;

        let index: number = tempList.findIndex(elem => elem.id === mod.id && mod.instanceID === elem.instanceID);
        tempList[index] = mod;

        modifierTreatment(tempPower, mod);
        props.storeMod(tempList);
        // setModList([...tempList]);
    }

    /**
     * Remove Modificador enviado.
     * @param {Modifier} mod 
    **/
    const deleteModifier = (mod: Modifier) => {
        let tempPower = props.power;
        let tempList: Modifier[] = props.modList;

        let index: number = tempList.findIndex(elem => elem.id === mod.id && mod.instanceID === elem.instanceID);
        let popStore: (Modifier|undefined) = tempList[index];

        tempList.splice(index, 1);

        modifierRemoval(tempPower, mod);
        props.storeMod(tempList);
        // setModList([...tempList]);

        toast.error(<>
            <div className="grid_display">
                <b>Modificador "{nameClamping(popStore.name)}" Removido</b>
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
            onClick: () => { if(popStore !== undefined) restoreModifier(popStore) },
            style: _NotificationStyle
        });
    }

    /**
     * Restaura Poder deletado.
     * @param {Modifier} modifier - Poder a ser Restaurado.
    **/
    function restoreModifier(modifier: Modifier): void {
        let tempList = props.modList;
        tempList.push(modifier);

        modifierTreatment(props.power, modifier);
        props.storeMod(tempList);
        // setModList([...tempList]);
        
        restoredItemNotification('Modificador', props.power.name, props.power.name);
    }

    /**
     * Renderiza o Modificador.
     * @param {Modifier} mod - Modificador Recebido.
     * @returns - Campo de Modificador.
    **/
    function modRendering(mod: Modifier) {
        switch(mod.id){
            default: return <DefaultModifier 
                key      = {mod.id + '' + mod.instanceID}
                modifier = {mod}
                power    = {props.power}
                onStore  = {storeModifier}
                onDelete = {deleteModifier} 
            />;
            case 10010: return <AreaModifier 
                key      = {mod.id + '' + mod.instanceID}
                power    = {props.power}
                modifier = {mod} 
                onStore  = {storeModifier}
                onDelete = {deleteModifier} 
            />
            case 10011: return <AttackModifier
                key      = {mod.id + '' + mod.instanceID}
                modifier = {mod} 
                onStore  = {storeModifier}
                onDelete = {deleteModifier} 
            />
            case 500102: return <VariableAffliction
                key      = {mod.id + '' + mod.instanceID}
                modifier = {mod} 
                onStore  = {storeModifier}
                onDelete = {deleteModifier} 
            />
            case 10035: return <SubtleModifier 
            key     = {mod.id + '' + mod.instanceID}
            modifier= {mod} 
            onStore = {storeModifier}
            onDelete= {deleteModifier} 
            />
            case 10016: return <DimensionalModifier 
            key     = {mod.id + '' + mod.instanceID}
            modifier= {mod} 
            onStore = {storeModifier}
            onDelete= {deleteModifier} 
            />
            case 10024: return <IndirectModifier 
            key     = {mod.id + '' + mod.instanceID}
            modifier= {mod} 
            onStore = {storeModifier}
            onDelete= {deleteModifier} 
            />
        }
    }

    return (<>
        <Modal title={"Adicionar Modificadores"} closeButton={true} show={showModal} 
        onClose={() => setShowModal(false)}>
            <ModifiersModal power = {props.power} onSelected = {addModifier} />
        </Modal>

        <section className={`modifier_list${hasErrors ? '--invalid' : ''}`}>
            <div className="add_mod">
                <button 
                className   = {"add_mod__button"}
                onMouseOver = {hoverIn}
                onMouseOut  = {hoverOut}
                onClick     = {() => setShowModal(true)} 
                >
                    Adicionar Modificadores+ <img src={configIMG} />
                </button>
            </div>
            <div className="modifier_block">
                <small data-tip={"Nome do Modificador"} data-class={'def_toolTipText'}>
                    Nome
                </small>
                <small data-tip={"Graduação do Modificador"} data-class={'def_toolTipText'}>
                    Graduação
                </small>
                <small data-tip={"Ponha detalhes da atuação do modificador na ficha. Ex: Descritor a ser usado em Descritor Variável."} data-class={'def_toolTipText'} >
                    Descrição
                </small>
                <small data-tip={"Indique se o Modificador afeta mais ou menos graduações do Poder."} data-class={'def_toolTipText'}>
                    Parcial
                </small>
                <small data-tip={"Remover Modificador"} data-class={'def_toolTipText'}>
                    Remover
                </small>
            </div>
            <div className="modifier_container">
                {sortTraitList(modList).map((mod: Modifier) => modRendering(mod))}
            </div>
        </section>
        <ReactTooltip />
    </>);
}