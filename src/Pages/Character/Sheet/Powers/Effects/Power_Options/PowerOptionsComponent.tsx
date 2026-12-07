import React, { useEffect, useState } from "react";
import { toast } from 'react-toastify';
import EffectOptionComponent from "./Components/EffectOption";
import Modal from "../../../../../../Components/Modals/Modal";
import { comprehendOptions, concealmentOptions, enviromentOptions, immunityOptions, luckControlOptions, movementOptions, sensesOptions } from "../../../../../../Database/EffectsOptions";
import { EffectOption, ListedEffectOption } from "../../../../../../Types/CharactersTraits/EffectOption";
import { PowerOptions } from "../../../../../../Types/CharactersTraits/Power";
import { nameClamping } from "../../../../../../Utils/StringUtils";
import { addedItemNotification, restoredItemNotification, _NotificationStyle } from "../../../../../../Utils/TraitRendering/NotificationRendering";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import EffectsOptionsModal from "./Components/EffectsOptionsModal";
import './style.css';
import OptionDescriptionModal from "./Components/OptionDescriptionModal";
import TimeDimensionalOpt from "./Components/TimeDimensionalMov/TimeDimensionalOpt";

interface Props {
    power: PowerOptions;
    onChange: any;
}

const timeDimensionalIDs: number[] = [502710, 502712]

export default function PowerOptionsComponent(props: Props){
    const [showModal, setShowModal] = useState<boolean>(false);
    const [powerOptions, setPowerOptions] = useState<EffectOption[]>(props.power.powerOptions);
    const [optionsList, setOptionList] = useState<ListedEffectOption[]>([]);
    const [effectID] =  useState<number>(props.power.effectID);

    useEffect(() => {
        switch(effectID) {
            case 5003: setOptionList(enviromentOptions); break;
            case 5004: setOptionList(concealmentOptions); break;
            case 5007: setOptionList(comprehendOptions); break;
            case 5009: setOptionList(luckControlOptions); break;
            case 5020: setOptionList(immunityOptions); break;
            case 5027: setOptionList(movementOptions); break;
            case 5035: setOptionList(sensesOptions); break;
            default: break;
        }
    }, []);

    /**
     * Adiciona Opção de Efeito.
     * @param {ListedEffectOption} option Opção a ser adicionada
    **/
    const addOption = (option: ListedEffectOption): void => {
        let tempPower = props.power;
        let _newOption: EffectOption = new EffectOption(option);

        tempPower.powerOptions.push(_newOption);
        setPowerOptions([...tempPower.powerOptions]);
        
        props.onChange(tempPower);

        addedItemNotification('Opção de Efeito', _newOption.name, props.power.name);
    }

    /**
     * Armazena Opção de Efeito Alterada.
     * @param option Opção Alterada
    **/
    const storeOption = (option: EffectOption): void => {
        let tempPower = props.power;
        let optionIndex: number = tempPower.powerOptions.findIndex(
            elem => elem.id === option.id && elem.instanceID === option.instanceID);
        tempPower.powerOptions[optionIndex] = option;
        setPowerOptions([...tempPower.powerOptions]);
        
        props.onChange(tempPower);
    }

    /**
     * Remove uma Opção de Efeito.
     * @param {EffectOption} option Opção a ser removida.
    **/
    const deleteOption = (option: EffectOption): void => {
        let tempPower = props.power;
        let index: number = tempPower.powerOptions.findIndex(
            elem => elem.id === option.id && elem.instanceID === option.instanceID);
        let popStore: (EffectOption|undefined) = tempPower.powerOptions[index];
        tempPower.powerOptions.splice(index, 1);
        setPowerOptions([...tempPower.powerOptions]);
        
        props.onChange(tempPower);
        
        if(popStore) {
            toast.error(<>
                <div className="grid_display">
                    <b>Opção de Efeito "{nameClamping(popStore.name)}" Removido</b>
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
                onClick: () => { if(popStore !== undefined) restoreOption(popStore) },
                style: _NotificationStyle
            });
        }
    }

    /**
     * Restaura Opção de Efieto deletado.
     * @param {Power} power Poder a ser Restaurado.
    **/
    function restoreOption(option: EffectOption): void {
        let tempPower = props.power;
        tempPower.powerOptions.push(option);
        setPowerOptions([...tempPower.powerOptions]);
        props.onChange(tempPower);
        
        restoredItemNotification('Opção de Efeito', option.name, props.power.name);
    }

    function hasErrors(option: EffectOption): string {
        if(option.hasTrait && option.traitText.length === 0) return 'invalidCell';
        return '';
    }

    return(<>
        <Modal 
        title   ={"Adicionar Opções de Efeito"} 
        show    ={showModal} 
        closeButton={true} 
        onClose ={() => setShowModal(false)} 
        >
            <EffectsOptionsModal 
            power   = {props.power} 
            options = {optionsList} 
            onSelected = {addOption} 
            />
        </Modal>

        <header className="grid_span5">
            <button className={"add_option__button"} onClick={() => setShowModal(true)}>
                Adicionar Opção de Poder
            </button>
        </header>
        {(powerOptions.length > 0) && 
        <section className="options_table">
            {sortTraitList(powerOptions).map((option: EffectOption) => 
            <div 
            className   = {`effect_option__block ${hasErrors(option)}`} 
            key         = {option.id +"-"+ option.instanceID}
            >
                <OptionDescriptionModal option={option} />
                {timeDimensionalIDs.includes(option.id) ? <>
                    <TimeDimensionalOpt 
                    option  ={option} 
                    onChange={storeOption} 
                    type    ={option.id === 502710 ? 'Dimensão' : 'ponto no Tempo' } 
                    />
                </>                
                : <EffectOptionComponent 
                option      ={option} 
                onChange    ={storeOption} 
                />}
                <button onClick={() => deleteOption(option)} className="dangerButton">X</button>
            </div>
            )}
        </section>}
        <footer className="grid_span5">
            <hr style={{borderColor: 'var(--clr-golden)'}} />
        </footer>
    </>);
}