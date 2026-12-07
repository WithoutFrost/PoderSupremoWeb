import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import './style.css';

interface Props {
    baseRank: number;
    enhancedRank: number;
}

export default function EnhancedDefense(props: Props): ReactElement {
    const [rank, setRank] = useState<number>(props.baseRank);
    const [enhancedRank, setEnhancedRank] = useState<number>(props.enhancedRank);

    useEffect(() => {
        setRank(props.baseRank);
        setEnhancedRank(props.enhancedRank);
    }, [props]);

    return <>
    <section>
        <span 
        className='defense__enhanced_ranks' 
        data-tip ={`Graduação ${rank} + Aumentado ${enhancedRank} = Total ${rank + enhancedRank}`}
        data-class={'def_toolTipText'}
        >
            {rank + enhancedRank}
        </span>
    </section>
    <ReactTooltip />
    </>;
}