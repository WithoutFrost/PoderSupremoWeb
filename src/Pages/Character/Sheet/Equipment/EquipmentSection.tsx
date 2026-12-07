import React, { useEffect, useState } from "react";
import Character from "../../../../Types/Character";
import {Equipment, ListedEquipment} from "../../../../Types/CharactersTraits/Equipment";
import EquipmentComponent from "./Components/EquipmentComponent";
import AddPowerComponent from "../Powers/Components/AddPowerComponent";
import { equipmentsSpent } from "../../../../Utils/GetPoints";
import { sortTraitList } from "../../../../Utils/TraitRendering/TraitsRendering";
import { GlobalVars } from "../../../../Utils/SystemControl";
import AddEquipmentButtonModal from "./Components/AddEquipmentButtonModal";
import ReactTooltip from "react-tooltip";
import * as EquipManagement from '../../../../Utils/Builders-Factories/EquipmentManagement';
import { useDisplayContext } from "../../../../Components/Context/CharacterDisplayProvider";
import './style.css';

interface Props {
    character?: Character;
    onChange: any;
}

export default function EquipmentSection(props: Props) {
    const { character } = useDisplayContext();
    const [equipmentList, setEquipmentList] = useState<Equipment[]>(character.equipment);

    useEffect(() => { setEquipmentList(character.equipment); }, [character]);

    /**
     * Adiciona Equipamento através de equipamento listado.
     * @param {ListedEquipment} equip Equipamento da Lista.
    */
    const addEquipment = (equip: ListedEquipment) => { 
        let equipList: Equipment[] = equipmentList;
        EquipManagement.addBaseEquip(equipList, equip.id, 'Lista de Equipamentos');
        props.onChange([...equipList]);
    }

    /**
     * Adiciona Poder como Equipamento.
     * @param {number} effectID ID do Poder a ser adicionado como equipamento.
    */
    const addPowerAsEquip = (effectID: number) => {
        let equipList: Equipment[] = equipmentList;
        EquipManagement.addPowerEquip(equipList, effectID, 'Lista de Equipamentos');
        props.onChange([...equipList]);
    }

    /**
     * Adiciona Poder listado como Equipamento.
     * @param {number} powerID ID do Poder Listado.
    */
    const addListedPowerAsEquip = (powerID: number) => {
        let equipList: Equipment[] = equipmentList;
        EquipManagement.addPowerEquip(equipList, powerID, 'Lista de Equipamentos');
        props.onChange([...equipList]);
    }

    /**
     * Adiciona Poder Copiado como Equipamento.
     * @returns
    **/
    const addCopiedPowerAsEquip = (): void => {
        let isInvalid: boolean = ((GlobalVars._CopiedPower !== undefined) && ([5042, 5043, 5046].includes(GlobalVars._CopiedPower.id)));
        let equipList: Equipment[] = equipmentList;
        EquipManagement.addCopiedPowerAsEquip(equipList, isInvalid, 'Lista de Equipamentos', 'Arranjos, Múltiplos Efeitos e Dispositivos não são disponíveis para Equipamentos. Use Arranjo de Equipamentos ou Múltiplos Equipamentos.');
        props.onChange([...equipList]);
    }

    /**
     * Adiciona Equipamento copiado.
     * @param {Equipment} equip Equipamento a ser copiado.
    **/
     const addCopiedEquipment = () => {
        let equipList: Equipment[] = equipmentList;
        EquipManagement.addCopiedEquipment(equipList, 'Lista de Equipamentos');
        props.onChange([...equipList]);
    }

    /**
     * Armazena Equipamento Alterado.
     * @param {Equipment} equip Equipamento Alterado.
    */
    const storeEquipment = (equip: Equipment) => {
        let equipList = equipmentList;
        props.onChange([...equipList]);
    }

    /**
     * Deleta Equipamento da Lista.
     * @param equip Equipamento a ser deletado.
    */
    const deleteEquipment = (equip: Equipment) => {
        let equipList: Equipment[] = equipmentList;
        EquipManagement.deleteEquipment(equipList, equip, () => props.onChange([...equipList]));
        props.onChange([...equipList]);
    }

    return (<>
    <div id="equipment_section">
        <header className="section__header__text" id="equipment_section__header">
            <span>{equipmentsSpent(character)} pontos de Equipamentos</span>
        </header>

        <div className="equip_button_headers">
            <header 
            data-tip    = {"Adicione um Equipamento a partir da lista de equipamentos padrões"} 
            data-class  = {"def_toolTipText"}
            >
                Equipamentos Prontos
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
            data-tip    = {"Adicione um Poder como um Equipamento"} 
            data-class  = {"def_toolTipText"}
            >
                Poder como Equipamento
            </header>
            
            <section>
                <AddPowerComponent 
                modalTitle  = {"Adicionar Poder"} 
                addPower    = {addPowerAsEquip} 
                addCopied   = {addCopiedPowerAsEquip}
                addListed   = {addListedPowerAsEquip}
                invalidEffects = {[5042, 5043, 5046]} 
                />
            </section>
        </div>

        <section className="equipments__container">
            <div className="equipments_container__list">
                <div><b>Equipado?</b></div>
                <div><b>Nome</b></div>
                <div><b>Editar</b></div>
                <div><b>Custo</b></div>
                <div />

                {sortTraitList(equipmentList).map((elem: Equipment) => <React.Fragment key = {elem.id +"-"+ elem.instanceID}>
                    <EquipmentComponent equipment = {elem} 
                    onChange = {storeEquipment} 
                    onDelete = {deleteEquipment} />
                </React.Fragment>
                )}
            </div>
        </section>
    </div>
    <ReactTooltip />
    </>);
}