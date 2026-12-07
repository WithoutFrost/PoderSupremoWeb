import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";

import './style.css';

type filterProps = { 
    text: string, 
    placeholder?: string,
    changeText: any
}

export default function FilterHeader(props: filterProps): ReactElement {
    const [filterText, setText] = useState<string>(props.text);

    useEffect(() => { props.changeText(filterText); }, [filterText]);

    return <>
        <header className='filter-field'>
            <input 
            type        = "text" 
            value       = {filterText}
            placeholder = {`${props.placeholder ? props.placeholder : "Buscar..."}`}
            onChange    = {(e: any) => setText(e.target.value)}
            />

            <button 
            data-tip    = {'Limpar Filtro'} 
            data-class  = {'def_toolTipText'} 
            className   = "dangerButton"
            onClick     = {() => setText("")} 
            >
                X
            </button>
        </header>
        <ReactTooltip />
    </>;
}