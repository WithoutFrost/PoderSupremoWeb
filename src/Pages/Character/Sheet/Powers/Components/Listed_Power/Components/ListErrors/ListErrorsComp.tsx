import { ReactElement } from "react";
import TraitError from "../../../../../../../../Types/CharactersTraits/TraitError";
import './style.css';

interface Props {
    list: TraitError[];
}

export default function ListErrorsComp(props: Props): ReactElement {
    const list: TraitError[] =  props.list;

    function listDisplay(): string {
        let displayText: string = '';
        for(let item of list) {
            displayText += `<p>`;
            displayText += item.description;
            displayText += `</p>`;
        }
        return displayText;
    }

    return <>
    <span 
    className   = {`listed_error_item`}
    data-tip    = {listDisplay()}
    data-html   = {true}
    data-class  = {'warning-tooltip'}
    >
        {list.length} Erros
    </span>
    </>
}