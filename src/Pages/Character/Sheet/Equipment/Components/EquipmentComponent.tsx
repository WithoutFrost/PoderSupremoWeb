import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from '../../../../../Types/CharactersTraits/Equipment';
import VehicleHQComponent from './Listed_Equipment/VehicleHQComponent';
import CustomEquipmentComponent from './Listed_Equipment/CustomEquipment';
import DefaultEquipmentComponent from './Listed_Equipment/DefaulEquipment';
import PowerEquipmentComponent from './Listed_Equipment/PowerEquipment';
import EquipmentContainersComponent from './Listed_Equipment/EquipmentContainers';
import { equipmentSpent, typeOfEquip } from '../../../../../Utils/TraitRendering/EquipmentRendering';
import EquipmentTotalComp from './Listed_Equipment/Components/EquipmentTotal';

interface Props {
    equipment: Equipment;
    onChange: any;
    onDelete: any;
}

export default function EquipmentComponent(props: Props) {
    const isCustom: boolean = (props.equipment.id === 6001);

    function renderEquipment(){
        if(typeOfEquip(props.equipment) === PowerEquipment){
            return <PowerEquipmentComponent  
                equipment = {props.equipment as PowerEquipment}
                onChange  = {props.onChange}
                onDelete  = {props.onDelete}
            />
        }
        else if(typeOfEquip(props.equipment) === Vehicle || typeOfEquip(props.equipment) === Headquarter){
            return <VehicleHQComponent  
                equipment = {props.equipment as (Vehicle|Headquarter)}
                onChange  = {props.onChange}
            />;
        }
        else if(typeOfEquip(props.equipment) === EquipArray || typeOfEquip(props.equipment) === MultipleEquipments){
            return <EquipmentContainersComponent  
                equipment = {props.equipment as (EquipArray|MultipleEquipments)}
                onChange  = {props.onChange}
            />;
        }
        else {
            if(props.equipment.id === 6001) {
                return <CustomEquipmentComponent equipment = {props.equipment} onChange = {props.onChange} onDelete = {deleteEquipment} />
            }
            else return <DefaultEquipmentComponent equipment={props.equipment} />;
        }
    }

    const deleteEquipment = () => { props.onDelete(props.equipment); }

    return(<>
        {renderEquipment()}
        {(!isCustom) && <EquipmentTotalComp spent={equipmentSpent(props.equipment)} />}
        <button onClick={deleteEquipment} className='dangerButton'>X</button>
    </>);
}