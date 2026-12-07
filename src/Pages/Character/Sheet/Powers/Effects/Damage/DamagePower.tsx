import { useEffect, useState } from "react";
import { Damage } from "../../../../../../Types/CharactersTraits/Power";
import { PowerTotal } from "../../View/PowerTotal";
import PowerRankField from "../../../Components/RankField/PowerRankField";
import ReactTooltip from "react-tooltip";
import DamageHeaderComp from "./Components/DamageHeader";
import PowerHitBonusDisplay from "../../Components/PowerHitDisplay/PowerHitBonus";
import './style.css';

type powerProps = {
    power: Damage,
    strength: number,
    storePower: any,
    onDelete: any,
}

export default function DamagePowerComponent(props: powerProps){
    const [powerRank, setRank] = useState<number>(props.power.rank);
    const [strengthBased, setStrengthBased] = useState<boolean>(props.power.strengthBased);
    const [strengthRank] = useState<number>(props.strength);

    useEffect(() => { setStrengthBased(props.power.strengthBased); }, [props])

    /**
     * Incrementa ou decrementa a graduação do Efeito.
     * @param {number} rank - Incremento ou decremento.
    **/
    const changeRank = (val: number) => {
        let tempPower = props.power;
        tempPower.rank = val;
        setRank(tempPower.rank);
        props.storePower(tempPower);
    }

    function minCheck(): boolean { return (powerRank <= 1); }
    function maxCheck(): boolean { return false; }

    return(<>
        <DamageHeaderComp 
        power   ={props.power} 
        onChange={props.storePower} 
        />

        <div className="power_rank__container">
            <PowerRankField
            min     = {1} 
            max     = {props.power.maxRank} 
            rank    = {powerRank}
            blockMax= {maxCheck()}
            blockMin= {minCheck()}
            strRank = {strengthRank}
            isStrBased= {strengthBased}
            changeStrBased={setStrengthBased}
            onChange= {changeRank} 
            />
            <PowerHitBonusDisplay power={props.power} />
            <PowerTotal power={props.power} />
        </div>
        {/** Espaçamento */}
        <div className="grid_span3" />
        <ReactTooltip />
    </>);
}