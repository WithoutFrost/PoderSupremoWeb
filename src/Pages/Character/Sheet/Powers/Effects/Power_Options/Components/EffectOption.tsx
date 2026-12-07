import { ReactElement, useState } from "react";
import { EffectOption } from "../../../../../../../Types/CharactersTraits/EffectOption";
import { optionBenefits } from "../../../../../../../Utils/TraitRendering/TraitsRendering";
import RankField from "../../../../Components/RankField/RankField";
import './style.css';

interface Props {
    option: EffectOption;
    onChange: any;
}

export default function EffectOptionComponent(props: Props) {
    const [rank, setRank] = useState<number>(props.option.rank);
    const [trait, setTrait] = useState<string>(props.option.traitText);
    const [benefits, setBenefits] = useState<string>(optionBenefits(props.option.id, props.option.rank));
    const noBenefits: boolean = (optionBenefits(props.option.id, props.option.rank).length === 0);

    /**
     * Altera o valor da graduação da opção de efeito.
     * @param {any} e = e de Evento. Input de Número.
    */
    const changeRank = (_newRank: number) => {
        let tempOption: EffectOption = props.option;
        tempOption.rank = _newRank;
        setRank(tempOption.rank);
        setBenefits(optionBenefits(tempOption.id, tempOption.rank));
        props.onChange(tempOption);
    }

    /**
     * Altera o texto da Opção de Efeito.
     * @param {any} e - e de Evento. Input de Texto da Opção de Efeito.
    */
    const changeTraitText = (e: any) => {
        let trait: string = e.target.value;
        let tempOption: EffectOption = props.option;
        tempOption.traitText = trait;
        setTrait(trait);
        props.onChange(tempOption);
    }

    /**
     * Retorna o corpo do Efeito de Poder conforme suas informações.
    */
    function effectOptionSections(): ReactElement {
        if(props.option.ranked && props.option.hasTrait) {
            return(<>
                <input 
                type        = "text" 
                value       = {trait}
                onBlur      = {changeTraitText}
                onChange    = {(e:any) => setTrait(e.target.value)}
                className   = {`default_rank__input ${noBenefits && 'grid_span2'}`}
                />
                <RankField 
                min     = {props.option.id === 500703 ? 2 : 1}
                max     = {props.option.maxRank}
                rank    = {rank}
                onChange= {changeRank}
                />
                {(!noBenefits) && <span className="effectOption_benefits"> {benefits} </span>}
            </>);
        }
        else if(!props.option.ranked && props.option.hasTrait) {
            return(<>
                {(!noBenefits) ? 
                <>
                <input 
                type        = "text" 
                value       = {trait}
                onBlur      = {changeTraitText}
                onChange    = {(e:any) => setTrait(e.target.value)}
                className   = {"default_rank__input"}
                />
                <div className="effectOption_benefits grid_span2">
                    {benefits}
                </div>
                </>
                : <>
                <input 
                type        = "text" 
                value       = {trait}
                onBlur      = {changeTraitText}
                onChange    = {(e:any) => setTrait(e.target.value)}
                className   = {"default_rank__input grid_span3"}
                />
                </>}
                
            </>);
        }
        else if(props.option.ranked && !props.option.hasTrait) {
            return(<>
                <RankField 
                min     = {props.option.id === 500703 ? 2 : 1}
                max     = {props.option.maxRank}
                rank    = {rank}
                onChange= {changeRank}
                />
                <span className="effectOption_benefits grid_span2">
                    {benefits}
                </span>
            </>);
        }
        else return(<>
        <span className="effectOption_benefits grid_span3">
            {benefits}
        </span>
        </>);
        
    }

    return <>{effectOptionSections()}</>;

}