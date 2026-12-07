import { ReactElement } from "react";
import { nameClamping } from "../../../../../../../Utils/StringUtils";
import './style.css';

interface Props { name: string }

export default function EquipmentNameComp(props: Props): ReactElement {

    return <>
    <span className="equip_comp__text">
        {nameClamping(props.name, 25)}
    </span>
    </>;
}