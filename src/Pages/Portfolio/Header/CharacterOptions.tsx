import { ReactElement } from "react";
import ReactTooltip from "react-tooltip";
import Character from "../../../Types/Character";
import { getPowerLevel } from "../../../Utils/NPCCalculation";
import { nameClamping } from "../../../Utils/StringUtils";

type portChars = { 
    label: string,
    list: Character[]
}

export default function CharSelectOpt(props: portChars): ReactElement {

    return(<>
        <optgroup label={props.label}>
            {props.list.map(
            (elem: Character) => 
            <option 
            key     ={elem.id} 
            value   ={elem.id} 
            data-tip={elem.name} 
            data-class={'def_toolTipText'} 
            >
                {nameClamping(elem.name)} - NP {getPowerLevel(elem)}
            </option>)}
        </optgroup>
        <ReactTooltip />
    </>);
}