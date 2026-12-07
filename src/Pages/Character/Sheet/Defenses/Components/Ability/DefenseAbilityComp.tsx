import { ReactElement, useEffect, useState } from "react";

interface Props {
    rank: number;
    abiName: string;
}

export default function DefenseAbilityComponent(props: Props): ReactElement {
    const [rank, setRank] = useState<number>(props.rank);

    useEffect(() => { setRank(props.rank); }, [props]);

    return <>
    <div className='defense_comp__body__section'>
        <span>Habilidade</span>
        <span className='defense_comp__abilityRank'>
            {rank}
        </span>
        <span>{props.abiName}</span>
    </div>
    </>;
}