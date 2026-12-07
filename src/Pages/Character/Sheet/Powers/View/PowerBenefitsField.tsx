import { useEffect, useState } from "react";
import { Power } from "../../../../../Types/CharactersTraits/Power";
import { powerBenefits } from "../../../../../Utils/TraitRendering/TraitsRendering";
import './style.css';

type powerProps = { power: Power }

export default function PowerBenefitsField(props: powerProps) {
    const [powerBenefitText, setPowerBenefits] = useState<string>(powerBenefits(props.power));

    // Atualiza o texto 
    useEffect(() => { setPowerBenefits(powerBenefits(props.power)); }, [props]);   

    /**
     * Muda o texto com os benefícios
     * @returns {{ __html: string; }}
    */
    function powerBenefit(): { __html: string; } { return {__html: powerBenefitText}; }

    if(powerBenefitText.length === 0) { return <div className="grid_span5" />}

    return(<>
        <div className="benefits_block grid_span5">
            <b>BENEFÍCIOS:</b> {" "}
            <span dangerouslySetInnerHTML={powerBenefit()} />
        </div>
    </>);
}