import { useState } from 'react';
import Character from '../../../../../../Types/Character';
import { Headquarter, Vehicle } from '../../../../../../Types/CharactersTraits/Equipment';
import Modal from '../../../../../../Components/Modals/Modal';
import VehicleModal from '../Vehicle_Headquarter/VehicleModal';
import HeadquartersModal from '../Vehicle_Headquarter/HeadquartersModal';
import EquipmentNameComp from './Components/EquipmentName';

interface Props {
    equipment: (Vehicle|Headquarter);
    onChange: any;
}

export default function VehicleHQComponent(props: Props) {
    const [showModal, setShow] = useState<boolean>(false);
    const [isVehicle] = useState<boolean>(props.equipment.id < 6105);

    function ModalName(): string{
        return (props.equipment.id < 6105) ? "Editar Veículo" : "Editar Quartel-General";
    }

    const storeEquipment = (equip: (Vehicle|Headquarter)) => { props.onChange(equip); }

    return(<>
        <Modal title={ModalName()} closeButton={true} show={showModal} 
        onClose={() => setShow(false)} >
            {(isVehicle) ? 
            <VehicleModal equipment = {props.equipment as Vehicle} 
            onChange  = {storeEquipment} />
            :
            <HeadquartersModal equipment = {props.equipment as Headquarter} 
            onChange  = {storeEquipment} />}
        </Modal>

        <div />
        <EquipmentNameComp name={props.equipment.name} />
        <button onClick={() => setShow(true)}>Editar</button>
    </>);
}