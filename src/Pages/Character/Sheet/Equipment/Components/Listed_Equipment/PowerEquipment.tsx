import { useState } from 'react';
import { PowerEquipment } from '../../../../../../Types/CharactersTraits/Equipment';
import { Damage, Power } from '../../../../../../Types/CharactersTraits/Power';
import { nameClamping } from '../../../../../../Utils/StringUtils';
import { getBaseRank, typeOfPower } from '../../../../../../Utils/TraitRendering/PowerRendering';
import Modal from '../../../../../../Components/Modals/Modal';
import PowerModal from '../../../Powers/Components/Power_Modal/PowerModal';
import EquipmentNameComp from './Components/EquipmentName';

interface powerEquipProps {
    equipment: PowerEquipment;
    onChange: any;
    onDelete: any;
}

export default function PowerEquipmentComponent(props: powerEquipProps) {
    const [showModal, setShow] = useState<boolean>(false);
    const [power] = useState<Power>(props.equipment.power);
    const [active, setActive] = useState<boolean>(props.equipment.isActive);
    const isDamage: boolean = (typeOfPower(power.effectID) === Damage);

    /**
     * Ativa o Equipamento atual.
    */
    const activateEquip = () => {
        setActive(!active);
        let tempPowerEquip = props.equipment;
        tempPowerEquip.isActive = active;
        props.onChange(tempPowerEquip);
    }

    /**
     * Armazena Poder do Equipamento.
     * @param {Power} power - Poder Alterado.
    */
    const storeEquipPower = (power: Power) => {
        let powerEquip = props.equipment;
        powerEquip.power = power;
        props.onChange(powerEquip);
    }

    /**
     * Encaminha a remoção do Equipamento.
    */
    const deleteEquipment = () => { props.onDelete(props.equipment); }

    return(<>
        <Modal 
        title   ={`Editar Poder Equipamento ${nameClamping(power.name)}`} 
        show    ={showModal} 
        onClose ={() => setShow(false)} 
        closeButton={true} 
        >
            <PowerModal 
            power       = {power}
            onChange    = {storeEquipPower}
            onDelete    = {deleteEquipment}
            />
        </Modal>
        
        <input 
        type    = "checkbox"
        checked = {active}
        onChange= {() => activateEquip()}
        />
        <EquipmentNameComp name={`${nameClamping(power.name)} ${isDamage ? power.rank : getBaseRank(power)}`} />
        <button onClick={() => setShow(true)}>Editar Poder</button>
    </>);
}