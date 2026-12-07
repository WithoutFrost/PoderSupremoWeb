import { ReactElement, useState } from "react";

interface Props {
    condition: string;
    title: string;
    subtitle: string;
    conditions: string;
    changeDegree: (condition: string) => void;
    show: boolean;
}

export default function ConditionDegree(props: Props): ReactElement {
    const [condition, setCondition] = useState<string>(props.condition);

    return <>
    <div 
    className={`affliction_degree ${!(condition) && 'affli__invalid'} 
    ${!props.show && 'vis_hidden'}`}
    >
        <b className="affliction_degree__header">{props.title}</b>
        <input 
        type        = {"text"}
        className   = {`affliction__input ${!(condition) && 'affli__invalid'}`}
        value       = {condition}
        placeholder = {props.subtitle}
        onChange    = {(e: any) => setCondition(e.target.value)}
        onBlur      = {(e: any) => props.changeDegree(e.target.value)}
        data-tip    = {props.conditions}
        data-class  = {'def_toolTipText'}
        />
    </div>
    </>;
}