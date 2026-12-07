import { useEffect, useState } from "react";
import { _EquipFeaturesList, _EquipRoomsList } from "../../../../../../Database/ConstructFeatures";
import { Headquarter } from "../../../../../../Types/CharactersTraits/Equipment";
import Feat from "../../../../../../Types/CharactersTraits/Feature";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import FeatTraitList from "../../../Components/FeatTrait/FeatTraitList";
import EquipmentPowersList from "./EquipmentPowersList";
import { headquarterSize } from "../../../../../../Utils/TraitRendering/EquipmentRendering";
import EquipmentModalHeader from "./Header/EquipmentModalHeader";
import './style.css';

interface Props {
    equipment: Headquarter;
    onChange: any;
}

export default function HeadquartersModal(props: Props) {
    const [size, setSize] = useState<string>(headquarterSize(props.equipment.sizeID));
    const [sizeID, setSizeID] = useState<number>(props.equipment.sizeID);
    const [toughness, setTough] = useState<number>(props.equipment.toughness);

   /**
    * Caso haja alteração no tamanho do Equipamento,
    * armazeno no Equipamento.
   */
    useEffect(() => { setSize(headquarterSize(sizeID)); }, [sizeID]);

    /**
     * Muda nome do Quartel-General.
     * @param {any} e - e de Evento. Input de Texto do nome dos Quartéis Generais.
     * @returns {void}
    **/
    const changeName = (e: any): void => { 
        let tempHeadquarter: Headquarter = props.equipment;
        tempHeadquarter.name = e.target.value;
        props.onChange(tempHeadquarter);
    }

    /**
     * Altera o tamanho do Quartel-General,
     * uma em uma unidade.
     * @param {number} value - Incremento ou Decremento de Tamanho.
     * @returns {void}
    **/
    const changeSize = (value: number): void => {
        let tempHeadquarter: Headquarter = props.equipment;
        tempHeadquarter.sizeID = sizeID + value;
        setSizeID(tempHeadquarter.sizeID);
        props.onChange(tempHeadquarter);
    }

    /**
     * Altera o tamanho do Quartel-General,
     * uma em uma unidade.
     * @param {number} value - Incremento ou Decremento de Tamanho.
     * @returns {void}
    **/
    const changeToughness = (value: number): void => {
        let tempHeadquarter: Headquarter = props.equipment;
        tempHeadquarter.toughness = toughness + value;
        setTough(tempHeadquarter.toughness);
        props.onChange(tempHeadquarter);
    }

    /**
     * Armazena os Cômodos.
     * @param {Feat[]} list - Lista de Cômodos.
    **/
    const storeRooms = (list: Feat[]) => {
        let tempEquip = props.equipment;
        tempEquip.rooms = list;
        props.onChange(tempEquip);
    }

    /**
     * Armazena os Poderes do Quartel-General.
     * @param {Power[]} powers - Poderes do Quartel-General.
    **/
    const storePowers = (powers: Power[]) => {
        let tempEquip = props.equipment;
        tempEquip.powers = powers;

        props.onChange(tempEquip);
    }

    return(
        <div className="vehicleHQ_modal">
            <EquipmentModalHeader equipment={props.equipment} changeName={changeName} />

            <span className="equipment_subHeader">Tamanho:</span>
            <span className="equipment_subHeader">Resistência:</span>

            <div className="vehicleHQ_modal__rank_blocks">
                <div className="vehicleHQ_trait__total">{size}</div> 
                <div style={{display: 'grid'}}>
                    <button disabled={(sizeID === 5)} onClick={() => changeSize(+1)}>+</button>
                    <button disabled={(sizeID === -4)} onClick={() => changeSize(-1)}>-</button>
                </div>
            </div>

            <div className="vehicleHQ_modal__rank_blocks">
                <div className="vehicleHQ_trait__total">{toughness}</div> 
                <div style={{display: 'grid'}}>
                    <button onClick={() => changeToughness(+2)}>+</button>
                    <button disabled={(toughness === 6)}  onClick={() => changeToughness(-2)}>-</button>
                </div>
            </div>

            <section className="vehicleHQ_modal__trait_powers">
                <div className="vehicleHQ__features_block">
                    <FeatTraitList 
                    modalName   = {"Adicionar Cômodos"} 
                    parent      = {props.equipment}
                    featureList = {props.equipment.rooms} 
                    sourceList  = {_EquipRoomsList}
                    onChange    = {storeRooms} 
                    />
                </div>

                <div className="vehicleHQ__features_block">
                    <EquipmentPowersList 
                    powers      = {props.equipment.powers} 
                    onChange    = {storePowers} 
                    />
                </div>
            </section>
        </div>
    );
}