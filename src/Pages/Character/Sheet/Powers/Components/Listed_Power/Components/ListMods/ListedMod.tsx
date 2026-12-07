import { ReactElement } from "react";
import { Modifier } from "../../../../../../../../Types/CharactersTraits/Modifier";
import './style.css';

interface Props {
    list: Modifier[];
    type: string;
    indexType: number;
}

export default function ListedPowerMods(props: Props): ReactElement {
    const list: Modifier[] =  props.list;

    function modType(): string {
        let indexType: number = props.indexType;
        switch(indexType) {
            default: return '';
            case 1: return ' --flat';
            case 2: return ' --extra';
            case 3: return ' --flaw';
        }
    }

    function listDisplay(): string {
        if(list.length === 0) return '';
        let displayText: string = '';
        displayText += `<p><b>${props.type}:</b></p>`;
        for(let item of list) {
            displayText += `<p>${item.extra ? '+' : '-'}`;
            displayText += item.name;
            displayText += (item.rank > 1) ? ` ${item.rank}` : '';
            displayText += (item.hasTrait && item.traitText.length > 0) ? ` (${item.traitText})` : '';
            displayText += `</p>`;
        }
        return displayText;
    }

    return <>
    <span 
    className={`listed_mod_item${modType()}`}
    data-tip ={listDisplay()}
    data-html={true}
    data-class={'listed_mods_tooltip'}
    >
        {props.type} {list.length}
    </span>
    </>
}