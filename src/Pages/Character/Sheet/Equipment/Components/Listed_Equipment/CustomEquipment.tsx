import { useEffect, useState } from "react";
import { Equipment } from "../../../../../../Types/CharactersTraits/Equipment";

type equipmentProps = {
    equipment: Equipment,
    onChange: any,
    onDelete: any,
}

export default function CustomEquipmentComponent(props: equipmentProps){
    const [equipName, setName] = useState<string>(props.equipment.name);
    const [equipCost, setCost] = useState<number>(props.equipment.cost);

    useEffect(() => {
        let tempEquip: Equipment = props.equipment;
        tempEquip.name = equipName;
        tempEquip.cost = equipCost;
        props.onChange(tempEquip);
    }, [equipName, equipCost]);

    const deleteEquipment = () => { props.onDelete(props.equipment); }

    return(<>
        <div />
        <div className="customEquip">
            <input 
            type    = {"text"}
            value   = {equipName}
            onChange= {(e: any) => setName(e.target.value)}
            />
        </div>
        <div /><div className="customEquip">
            <input 
            type        = {"number"}
            value       = {equipCost}
            min         = {0}
            onChange    = {(e: any) => setCost(Number(e.target.value))}
            />
        </div>
    </>);
}