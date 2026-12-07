import { ReactElement } from "react";
import { Power } from "../../../../../../../Types/CharactersTraits/Power";
import EffectDescriptionModal from "../../../Components/Effect_Description_Modal/EffectDescriptionModal";
import { PowerConfigOpts } from "./PowerConfigOpts";
import { PowerTitle } from "./PowerTitle";

interface Props {
    power: Power;
    storePower: any;
}

export default function TitleHeader(props: Props): ReactElement {
    return <>
        <PowerConfigOpts power={props.power} storePower={props.storePower} />
        <div className="grid_display">
            <EffectDescriptionModal effectID={props.power.effectID} />
            <PowerTitle power={props.power} onChange={props.storePower} />
        </div>
    </>;
}