import { ReactElement } from "react";

interface Props {
    isNull: boolean;
    rank: number;
}

export default function ToughAbility(props: Props): ReactElement {
    return <>
    <section className="grid_display">
        <span><b>VIGOR</b></span>
        <span className="toughness__values">
            {(props.isNull) 
            ? <span className="defense_comp__nullText">Nulo</span> 
            : <>{props.rank}</>}
        </span>
    </section>
    </>
}