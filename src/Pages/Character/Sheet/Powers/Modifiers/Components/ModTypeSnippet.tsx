
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import plusN from '../../../../../../Media/Icones/PlusMinus/plus-n.png';
import plusH from '../../../../../../Media/Icones/PlusMinus/plus-h.png';
import minusN from '../../../../../../Media/Icones/PlusMinus/minus-n.png';
import minusH from '../../../../../../Media/Icones/PlusMinus/minus-h.png';
import './style.css';
import { useState } from "react";
import ReactTooltip from "react-tooltip";

type modProps = { modifier: Modifier }

export default function ModTypeSnippet(props: modProps) {
    const isExtra: boolean = (props.modifier.extra);
    const isFlat: boolean = (props.modifier.flat);

    const [iconIMG, setIcon] = useState(isExtra ? plusN : minusN);

    const hoverIn   = () => { setIcon(isExtra ? plusH : minusH); }
    const hoverOut  = () => { setIcon(isExtra ? plusN : minusN); }

    function tooltipText(): string {
        let definitionTxt: string = isExtra 
        ? `Este é um Extra, que melhora o poder e aumenta o custo. +${props.modifier.rank}`
        : `Este é uma Falha, que enfraquece o poder e reembolsa pontos. -${props.modifier.rank}`;
        let typeModTxt: string = `${(isFlat) ? 'fixo' : 'por graduação'}`;
        return `${definitionTxt} ${typeModTxt}`;
    }

    return (<>
        <span 
        className   = "mod_type__icon"
        data-class  = {'def_toolTipText'} 
        data-tip    = {tooltipText()} 
        onMouseOver = {hoverIn}
        onMouseOut  = {hoverOut}
        >
            <img src={iconIMG} /> 
        </span>
        <ReactTooltip />
    </>);
}