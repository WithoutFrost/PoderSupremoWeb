import { ReactElement, useState } from "react";
import { Damage } from "../../../../../../../Types/CharactersTraits/Power";
import EffectDescriptionModal from "../../../Components/Effect_Description_Modal/EffectDescriptionModal";
import { PowerConfigOpts } from "../../../View/Headers/Components/PowerConfigOpts";
import PowerParameters from "../../../View/PowerParameters";
import DamageStrengthBased from "./DamageStrengthBased";

interface Props {
    power: Damage;
    onChange: (power: Damage) => void;
}

export default function DamageHeaderComp(props: Props): ReactElement {
    const [name, setName] = useState<string>(props.power.name);
    const [strengthBased, setStrengthBased] = useState<boolean>(props.power.strengthBased);

    const changeName = (e: any): void => {
        let newName = e.target.value;
        let tempPower: Damage = props.power;
        if(newName.length === 0) newName = 'Dano';
        tempPower.name = newName;
        // setName(_newName);
        props.onChange(tempPower);
    }

    const changeStrengthBased = (state: boolean) => {
        let tempPower: Damage = props.power;
        tempPower.strengthBased = state;
        // setName(_newName);
        setStrengthBased(state);
        props.onChange(tempPower);
    }

    return <>
    <header className="damage_header">
        <div> <EffectDescriptionModal effectID={props.power.effectID} /> </div>
        <section>
            <input 
            type      = "text"
            className = {"power__title_input"}
            value     = {name} 
            onChange  = {(e: any) => setName(e.target.value)}
            onBlur    = {changeName}
            />
            <PowerConfigOpts power={props.power} storePower={props.onChange} />
        </section>

        <div> <PowerParameters power={props.power} />  </div>

        <DamageStrengthBased strengthBased={strengthBased} onChange={changeStrengthBased} />
    </header>
    </>;
}