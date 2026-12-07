import { useEffect, useState } from "react";
import RankButton from "../../../../../Components/RankButton";
import './style.css';

type rankProps = {
    rank: number,
    min: any,
    max: any,
    blockMin?: boolean,
    blockMax?: boolean,
    onChange: any,
}

export default function RankField(props: rankProps) {
    const [rank, setRank] = useState<number>(props.rank);

    useEffect(() => { setRank(props.rank); }, [props.rank]);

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
        <fieldset className="rank_field__block">
            <RankButton isPlus={false} blockTest={minCheck()} changeUnit={changeUnit} />
            {" "}
            <input
            type  = "number"
            min   = {props.min}
            value = {rank}
            onChange={(e: any) => setRank(Number(e.target.value))}
            onBlur  = {changeRank}
            className={"default_rank__input"}
            />
            {" "}
            <RankButton isPlus={true} blockTest={maxCheck()} changeUnit={changeUnit} />
        </fieldset>
    </>);

}