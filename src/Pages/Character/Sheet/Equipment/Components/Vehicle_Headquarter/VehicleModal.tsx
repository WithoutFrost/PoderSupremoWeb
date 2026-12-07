import { useEffect, useState } from "react";
import { _EquipFeaturesList, _EquipRoomsList } from "../../../../../../Database/ConstructFeatures";
import Character from "../../../../../../Types/Character";
import { Vehicle } from "../../../../../../Types/CharactersTraits/Equipment";
import Feat from "../../../../../../Types/CharactersTraits/Feature";
import { Power, PowerOptions } from "../../../../../../Types/CharactersTraits/Power";
import { vehicleSize } from "../../../../../../Utils/TraitRendering/EquipmentRendering";
import FeatTraitList from "../../../Components/FeatTrait/FeatTraitList";
import EquipmentPowersList from "./EquipmentPowersList";

import { findPowersByEffect } from "../../../../../../Utils/FindInCharacter/FindPower";
import { powerBenefits } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import EquipmentModalHeader from "./Header/EquipmentModalHeader";
import './style.css';
import ReactTooltip from "react-tooltip";

interface Props {
    equipment: Vehicle;
    onChange: any;
}

export default function VehicleModal(props: Props) {

    const [size, setSize] = useState<string>(vehicleSize(props.equipment.sizeID));
    const [sizeID, setSizeID] = useState<number>(props.equipment.sizeID);
    
    const [toughness, setTough] = useState<number>(props.equipment.toughness);
    const [totalTough, setTotalTough] = useState<number>(toughness + (sizeID * 2));
    
    const [strength, setStrength] = useState<number>(props.equipment.strength);
    const [totalStr, setTotalStr] = useState<number>(strength + (4 * sizeID));

    const [defense, setDefense] = useState<number>(props.equipment.defense);
    const [totalDef, setTotalDef] = useState<number>(props.equipment.defense);

    const [movementPowers, setMovePowerList] = useState<Power[]>(movementList());

    const [displayIndex, setIndex] = useState<number>(1);

    /** 
     * Altera a nomenclatura do tamanho do veículo conforme muda ID de tamanho. 
     * Altero o total de Resistência conforme tamanho.
     * Altera o total de Força ao mudar Força.
    * **/
    useEffect(() => { 
        setTotalTough(toughness + (2 * sizeID));
        setTotalStr(strength + (4 * sizeID));
        setTotalDef(defense - (2 * sizeID));
        setSize(vehicleSize(sizeID));
    }, [sizeID]);

    // Altera total de Resistência ao mudar Resistência.
    useEffect(() => { setTotalTough(toughness + (2 * sizeID)); }, [toughness]);

    // Altera o total de Força ao mudar Força.
    useEffect(() => { setTotalStr(strength + (4 * sizeID)); }, [strength]);

    // Altera o total de Defesa ao mudar Defesa.
    useEffect(() => { setTotalDef(defense - (2 * sizeID)); }, [defense]);

    /**
     * Muda o nome do veículo.
     * @param {any} e - e de evento . Input de Texto
    **/
    const changeName = (e: any) => { 
        let tempVehicle: Vehicle = props.equipment;
        let _newName: string = e.target.value;
        tempVehicle.name = _newName;
        props.onChange(tempVehicle);
    }

    /**
     * Altera o tamanho do veículo.
     * @param {number} value - Incremento ou Decremento de tamanho.
    **/
    function changeSize(value: number) {
        let tempVehicle: Vehicle = props.equipment;

        let _newSize = sizeID + value;
        tempVehicle.sizeID = _newSize;
        // Se eu perco o tamanho que posso ter cômodos, volto para primeira aba.
        if(_newSize < 3) {
            tempVehicle.rooms = [];
            storeRooms([]);
            setIndex(0);
        }
        setSizeID(tempVehicle.sizeID);

        props.onChange(tempVehicle);
    }

    /**
     * Armazena os cômodos alterados.
     * @param {Feat[]} list - Cômodos Alterados
    **/
    const storeRooms = (list: Feat[]) => {
        let tempVehicle: Vehicle = props.equipment;
        tempVehicle.rooms = list;
        props.onChange(tempVehicle);
    }

    /**
     * Armazena as Características alteradas.
     * @param {Feat[]} list - Características Alteradas.
    **/
    const storeFeatures = (list: Feat[]) => {
        let tempVehicle: Vehicle = props.equipment;
        tempVehicle.features = list;
        props.onChange(tempVehicle);
    }

    /**
     * Armazena os poderes alterados.
     * @param {Power[]} powers - Poderes alterados.
    **/
    const storePowers = (powers: Power[]) => {
        let tempVehicle: Vehicle = props.equipment;
        tempVehicle.powers = powers;
        props.onChange(tempVehicle);
        setMovePowerList(movementList());
    }

    /**
     * Incrementa ou decrementa Resistência.
     * @param {number} val
    **/
    const changeToughUnit = (val: number) => {
        let tempVehicle: Vehicle = props.equipment;
        tempVehicle.toughness += val;
        setTough(tempVehicle.toughness);
        props.onChange(tempVehicle);
    }

    /**
     * Altera o valor de Resistência manualmente.
     * @param {number} val 
    **/
    const changeToughness = (val: number) => {
        let tempVehicle: Vehicle = props.equipment;
        if(val < 5) val = 5;
        tempVehicle.toughness = val;
        setTough(tempVehicle.toughness);
        props.onChange(tempVehicle);
    }

    /**
     * Incrementa ou decrementa Resistência.
     * @param {number} val
    **/
     const changeDefenseUnit = (val: number) => {
        let tempVehicle: Vehicle = props.equipment;
        tempVehicle.defense += val;
        setDefense(tempVehicle.defense);
        props.onChange(tempVehicle);
    }

    /**
     * Incrementa ou decrementa Força.
     * @param {number} val
    **/
    const changeStrUnit = (val: number) => {
        let tempVehicle: Vehicle = props.equipment;
        tempVehicle.strength += val;
        setStrength(tempVehicle.strength);
        props.onChange(tempVehicle);
    }

    /**
     * Crio uma lista de Poderes de Movimento.
    **/
    function movementList(): Power[] {
        let speedList: Power[]          = findPowersByEffect(5027, props.equipment.powers);
        let flightList: Power[]         = findPowersByEffect(5039, props.equipment.powers);
        let specialMove: PowerOptions[] = findPowersByEffect(5040, props.equipment.powers) as PowerOptions[];
        
        let movementList: Power[] = speedList.concat(flightList, specialMove);
        
        return movementList;
    }

    function minCheck(): boolean { return (sizeID === 0); }
    function maxCheck(): boolean { return (sizeID === 5); }

    return(<>
    <div className="vehicleHQ_modal">
        <EquipmentModalHeader equipment={props.equipment} changeName={changeName} />

        <span className="equipment_subHeader">Tamanho:</span>
        <span className="equipment_subHeader">Resistência:</span>
        
        <div className="vehicleHQ_modal__rank_blocks">
            <div className="vehicleHQ_trait__total">{size}</div> 
            <div className="grid_display">
                <button disabled={maxCheck()} onClick={() => changeSize(+1)}>+</button>
                <button disabled={minCheck()} onClick={() => changeSize(-1)}>-</button>
            </div>
        </div>

        <div className="vehicleHQ_modal__rank_blocks">
            <div 
            className   = {"vehicleHQ_trait__total"}
            data-tip    = {`Base ${toughness} + Tamanho ${totalTough - toughness}`}
            data-class  = {'header__button__toolTip'}
            >
                {totalTough}
            </div> 
            <div className="grid_display">
                <button onClick={() => changeToughUnit(+1)}>+</button>
                <button disabled={toughness === 5} onClick={() => changeToughUnit(-1)}>-</button>
            </div>
        </div>

        {/** Veículo vai aqui **/}
        <span className="equipment_subHeader">Força:</span>
        <span className="equipment_subHeader">Defesa:</span>
        
        {/** Botões de Força **/}
        <div className="vehicleHQ_modal__rank_blocks">
            <div 
            className   = "vehicleHQ_trait__total"
            data-tip    = {`Base ${strength} + Tamanho ${totalStr - strength}`}
            data-class  = {'header__button__toolTip'}
            >
                {totalStr}
            </div> 
            <div className="grid_display">
                <button onClick={() => changeStrUnit(+1)}>+</button>
                <button disabled={strength === 0} onClick={() => changeStrUnit(-1)}>-</button>
            </div>
        </div>

        {/** Botões de Defesa **/}
        <div className="vehicleHQ_modal__rank_blocks">
            <div 
            className   = "vehicleHQ_trait__total"
            data-tip    = {`Base ${10} + Bônus ${defense} + Tamanho ${totalDef - defense}`}
            data-class  = {'header__button__toolTip'}
            >
                {10 + totalDef}
            </div> 
            <div className="grid_display">
                <button onClick={() => changeDefenseUnit(+1)}>+</button>
                <button disabled={defense === 0} onClick={() => changeDefenseUnit(-1)}>-</button>
            </div>
        </div>

        {movementPowers.length > 0 && 
        <section className="grid_display grid_span2">
            <div className="equipment_sub_subHeader">Opções de Velocidade:</div>
            <div className="vehicle_movement_list">
                {movementPowers.map(elem => <div>
                    <span><strong>• Poder {elem.name}</strong></span>{" "}
                    <span>{powerBenefits(elem)}</span>
                </div>)}
            </div>
        </section>}

        {/** Seleção dos Itens **/}
        <div className="grid_column">
            <button onClick={() => setIndex(0)}
            className={`multipleOptions_modal__button ${(displayIndex === 0) && 'multiOpts_selected'}`}>
                Características
            </button>
            <button onClick={() => setIndex(1)}
            className={`multipleOptions_modal__button ${(displayIndex === 1) && 'multiOpts_selected'}`}>
                Poderes
            </button>
            {(sizeID >= 3) && 
            <button onClick={() => setIndex(2)} 
            className={`multipleOptions_modal__button ${(displayIndex === 2) && 'multiOpts_selected'}`}>
                Cômodos
            </button>}
        </div>

        <section className="vehicleHQ_modal__traits">
            {/** Cômodos **/}
            {(sizeID >= 3 && displayIndex === 2) &&
            <div className="vehicleHQ__features_block">
                <FeatTraitList 
                modalName   = {"Adicionar Cômodos"} 
                parent      = {props.equipment}
                featureList = {props.equipment.rooms} 
                sourceList  = {_EquipRoomsList}
                onChange    = {storeRooms} />
            </div>}
            
            {/** Características de um Veículo. **/}
            {(displayIndex === 0) && 
            <div className="vehicleHQ__features_block">
                <FeatTraitList 
                modalName   = {"Adicionar Características"} 
                parent      = {props.equipment}
                featureList = {props.equipment.features} 
                sourceList  = {_EquipFeaturesList}
                onChange    = {storeFeatures} />
            </div>}

            {/** Poderes vai aqui **/}
            {(displayIndex === 1) &&
            <div className="vehicleHQ__features_block grid_span2">
                <EquipmentPowersList 
                powers      = {props.equipment.powers} 
                onChange    = {storePowers} 
                />
            </div>}
        </section>
    </div>
    <ReactTooltip />
    </>);
}