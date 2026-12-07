import { ReactElement } from "react";
import Defense from "../../../../../../Types/CharactersTraits/Defense";
import './style.css';

interface Props { defense: Defense }

export default function DefenseHeaderComponent(props: Props): ReactElement {
    return <>
    <header 
    data-tip    = {props.defense.description} 
    data-class  = {'def_toolTipText'}
    data-html   = {true}
    className   = {'defense_comp__header'}
    >
        {props.defense.name}
    </header>
    </>;
}