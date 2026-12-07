import { ReactElement } from "react";

interface Props {
    rank: number;
}

export default function ToughAdvantages(props: Props): ReactElement {
    return <>
    <section className="grid_display">
        <span><b>VANTAGENS</b></span>
        <span className="toughness__values">{props.rank}</span>
    </section>
    </>
}