import { CSSProperties, useState } from "react"
import ReactTooltip from "react-tooltip";

import { Effect } from "../../../../../Types/CharactersTraits/Effect";
import { Power } from "../../../../../Types/CharactersTraits/Power"
import { findEffect } from "../../../../../Utils/FindInCharacter/FindPower";
import { powerAction, powerDuration, powerRange, powerType } from "../../../../../Utils/TraitRendering/PowerRendering";
import { durationTypeDescription, powerTypeDescription, rangeTypeDescription } from "../../../../../Utils/TraitRendering/TraitsRendering";

type powerProps = { power: Power }

export default function PowerParameters(props: powerProps) {
    const [localPower] = useState<Power>(props.power);

    function ChangeColoring(property: string, effectProperty: string): string {
        let effect: Effect = findEffect(props.power.effectID)!;

        let keySearch = property as keyof typeof localPower;
        let keyFound = effectProperty as keyof typeof effect;
        if(localPower[keySearch] !== effect[keyFound]) return "alteredParameter";
        return "";
    }

    return(<>
        <div className="LeftPosition-Cells grid_span3"> 
            <b>TIPO:</b>{" "}
            <span data-tip={powerTypeDescription(localPower.typeID)} data-class={'def_toolTipText'}>
                {powerType(localPower.typeID)}
            </span>
            {" • "}
            <b>AÇÃO:</b> {" "}
            <span className={ChangeColoring("actionID", "action")}> 
                {powerAction(localPower.actionID)} 
            </span>
            {" • "}
            <b>ALCANCE:</b> {" "}
            <span className={ChangeColoring("rangeID", "range")} data-tip={rangeTypeDescription(localPower.rangeID)} data-class={'def_toolTipText'}>
                {powerRange(localPower.rangeID)}
            </span>
            {" • "}
            <b>DURAÇÃO:</b> {" "}
            <span className={ChangeColoring("durationID", "duration")} data-tip={durationTypeDescription(localPower.durationID)} data-class={'def_toolTipText'}>
                {powerDuration(localPower.durationID)}
            </span>
        </div>
        {/**<DescriptorsComponent power={props.power} onChange={props.onChange} /> */}
        <ReactTooltip />
    </>);
}