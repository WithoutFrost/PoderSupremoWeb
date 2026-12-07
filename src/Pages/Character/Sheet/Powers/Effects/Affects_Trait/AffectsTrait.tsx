import { useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

type powerProps = { power: Power, onChange: any }

export default function AffectsTraitComponent(props: powerProps) {

    const [defense, setDefense] = useState<string>(props.power.resistedBy);
    const [affectedTrait, setAffectedTrait] = useState<string>(props.power.affectedTrait);

    /**
     * Altera a Defesa para resistir o Efeito.
     * @param {any} e - e de event. Input de texto.
    */
    const changeResistedDefense = (e: any) => { 
        let tempPower = props.power;
        let defense = e.target.value;
        tempPower.resistedBy = defense;
        setDefense(defense);
        props.onChange(tempPower);        
    }

    /**
     * Muda a característica afetada pelo poder.
     * @param {any} e - e de event. Input de texto.
    */
    const changeAffectedTrait = (e: any) => { 
        let tempPower = props.power;
        let affTrait = e.target.value;
        tempPower.affectedTrait = affTrait;        
        setAffectedTrait(affTrait);
        props.onChange(tempPower);
    }

    return(<>
        <div className={`affect_trait`}>
            <b>RESISTIDO POR...:</b>
            <div>
                <select 
                defaultValue={defense}
                className   ={`affect_trait__trait ${!(defense) && 'affect__invalid'}`}
                onChange    ={changeResistedDefense} 
                >
                    <option value={""} disabled={true}>-Resistido por...-</option>
                    <option value="Fortitude">Fortitude</option>
                    <option value="Vontade">Vontade</option>
                </select>
            </div>
            <b>AFETA...:</b>
            <input 
            type        = {"text"}
            placeholder = {"Descrição..."}
            value       = {affectedTrait}
            className   ={`affect_trait__select ${!(affectedTrait) && 'affect__invalid'}`}
            onChange    = {(e: any) => setAffectedTrait(e.target.value)}
            onBlur      = {changeAffectedTrait}
            />
        </div>
    </>);
}