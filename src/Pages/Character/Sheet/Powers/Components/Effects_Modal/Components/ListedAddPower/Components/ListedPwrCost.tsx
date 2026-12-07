import { ReactElement } from "react";
import { Effect } from "../../../../../../../../../Types/CharactersTraits/Effect";
import { Power } from "../../../../../../../../../Types/CharactersTraits/Power";
import { listedPowerCostPerRank, powerCostPerRankMax } from "../../../../../../../../../Utils/TraitRendering/PowerRendering";

interface Props {
    effect_power: (Effect|Power);
    type: number;
}

export default function ListedCost(props: Props): ReactElement {
    // Efeito
    if(props.type === 0) {
        let effect: Effect = props.effect_power as Effect;
        return <>{powerCostPerRankMax(effect.id)}</>;
    }
    else {
        let power: Power = props.effect_power as Power;
        return <>{listedPowerCostPerRank(power)}</>;
    }
}