import React, { useState } from "react";
import Character from "../../../../../../Types/Character";
import { EquipArray, Equipment, ListedEquipment, MultipleEquipments, PowerEquipment } from "../../../../../../Types/CharactersTraits/Equipment";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import Modal from "../../../../../../Components/Modals/Modal";
import AddEquipmentButtonModal from "../AddEquipmentButtonModal";
import AddPowerComponent from "../../../Powers/Components/AddPowerComponent";
import EquipmentComponent from "../EquipmentComponent";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import EquipmentModalHeader from "../Vehicle_Headquarter/Header/EquipmentModalHeader";
import { _EffectManager } from "../../../../../../Database/Effects";
import * as EquipManagement from '../../../../../../Utils/Builders-Factories/EquipmentManagement';
import EquipmentNameComp from "./Components/EquipmentName";
import './style.css';

interface Props {
    equipment: (EquipArray|MultipleEquipments);
    onChange: any;
}

export default function EquipmentContainersComponent(props: Props) {
    const [showModal, setShow] = useState<boolean>(false);
    const [equipList, setList] = useState<Equipment[]>(props.equipment.equipments);

    /**
     * Nomea o Modal.
     * @returns Título
    **/
    function modalName(): string {
        return (props.equipment instanceof EquipArray) 
        ? "Editar Arranjo" 
        : "Editar Múltiplos Equipamentos";
    }

    const changeName = (e: any) => {
        let newName: string =  e.target.value;
        let tempEquip: Equipment = props.equipment;
        tempEquip.name = newName;
        props.onChange(tempEquip);
    }

    /**
     * Adiciona Equipamento à Estrutura.
     * @param {ListedEquipment} equip - Equipamento Listado Selecionado.
    **/
    const addEquipment = (equip: ListedEquipment) => {  
        let tempList: Equipment[] = equipList;
        EquipManagement.addBaseEquip(equipList, equip.id, props.equipment.name);
        setList([...tempList]);
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        tempEquip.equipments = tempList;
        props.onChange(tempEquip);
    }

    /**
     * Adiciona poder como equipamento.
     * @param {number} effectID - ID do Efeito de poder.
    **/
    const addPowerAsEquip = (effectID: number) => {
        let tempList: Equipment[] = equipList;
        EquipManagement.addPowerEquip(equipList, effectID, props.equipment.name);
        setList([...tempList]);
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        tempEquip.equipments = tempList;
        props.onChange(tempEquip);
    }

    /**
     * Adicionad Poder pronto.
     * @param {number} powerID - ID do Poder Listado.
    **/
    const addListedPowerAsEquip = (powerID: number) => {
        let tempList: Equipment[] = equipList;
        EquipManagement.addPowerEquip(equipList, powerID, props.equipment.name);
        setList([...tempList]);
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        tempEquip.equipments = tempList;
        props.onChange(tempEquip);
    }

    /**
     * Adiciona Poder copiado.
     * @returns 
    **/
    const addCopiedPowerAsEquip = () => {
        let isInvalid: boolean = ((GlobalVars._CopiedPower !== undefined) && ([5042, 5043, 5046].includes(GlobalVars._CopiedPower.id)));
        let tempList: Equipment[] = equipList;
        EquipManagement.addCopiedPowerAsEquip(tempList, isInvalid, 'Lista de Equipamentos', 'Arranjos, Múltiplos Efeitos e Dispositivos não são disponíveis para Equipamentos. Use Arranjo de Equipamentos ou Múltiplos Equipamentos.');
        setList([...tempList]);
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        tempEquip.equipments = tempList;
        props.onChange(tempEquip);
    }

    /**
     * Adiciona Equipamento copiado.
     * @param {Equipment} equip - Equipamento a ser copiado.
    **/
    const addCopiedEquipment = () => {
        let tempList: Equipment[] = equipList;
        EquipManagement.addCopiedEquipment(equipList, props.equipment.name);
        setList([...tempList]);
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        tempEquip.equipments = tempList;
        props.onChange(tempEquip);
    }

    /**
     * Armazena o Equipamento alterado.
     * @param {Equipment} equip - Equipamento Alterado.
    **/
    const storeEquipment = (equip: Equipment) => {
        let tempList: Equipment[] = equipList;
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        tempEquip.equipments = tempList;
        setList([...tempList]);
        props.onChange(tempEquip);
    }

    /**
     * Deleta Equipamento da estrutura.
     * @param {Equipment} equip - Equipamento a ser deletado.
    **/
    const deleteListedEquipment = (equip: Equipment) => {
        let tempList: Equipment[] = equipList;
        let tempEquip: (EquipArray|MultipleEquipments) = props.equipment;
        EquipManagement.deleteEquipment(tempList, equip, () => {
            setList([...equipList]);
            tempEquip.equipments = tempList;
            props.onChange(tempEquip);
        });
        tempEquip.equipments = tempList;
        props.onChange(tempEquip);
    }

    return(<>
        <Modal title={modalName()} closeButton={true} show={showModal} onClose={() => setShow(false)} >
            <div className="equipment_container">
                <header>
                    <EquipmentModalHeader equipment={props.equipment} changeName={changeName} />
                </header>

                <div className="equip_button_headers">
                    <header 
                    data-tip    = {"Adicione um Equipamento a partir da lista de equipamentos padrões"} 
                    data-class  = {"def_toolTipText"}
                    >
                        Equipamentos
                    </header>

                    <section>
                        <AddEquipmentButtonModal
                        modalTitle  = {"Adicionar Equipamento"} 
                        addEquipment= {addEquipment}
                        addCopied   = {addCopiedEquipment}
                        filterList  = {[]} 
                        />
                    </section>

                    <header 
                    data-tip    = {"Adicione Poder"} 
                    data-class  = {"def_toolTipText"}
                    >
                        Poder como Equipamento
                    </header>
                    
                    <section>
                        <AddPowerComponent 
                        modalTitle  = {"Adicionar Poder como Equipamento"} 
                        addPower    = {addPowerAsEquip} 
                        addCopied   = {addCopiedPowerAsEquip}
                        addListed   = {addListedPowerAsEquip}
                        invalidEffects = {[5042, 5043, 5046]} 
                        />
                    </section>
                </div>
                
                <div className="equipment_container__power_list">
                    {equipList.length > 0 && <>
                    <header><b>Ativo?</b></header>
                    <header><b>Nome</b></header>
                    <header><b>Editar</b></header>
                    <header><b>Custo</b></header>
                    <div />
                    </>}

                    {sortTraitList(equipList).map((elem: Equipment) => <React.Fragment key = {elem.id +"-"+ elem.instanceID}>
                        <EquipmentComponent equipment = {elem} 
                        onChange  = {storeEquipment} onDelete  = {deleteListedEquipment} />
                    </React.Fragment>)}
                </div>
            </div>
        </Modal>

        <div />
        <EquipmentNameComp name={props.equipment.name} />
        <button onClick={() => setShow(true)}>Editar</button>
    </>);

}