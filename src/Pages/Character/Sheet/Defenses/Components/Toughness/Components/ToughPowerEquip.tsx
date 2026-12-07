import { ReactElement } from "react";

interface Props {
    rank: number;
}

export default function ToughPowerEquip(props: Props): ReactElement {
    return <>
    <section className="grid_display">
        <span data-tip={"Poderes ou Equipamentos"}><b>PODERES/EQUIP.</b></span>
        <span className="toughness__values">{props.rank}</span>
    </section>
    </>
}