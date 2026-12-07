import { useEffect, useState } from "react";
import { PowerOptions } from "../../../../../../../Types/CharactersTraits/Power";
import { getBaseRank } from "../../../../../../../Utils/TraitRendering/PowerRendering";
import PowerRankField from "../../../../Components/RankField/PowerRankField";
import PowerHitBonusDisplay from "../../../Components/PowerHitDisplay/PowerHitBonus";
import PowerParameters from "../../PowerParameters";
import { PowerTotal } from "../../PowerTotal";
import TitleHeader from "../Components/TitleHeader";
import './style.css';

type powerProps = {
    power: PowerOptions;
    onStore: any;
}

export default function OptionsHeader(props: powerProps) {
    const [powerRank, setRank] = useState<number>(getBaseRank(props.power));
    const effectID: number = props.power.effectID;
    const [range, setRange] = useState<number>(props.power.rangeID);
    
    useEffect(() => { setRange(props.power.rangeID); }, [props]);

    useEffect(() => {
        if(effectID === 5003) props.power.baseCost = props.power.powerOptions.reduce((total, option) => {return total + option.rank}, 0);
        setRank(getBaseRank(props.power));
    }, [props]);

    /**
     * Altera a graduação do Poder, caso seja Ambiente.
     * @param {number} val - Novo valor de graduação.
    **/
    const changeRank = (val: number) => {
        let tempPower = props.power;
        tempPower.rank = val;
        setRank(val);
        props.onStore(tempPower);
    }

    return(<>
        <header className="power_header__title_block">
            <TitleHeader power={props.power} storePower={props.onStore} />
            <PowerParameters power={props.power} />
            {!(range > 3 || range < 1) && <PowerTotal power={props.power} />}
        </header>

        <div className="power_rank__container">
            {effectID === 5003 ? 
            <>
            <PowerRankField
            min     = {1} 
            max     = {props.power.maxRank} 
            rank    = {powerRank} 
            onChange= {changeRank} 
            />
            </>
            : <div className="static_powerRank_block">
                <div className="static_powerRank_block_items">
                    <b>Grad.</b>
                    <span className="power_rank__total">{powerRank}</span>
                </div>
                <PowerHitBonusDisplay power={props.power} />
            </div>}
            {(range > 3 || range < 1) && <PowerTotal power={props.power} />}
        </div>
    </>);
}