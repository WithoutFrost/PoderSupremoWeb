import { ReactElement } from "react";
import ReactTooltip from "react-tooltip";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { getTotalDefense, getTotalToughness } from "../../../../../../Utils/GetRanks/Defense";
import { getPowerLevel } from "../../../../../../Utils/NPCCalculation";

interface Props {
    power: Power
}

export default function DefenseDisplay(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const dodge: number = getTotalDefense(2001, character);
    const parry: number = getTotalDefense(2002, character);
    const powerLevel: number = getPowerLevel(character);

    if(props.power.effectID !== 5030) return <></>;
    
    return <>
    <div className="power_hit_bonus__display"
    data-tip = {`Esquiva ${dodge} • Aparar ${parry}`}
    data-class = {'def_toolTipText'}
    >
        <span>Resistência atual: {getTotalToughness(character)}</span> <br/> 
        {/* <span>Esquiva {dodge}</span> • <span>Aparar {parry}</span> <br/> */}
        <span>
            <b>Máx. Resistência:</b> {Math.min(((powerLevel * 2) - dodge), ((powerLevel * 2) - parry))}
        </span>
    </div>
    <ReactTooltip />
    </>;
}