import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { totalPowerHitBonusByID } from "../../../../../../Utils/FindInCharacter/FindBonus";
import { containsModifier } from "../../../../../../Utils/FindInCharacter/FindPower";
import { getPowerLevel } from "../../../../../../Utils/NPCCalculation";
import './style.css';

interface Props {
    power: Power
}

export default function PowerHitBonusDisplay(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const hitBonus: number = totalPowerHitBonusByID(props.power.id, character);
    const powerLevel: number = getPowerLevel(character);
    const [range, setRange] = useState<number>(props.power.rangeID);
    const [isArea, setIsArea] = useState<boolean>(containsModifier(props.power, 10010))
    
    useEffect(() => { 
        setRange(props.power.rangeID);
        setIsArea(containsModifier(props.power, 10010));
    }, [props]);

    if(range > 3 || range < 1) return <></>;
    
    return <>
    <div className="power_hit_bonus__display">
        {(range === 3 || isArea) ? <>
        <span
        data-tip    = {`Graduação Máxima para o Poder: ${(powerLevel)}`}
        data-class  = {'def_toolTipText'}
        >
            <b>{isArea ? 'Área' : 'Percepção'} • Máx. Grad.:</b> {(powerLevel)}
        </span>
        </>
        : <>
        <span
        data-tip    ={`Graduação Máxima para o Poder: ${(powerLevel * 2 - hitBonus)})`}
        data-class  = {'def_toolTipText'}
        >
            <b>Bônus Acerto: </b> {(hitBonus > -1) ? <>+{hitBonus}</> : <>{hitBonus}</>}
        </span>
        </>}
    </div>
    <ReactTooltip />
    </>;
}