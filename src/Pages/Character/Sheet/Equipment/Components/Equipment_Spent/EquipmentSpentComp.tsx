import { ReactElement } from "react";
import { Equipment } from "../../../../../../Types/CharactersTraits/Equipment";
import { equipmentSpent } from "../../../../../../Utils/TraitRendering/EquipmentRendering";
import './style.css';

type equipProps = { equipment: Equipment }

export default function EquipmentSpentComp(props: equipProps): ReactElement {
    return <>
    <div>
        <span className="equipment_totalSpent">Total Gasto: {equipmentSpent(props.equipment)}</span>
    </div>
    </>;
}