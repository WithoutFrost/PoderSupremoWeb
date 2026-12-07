import { ReactElement } from "react";

interface Props { spent: number }

export default function EquipmentTotalComp(props: Props): ReactElement {
    return <span className="equip_comp__text">{props.spent}</span>;
}