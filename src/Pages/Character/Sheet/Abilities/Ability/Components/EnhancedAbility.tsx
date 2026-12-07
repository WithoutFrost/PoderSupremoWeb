import { ReactElement, useEffect, useState } from "react";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import { Ability } from "../../../../../../Types/CharactersTraits/Ability";
import * as FindIn from '../../../../../../Utils/FindInCharacter/FindEnhancements';
import './style.css';

interface Props {
    ability: Ability;
    rank: number;
}

export default function EnhancedAbilityDisplay(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const ability: Ability = props.ability;
    const abilityID: number = ability.id;
    const [rank, setRank] = useState<number>(props.rank);

    const enhancedRank: number = enhancedRankValue();

    useEffect(() => { setRank(props.rank); }, [props.rank]);

    function enhancedRankValue(): number {
        let isVigor: boolean = ability.id === 1002;
        if(isVigor) {
            if(ability.isNull) return FindIn.findEnhancements(abilityID, character)
            else return FindIn.findEnhancements(abilityID, character) + FindIn.getGrowthShrinkRanksByTrait(abilityID, character.powers);
        }
        return FindIn.findEnhancements(abilityID, character) + FindIn.getGrowthShrinkRanksByTrait(abilityID, character.powers);
    }

    if(enhancedRank === 0) { return <></> }

    return <>
    <section className="grid_span2">
        <span 
        className='ability__enhanced_ranks' 
        data-tip ={`Graduação ${rank} + Aumentado ${enhancedRank} = Total ${rank + enhancedRank}`}
        data-class={'def_toolTipText'}
        >
            {rank + enhancedRank}
        </span>
    </section>
    </>;
}