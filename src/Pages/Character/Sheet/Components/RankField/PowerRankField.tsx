import { useEffect, useState } from "react";
import RankButton from "../../../../../Components/RankButton";
import './style.css';

type rankProps = {
    rank: number,
    min: any,
    max: any,
    blockMin?: boolean,
    blockMax?: boolean,
    strRank?: number,
    isStrBased?: boolean,
    changeStrBased?: any,
    onChange: any,
}

export default function PowerRankField(props: rankProps) {
    const [rank, setRank] = useState<number>(props.rank);
    const [strRank] = useState<number>((props.strRank ? props.strRank : 0));
    const [strengthBased, setStrBased] = useState<boolean>((props.isStrBased ? props.isStrBased : false));

    useEffect(() => { 
        setStrBased((props.isStrBased ? props.isStrBased : false)); 
    }, [props]);

    const changeRank = (e: any) => {
        let newRank: number = Math.floor(Number(e.target.value));
        if(newRank < props.min) newRank = props.min;
        if(newRank > props.max && props.max !== -1) newRank = props.max;
        setRank(newRank);
        props.onChange(newRank);
    }

    function changeUnit(val: number) {
        let newRank = rank + val;
        setRank(newRank);
        props.onChange(newRank);
    }

    function minCheck(): boolean { 
        return (rank <= props.min) || (props.blockMin ? props.blockMin : false); 
    }
    
    function maxCheck(): boolean { 
        return (rank === props.max) || (props.blockMax ? props.blockMax : false); 
    }

    return(<>
        <div className="power_rank__block">
            <b>Grad.</b>
            <input
            type    = "number"
            min     = {props.min}
            value   = {rank}
            onChange={(e: any) => setRank(Number(e.target.value))}
            onBlur  = {changeRank}
            className={"power_rank__input"}
            />
            
            {strengthBased && 
            <section className="grid_display">
                <span className="fs_secondary"><b>+Força</b></span>
                <span className="power_rank__total">{rank + strRank}</span>
            </section>}

            <section className="grid_display">
                <RankButton isPlus={true}   blockTest={maxCheck()} changeUnit={changeUnit} />
                <RankButton isPlus={false}  blockTest={minCheck()} changeUnit={changeUnit} />
            </section>
        </div>
    </>);

}