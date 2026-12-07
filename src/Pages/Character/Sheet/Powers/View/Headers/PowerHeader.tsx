import { useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import PowerRankField from "../../../Components/RankField/PowerRankField";
import DefenseDisplay from "../../Components/Defense_Display/DefenseDisplay";
import PowerHitBonusDisplay from "../../Components/PowerHitDisplay/PowerHitBonus";
import PowerParameters from "../PowerParameters";
import { PowerTotal } from "../PowerTotal";
import TitleHeader from "./Components/TitleHeader";
import './style.css'; 

interface Props {
    power: Power;
    onStore: any;
}

export default function PowerHeader(props: Props) {
    const [powerRank, setRank] = useState<number>(props.power.rank);

    /**
     * Altera a graduação do Poder.
     * Geralmente recebido de outras funções.
     * @param {number} val - Novo valor de graduação.
    */
    const changeRank = (val: number) => {
        let tempPower = props.power;
        tempPower.rank = val;
        setRank(tempPower.rank);
        props.onStore(tempPower);
    }

    return(<>
        <header className="power_header__title_block">
            <TitleHeader power={props.power} storePower={props.onStore} />
            {props.power.effectID !== 5049 && <PowerParameters power={props.power} />}
            <PowerTotal power={props.power} />
        </header>
        <div className="power_rank__container">
            <PowerRankField
            min     = {1} 
            max     = {props.power.maxRank} 
            rank    = {powerRank} 
            onChange= {changeRank} 
            />
            <PowerHitBonusDisplay power={props.power} />
            <DefenseDisplay power={props.power} />
        </div>
    </>);
}