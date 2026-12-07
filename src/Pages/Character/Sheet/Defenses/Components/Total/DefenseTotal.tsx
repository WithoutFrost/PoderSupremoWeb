import { ReactElement, useEffect, useState } from "react";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import RankButton from "../../../../../../Components/RankButton";
import Defense from "../../../../../../Types/CharactersTraits/Defense";

interface Props {
    defense: Defense;
    baseRank: number;
    abilityRanks: number;
    enhancedRanks: number;
    abilityNull: boolean;
    isImmune: boolean;
    changeRank: (value: number) => void;
}

export default function DefenseTotalComponent(props: Props): ReactElement {
    const [baseRank, setBaseRank] = useState<number>(props.baseRank);
    const [abilityRanks, setAbilityRanks] = useState<number>(props.abilityRanks);
    const [enhancedRank, setEnhancedRank] = useState<number>(props.enhancedRanks);
    const [total, setTotal] = useState<number>(getTotal());    
    const [isImmune, setImmune] = useState<boolean>(props.isImmune);
    const [isNull, setIsNull] = useState<boolean>(props.abilityNull);

    useEffect(() => {
        setBaseRank(props.baseRank);
        setAbilityRanks(props.abilityRanks);
        setEnhancedRank(props.enhancedRanks);
        setTotal(getTotal());
        setImmune(props.isImmune);
        setIsNull(props.abilityNull);
    }, [props]);

    function getTotal(): number { 
        return props.baseRank + props.abilityRanks + props.enhancedRanks; 
    }

    // *************************
    // Funções do Componente
    // *************************
    const changeRank = (unit: number) => {
        let newRank: number = baseRank + unit;
        // setTotal(newRank + min);
        props.changeRank(newRank);
    }

    /**
     * Altera manualmente o valor total
     * @param {any} e e de Evento. Input de Número.
    **/
    const changeTotal = (e: any) => {
        let newRank: number;
        let min: number = (enhancedRank + abilityRanks);

        let value: number = Number(e.target.value);
        // Se for menor que o mínimo, fica o mínimo.
        if(value < min) newRank = 0;
        else {
            newRank = value - min;
            if(newRank < 0) newRank = 0;
        }
        
        // setTotal(min + newRank);
        props.changeRank(newRank);
    }

    function defenseTotalRendering(): ReactElement {
        if(isImmune) { 
            return <span className='defense_comp__totalText'> Imune </span>;
        }
        else if(isNull && abilityRanks === -5) {
            return <span className='defense_comp__totalText'> Nulo </span>; 
        }

        return <>
            <input 
            type        = "number"
            value       = {total}
            onChange    = {(e: any) => setTotal(Number(e.target.value))}
            onBlur      = {changeTotal}
            className   = {"defense_comp__totalInput"}
            data-class  = {"def_toolTipText"}
            data-tip    = {`Graduação ${baseRank} + Habilidade ${abilityRanks} + 
            Valor Aumentado ${enhancedRank} = Total ${total}`}
            />
            <div className="grid_display">
                <RankButton 
                isPlus      = {true} 
                blockTest   = {isNull} 
                changeUnit  = {changeRank} 
                />
                <RankButton 
                isPlus      = {false} 
                blockTest   = {baseRank === 0} 
                changeUnit  = {changeRank} 
                />
            </div>
        </>;
    }

    return <>
    <section className='defense_comp__body__section'>
        <span>Total</span>
        <div className='defense-body__section__rankInput'>
            {defenseTotalRendering()}
        </div>
    </section>
    </>;
}