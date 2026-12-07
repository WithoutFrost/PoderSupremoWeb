import { ReactElement } from "react";
import './style.css';

type switchProps = { 
    isChecked: boolean,
    changeCheck: any 
}

export default function ToggleSwitch(props: switchProps): ReactElement {
    return <>
    <label className="switch">
        <input type="checkbox" checked={props.isChecked} 
        onChange={() => {}}
        onClick={() => {props.changeCheck(!props.isChecked)}} />
        <span className="slider round"></span>
    </label>
    </>;
}