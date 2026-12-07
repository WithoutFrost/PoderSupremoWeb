import { ReactElement } from "react";
import ReactTooltip from "react-tooltip";
import { Power } from "../../../../../Types/CharactersTraits/Power";
import { powerPointSpent } from "../../../../../Utils/TraitRendering/PowerPoints";
import { powerPointSpentText } from "../../../../../Utils/TraitRendering/PowerRendering";
import './style.css';

interface Props { power: Power; }

export function PowerTotal(props: Props): ReactElement {
    return <>
        <div 
        className   ="power_totalSpent" 
        data-tip    ={powerPointSpentText(props.power)} 
        data-class  ={'def_toolTipText'}
        >
            <span><b>Total Gasto:</b> {powerPointSpent(props.power)}</span>
        </div>
        <ReactTooltip />
    </>;
}