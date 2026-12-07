import { ReactElement, useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

interface Props {
    power: Power;
    onChange: any;
}

export default function FeatureDescription(props: Props): ReactElement {
    const [featDescription, setDescription] = useState<string>(props.power.affectedTrait);

    const changeDescription = (newDescription: string): void => {
        let tempPower: Power = props.power;
        tempPower.affectedTrait = newDescription;
        setDescription(newDescription);
        props.onChange(tempPower);
    }

    return <>
    <section className="feature__description">
        <div className={(featDescription !== '') ? '' : 'invalidCell'}>
            <span>Descrição:</span>
        </div>
        <textarea
        value   = {featDescription}
        onChange= {(e: any) => setDescription(e.target.value)}
        onBlur  = {(e: any) => changeDescription(e.target.value)}
        className= {(featDescription !== '') ? '' : 'invalidCell'}
        placeholder="Descritor..." 
        />
    </section>
    </>;
}