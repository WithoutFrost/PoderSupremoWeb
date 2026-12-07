import { ReactElement, useState } from "react";
import { Power } from "../../../../../../../Types/CharactersTraits/Power";
import { findEffectName } from "../../../../../../../Utils/FindInCharacter/FindPower";

interface Props { 
    power: Power;
    onChange: any; 
}

export function PowerTitle(props: Props): ReactElement {
    const [powerName, setName] = useState<string>(props.power.name);

    /**
     * Muda o nome do Poder.
     * @param {any} e - e de Evento. Evento de Input.
    */
     const changeName = (newName: string): void => { 
        newName = newName.trim();
        if(newName.length === 0) {
            newName = findEffectName(props.power.effectID);
            setName(newName);
        }
        let tempPower = props.power;
        tempPower.name = newName;
        props.onChange(tempPower);
    }

    return <>
        <input 
        type        = {"text"}
        className   = {"power__title_input"}
        value       = {powerName}
        onChange= {(e: any) => setName(e.target.value)}
        onBlur  = {(e: any) => changeName(e.target.value)}
        />
        <br />
    </>;
}