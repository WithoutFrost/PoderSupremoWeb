import { ReactElement, useEffect, useState } from "react";
import RankButton from "../../../../../../Components/RankButton";
import EnhancedDefense from "../Enhanced/EnhancedDefenseComp";
import './style.css';

interface Props {
    rank: number;
    enhanced: number;
    isImmune: boolean;
    isNull: boolean;
    changeRank: (value: number) => void
}

export default function DefenseRankComponent(props: Props): ReactElement {
    const [rank, setRank] = useState<number>(props.rank);
    const [enhanced, setEnhanced] = useState<number>(props.enhanced);

    useEffect(() => { 
        setRank(props.rank);
        setEnhanced(props.enhanced);
    }, [props]);

    const changeRank = (unit: number) => {
        let value: number = rank + unit;
        props.changeRank(value);
    }

    const changeRankManual = (e: any) => {
        let value: number = Number(e.target.value);
        props.changeRank(value);
    }

    return <>
    <section className='defense_comp__body__section'>
        <span>Graduação</span>
        <div className='defense-body__section__rankInput'>
            <input 
            type        = {"number"}
            min         = {0}
            value       = {rank}
            onChange    = {(e: any) => setRank(Number(e.target.value))}
            onBlur      = {changeRankManual}
            className   = {"defense_comp__totalInput"}
            disabled    = {props.isImmune}
            />

            <section className="grid_display">
                <RankButton 
                isPlus      = {true} 
                blockTest   = {props.isNull || props.isImmune}
                changeUnit  = {changeRank} 
                />
                <RankButton 
                isPlus      = {false} 
                blockTest   = {rank === 0 || props.isImmune}
                changeUnit  = {changeRank} 
                />
            </section>

        </div>
        {(enhanced !== 0) && <>
        <EnhancedDefense baseRank={rank} enhancedRank={enhanced} />
        </>}
    </section>
    </>
}