import { Equipment } from "../../../../../../Types/CharactersTraits/Equipment";
import { equipmentSpent } from "../../../../../../Utils/TraitRendering/EquipmentRendering";
import EquipmentNameComp from "./Components/EquipmentName";
type equipmentProps = {
    equipment: Equipment,
    onDelete?: any,
}

export default function DefaultEquipmentComponent(props: equipmentProps){
    return(<>
        <div />
        <EquipmentNameComp name={props.equipment.name} />
        <div />
    </>);
}