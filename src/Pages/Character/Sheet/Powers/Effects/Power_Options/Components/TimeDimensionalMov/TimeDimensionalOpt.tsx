import { useState } from 'react';
import { EffectOption } from '../../../../../../../../Types/CharactersTraits/EffectOption';
import RankField from '../../../../../Components/RankField/RankField';
import OptionDescriptionModal from '../OptionDescriptionModal';
import './style.css';

interface Props {
    option: EffectOption;
    type: string;
    onChange: any;
}

export default function TimeDimensionalOpt(props: Props) {
    const option: EffectOption = props.option;
    const [rank, setRank] = useState<number>(props.option.rank);
    const [trait, setTrait] = useState<string>(props.option.traitText);
    const [showTrait, setShow]= useState<boolean>((option.rank === 1));
    const [beforeTrait, setBefore] = useState<string>(option.traitText);

    /**
     * Altera o valor da graduação da opção de efeito.
     * @param {any} e = e de Evento. Input de Número.
    */
    const changeRank = (newRank: number) => {
        let opt: EffectOption = props.option;;
        opt.rank = newRank;
        if(opt.rank === 3) {
            setBefore(opt.traitText);
            opt.traitText = `Qualquer ${props.type}`;
            setShow(false);
        }
        else {
            if(beforeTrait === `Qualquer ${props.type}`) opt.traitText = '';
            else opt.traitText = beforeTrait;
            setShow(true); 
        }

        props.onChange(opt);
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

    return <>
        <RankField 
        min     = {1}
        max     = {3}
        rank    = {rank}
        onChange= {changeRank}
        />
        {showTrait ? <>
        <input 
        type        = "text" 
        value       = {trait}
        onBlur      = {changeTraitText}
        onChange    = {(e:any) => setTrait(e.target.value)}
        className   = "default_rank__input grid_span2"
        />
        </>
        : <div className="option_timeDimensional__text grid_span2">{option.traitText}</div>}
    </>;

    

}