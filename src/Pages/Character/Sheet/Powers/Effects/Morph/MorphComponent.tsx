import { ReactElement, useState } from "react";
import { Morph } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

interface Props {
    power: Morph;
    onChange: (power: Morph) => void;
}

export default function MorphComponent(props: Props): ReactElement {    
    const [morphForms, setMorphForms] = useState<string>(props.power.affectedTrait);

    /**
     * Muda a característica afetada pelo poder.
     * @param {any} e - e de event. Input de texto.
    */
    const changeForms = (e: any) => { 
        let tempPower: Morph = props.power;
        let affTrait = e.target.value;
        tempPower.affectedTrait = affTrait;        
        setMorphForms(affTrait);
        props.onChange(tempPower);
    }

    return <>
    <div className={`morph_forms`}>
        <b>Formas:</b>
        <input 
        type        = {"text"}
        placeholder = {"Descreva o grupo da forma..."}
        value       = {morphForms}
        className   = {`morph_forms__trait ${!(morphForms) && 'morph__invalid'}`}
        onChange    = {(e: any) => setMorphForms(e.target.value)}
        onBlur      = {changeForms}
        />

    </div>
    </>
}