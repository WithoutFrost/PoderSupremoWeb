import { useEffect, useState } from "react";
import RankButton from "../../../../../../Components/RankButton";
import './style.css';

interface Props {
    rank: number;
    min: any;
    max: any;
    unboundedStrength: boolean;
    blockMin: boolean;
    blockMax: boolean;
    strengthRank: number;
    onChange: (value: number) => void;
}

export default function StrEffect_PowerRank(props: Props) {
    const [rank, setRank] = useState<number>(props.rank);
    const [unboundedStrength, setUnboundStrength] = useState<boolean>(props.unboundedStrength);

    useEffect(() => { 
        setUnboundStrength(props.unboundedStrength); 
    }, [props.unboundedStrength]);

    const changeRank = (e: any) => {
        let newRank: number = Math.floor(Number(e.target.value));
        if(!unboundedStrength) {
            if(newRank < props.min) newRank = props.min;
            if(newRank > props.max && props.max !== -1) newRank = props.max;
            newRank = Math.floor(Math.min((newRank - props.strengthRank), 0));
        }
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
        <div className="power_rank__block align_center">
            {!unboundedStrength ?
            <div className="grid">
                <b>Força base</b>
                <span className="power_rank__total">{props.strengthRank}</span>
            </div>
            : <>
            <div className="grid">
                <b>Força base</b>
                <span className="power_rank__total">{props.strengthRank}</span>
            </div>
            <b>Grad.</b>
            <input
            type    = "number"
            min     = {props.min}
            value   = {rank}
            disabled= {!unboundedStrength}
            onChange= {(e: any) => setRank(Number(e.target.value))}
            onBlur  = {changeRank}
            className={"power_rank__input"}
            />
            </>}
            {unboundedStrength &&
            <div className="grid">
                <RankButton isPlus={true} blockTest={maxCheck()} changeUnit={changeUnit} />
                <RankButton isPlus={false} blockTest={minCheck()} changeUnit={changeUnit} />
            </div>}
        </div>
    </>);

}