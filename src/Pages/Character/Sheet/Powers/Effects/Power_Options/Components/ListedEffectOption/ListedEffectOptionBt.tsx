import { ReactElement } from "react";
import { ListedEffectOption } from "../../../../../../../../Types/CharactersTraits/EffectOption";
import './style.css';

type modProps = {
    option: ListedEffectOption,
    isInvalid: boolean,
    contains: boolean,
    addOption: any,
    mouseOver: any
}

export default function ListedEffectOptionBt(props: modProps): ReactElement {
    const option: ListedEffectOption = props.option;

    /**
     * Adiciona a Opção, mas apenas se for Válido.
    */
    const addOption = (): void => { 
        if(!props.isInvalid && !props.contains) props.addOption(option.id); 
    }

    return <>
    <div 
    onClick     ={addOption} 
    onMouseOver ={() => props.mouseOver(option.id)}
    className   ={`opt_button__block${props.contains ? '--installed' : ''} ${props.isInvalid ? '--invalid' : ''}`}
    >
        <header className="opt_button__header">
            <div> <span className="opt_button__title">{option.name}</span> </div>
            <div>
                <span className="mod__cost_field">
                    {option.rank}/grad.
                </span>
            </div>
        </header>
        <section>
            <span className="opt_button__description grid_display">
                {props.contains && <>
                <div className="opt_button__remove">O poder já tem esse Opção.</div></>}
            </span>
        </section>
    </div>
    </>;
}