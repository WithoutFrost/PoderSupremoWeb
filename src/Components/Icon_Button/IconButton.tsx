import { ReactElement } from "react";
import ReactTooltip from "react-tooltip";

import { MenuItem } from "../../Database/Dashboard";

type dashProps = {
    currIndex: number,
    class: string,
    dashItem: MenuItem,
    changeIndex: any
}

export default function IconButton(props: dashProps): ReactElement {
    const img = props.dashItem.normalImg;

    return <>
        <div 
        className   = {props.class} 
        data-tip    = {props.dashItem.description} 
        onClick     = {() => props.changeIndex(props.dashItem.index)}
        >
            <img src={img} data-tip={props.dashItem.description} alt="" />
            <span>{props.dashItem.name}</span>
        </div>
        <ReactTooltip />
    </>;
}