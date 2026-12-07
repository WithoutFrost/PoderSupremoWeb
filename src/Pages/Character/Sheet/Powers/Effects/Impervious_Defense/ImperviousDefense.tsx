import { useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

type powerProps = {
    power: Power,
    onChange: any,
}

export default function ImperviousDefenseComponent (props: powerProps) {
    const [affectedDefense, setAffectedDefense] = useState<string>(props.power.affectedTrait);

    /**
     * Altera a Defesa qual está sendo afetada.
     * @param {any} e - e de evento. Input de Texto.
    */
    const changeAffectedDefense = (e: any) => { 
        let affectedDefense = e.target.value;
        let tempPower = props.power;
        tempPower.affectedTrait = affectedDefense;
        setAffectedDefense(affectedDefense);
        props.onChange(tempPower);
    }
    
    return(<>
        <section className="impervious_defense__block">
            <div><strong>DEFESA</strong>:</div>
            <div>
                <select onChange={changeAffectedDefense} defaultValue={affectedDefense}>
                    <option value={""} disabled={true}>-Selecione uma Defesa-</option>
                    <option value={"Esquiva"}>Esquiva</option>
                    <option value={"Aparar"}>Aparar</option>
                    <option value={"Resistência"}>Resistência</option>
                    <option value={"Fortitude"}>Fortitude</option>
                    <option value={"Vontade"}>Vontade</option>
                </select>
            </div>
        </section>
    </>);
}