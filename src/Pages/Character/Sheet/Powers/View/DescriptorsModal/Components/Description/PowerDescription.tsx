import { useState } from "react";
import Trait from "../../../../../../../../Types/CharactersTraits/Trait";
import './style.css';

type traitProps = {
    power:    Trait,
    onChange: any
}

export default function PowerDescription(props: traitProps) {
    const [description, setDescription] = useState<string>(props.power.description);

    const saveDescription = (e: any) => {
        let tempPower = props.power;
        tempPower.description = e.target.value;
        setDescription(tempPower.description);
        props.onChange(tempPower);
    }

    return(
        <div className="power_description">
            <textarea 
            className   = {"power_description_text"}
            placeholder = {"Descreva o que seu poder faz, como funciona..."}
            value       = {description}
            onChange    = {(e: any) => setDescription(e.target.value)}
            onBlur      = {saveDescription}>
            </textarea>
        </div>
    );
}