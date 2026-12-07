import { ReactElement, useEffect, useState } from "react";
import { Modifier } from "../../../../../../../Types/CharactersTraits/Modifier";
import { Power } from "../../../../../../../Types/CharactersTraits/Power";
import showParcial from "../../../../../../../Utils/CharacterTreatment/ModifierTreatment";
import { getBaseRank } from "../../../../../../../Utils/TraitRendering/PowerRendering";
import RankField from "../../../../Components/RankField/RankField";
import './style.css';

interface Props {
    modifier: Modifier;
    power: Power;
    onChange: any;
}

export default function ModPartial(props: Props): ReactElement {
    const show: boolean = !(props.modifier.flat && showParcial(props.modifier.id));
    
    const [powerRank, setPowerRank] = useState<number>(getBaseRank(props.power));
    const [modParcial, setModParcial] = useState<number>(props.modifier.parcial);

    useEffect(() => {
        let _powerRank: number = getBaseRank(props.power);
        setPowerRank(_powerRank);
        if(_powerRank - props.modifier.parcial < 0) {
            props.modifier.parcial = _powerRank;
            setModParcial(_powerRank);
        }
        else setModParcial(props.modifier.parcial);
    }, [props]);

    /**
     * Muda a graduação Parcial
     * @param {number} val - Quantidade de graduações que contém o modificador.
    **/
     const changePartialRank = (val: number) => {
        let tempMod = props.modifier;
        tempMod.parcial = ((powerRank - val) < 0) ? 0 : (powerRank - val);
        setModParcial(tempMod.parcial);
        props.onChange(tempMod);
    }

    if(!show) return <></>;
    return <>
    <div 
    className={`mod_block__partial_ranks ${!((powerRank - modParcial) >= powerRank) && 'partial__uneven'}`}
    >
        <RankField 
        min     = {0} 
        max     = {powerRank} 
        rank    = {powerRank - modParcial} 
        blockMax= {(powerRank - modParcial) >= powerRank}
        onChange= {changePartialRank} 
        />
    </div>
    </>;
}