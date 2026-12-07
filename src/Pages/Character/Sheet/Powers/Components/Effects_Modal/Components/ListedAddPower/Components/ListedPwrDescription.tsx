import { ReactElement } from "react";
import { Effect } from "../../../../../../../../../Types/CharactersTraits/Effect";
import { Power } from "../../../../../../../../../Types/CharactersTraits/Power";
import { findEffect } from "../../../../../../../../../Utils/FindInCharacter/FindPower";
import { effectNameFilter } from "../../../../../../../../../Utils/StringUtils";

interface Props {
    effect_power: (Effect|Power);
    type: number;
}

export default function ListedDescription(props: Props): ReactElement {
    let effect: Effect;
    let power: Power;

    switch(props.type) {
        default: return <></>;
        // Efeito
        case 0: 
            effect = props.effect_power as Effect;
        return <>{effect.shortDescription && <>{effect.shortDescription}</>}</>
        // Poder Normal
        case 1: 
            power = props.effect_power as Power;
            effect = findEffect(power.effectID)!;
        return <>{effect && <><b>Efeito:</b> {effectNameFilter(effect.name)}</>}</>
        // Poder Copiado
        case 2: 
            power = props.effect_power as Power;
            effect = findEffect(power.effectID)!;
        return <>{effect && <><b>Poder Copiado:</b> {effectNameFilter(effect.name)}</>}</>;
    }
}