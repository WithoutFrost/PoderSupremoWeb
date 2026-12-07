import { useState } from "react";
import RankButton from "../../../../../../Components/RankButton";
import './style.css';

type rankProps = {
    rank: number,
    min: any,
    max: any,
    onChange: any
    
}

export default function ModMultipleMinion(props: rankProps) {
    const [rank, setRank] = useState<number>(props.rank);

    /**
     * Altera o valor de graduação, uma unidade por vez.
     * @param {number} val - Incremento ou Decremento de graduação.
     */
    function changeUnit(val: number) {
        let newRank = rank + val;
        setRank(newRank);
        props.onChange(newRank);
    }

    function minCheck(): boolean { return (rank <= props.min); }
    function maxCheck(): boolean { return (rank === props.max); }
    
    return(<>
        <fieldset className="rank_field__block">
            <RankButton isPlus={false} blockTest={minCheck()} changeUnit={() => changeUnit(-2)} />
            {" "}
            <input 
            type    = {'number'}
            value   = {Math.ceil(rank/2)}
            disabled= {true}
            style   = {{MozAppearance: 'textfield'}}
            className={"default_rank__input multipleMinion"}
            />
            {" "}
            <RankButton isPlus={true} blockTest={maxCheck()} changeUnit={() => changeUnit(+2)} />
        </fieldset>
    </>);

}