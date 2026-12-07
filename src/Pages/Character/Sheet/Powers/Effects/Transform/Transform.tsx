import { useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

type powerProps = {
    power: Power,
    onChange: any,
}

export default function TransformComponent (props: powerProps) {
    const [baseCost, setBaseCost] = useState<number>(props.power.baseCost);
    const [affectedMaterial, setAffectedMaterial] = useState<string>(props.power.affectedTrait);
    const [previousMaterial, setPreviousMaterial] = useState<string>(props.power.affectedTrait);

    const changeBaseCost = (e: any) => {
        let tempPower: Power = props.power;
        tempPower.baseCost = Number(e.target.value);

        if(tempPower.baseCost === 5) setAffectedMaterial("Qualquer coisa em qualquer coisa");
        else setAffectedMaterial(previousMaterial);
        setBaseCost(tempPower.baseCost);   
        props.onChange(tempPower);
    }

    const changeAffectedMaterial = (e: any) => { 
        let tempPower: Power = props.power;
        let selectedMaterialOption = e.target.value;
        setPreviousMaterial(selectedMaterialOption);
        setAffectedMaterial(selectedMaterialOption);
        props.onChange(tempPower);
    }

    return(<>
        <section className="transform__block">
            <div><strong>MATERIAL(IS)</strong>:</div>
            <div>
                <select onChange={changeBaseCost} defaultValue={baseCost}>
                    <option value={0} defaultValue={0} disabled={true}>-Selecione um tipo-</option>
                    <option value={2}>1 Coisa {">"} 1 Coisa (2 pp/grad.)</option>
                    <option value={3}>1 Coisa {">"} Amplo (3 pp/grad.)</option>
                    <option value={3}>Amplo {">"} 1 Coisa (3 pp/grad.)</option>
                    <option value={4}>Amplo {">"} Amplo (4 pp/grad.)</option>
                    <option value={5}>Qualquer coisa (5 pp/grad.)</option>
                </select>
            </div>
            {(baseCost < 5) ? 
            <div>
                <input 
                type    = {"text"}
                style   = {{width: "100%"}}
                placeholder="Campo de atuação..."
                value   = {affectedMaterial}
                onChange= {(e: any) => setAffectedMaterial(e.target.value)}
                onBlur  = {changeAffectedMaterial}
                />
            </div>
            : <><div /></>}
        </section>
    </>);
}