import { ReactElement } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import PowerDescription from "./Components/Description/PowerDescription";
import DescriptorsComponent from "./Components/Descriptors/Descriptors";
import './style.css';

type powerProps = {
    power: Power,
    onChange: any
}

export default function PowerDescriptorsModal(props: powerProps): ReactElement {
    return <>
    <div className="descriptors__container">
        <div className="power_element__sectionTitles"> <strong>Descritores:</strong> </div>
        <DescriptorsComponent power={props.power} onChange={props.onChange} />
        <div className="power_element__sectionTitles"> <strong>Descrição:</strong> </div>
        <PowerDescription power={props.power} onChange={props.onChange} />
    </div>
    </>;
}