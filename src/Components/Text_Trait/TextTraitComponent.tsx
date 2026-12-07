import { useState } from 'react';
import TextTrait from '../../Types/CharactersTraits/TextTrait';
import './style.css'

type traitTextProps = {
    textTrait: TextTrait,
    onChange: any,
    onDelete: any,
    removable?: boolean
}

export default function TextTraitComponent(props: traitTextProps){
    const [traitText, setTraitText] = useState<string>(props.textTrait.text);

    const changeText = (e: any): void => {
        let _newText: string = e.target.value;
        if(_newText.length === 0) _newText = 'Digite algum texto...';
        let tempText: TextTrait = {...props.textTrait, text: _newText};
        setTraitText(_newText);
        props.onChange(tempText);
    }

    const RemoveTextTrait = () => { props.onDelete(props.textTrait.id) }

    return(
        <div className='textTrait'>
            <input 
            type    = {"text"}
            value   = {traitText} 
            onChange= {(e: any) => setTraitText(e.target.value)} 
            onBlur  = {changeText}
            />
            {props.removable && <button onClick={RemoveTextTrait} className='dangerButton'>X</button>}
        </div>
    );
}