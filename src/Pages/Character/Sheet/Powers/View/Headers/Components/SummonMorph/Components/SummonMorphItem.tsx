import './style.css';
import { ReactElement, useState } from "react";
import Character from "../../../../../../../../../Types/Character";

interface Props {
    character: Character;
    changeName: (name: string, id: number) => void;
    moveOnList: (id: number, direction: boolean) => void;
    blockUp: (id: number) => boolean;
    blockDown: (id: number) => boolean;
    showDeletion: boolean;
    deleteCharacter: (id: number) => void;
}

export default function SummonMorphItem(props: Props): ReactElement {
    const [name, setName] = useState<string>(props.character.name);

    return <>
    <div className="summon_morph__character">
        <span>• {props.character.name}</span>
        <button 
        disabled= {props.blockUp(props.character.id)} 
        onClick = {() => props.moveOnList(props.character.id, true)}
        >
            ↑
        </button>
        <button 
        disabled= {props.blockDown(props.character.id)} 
        onClick = {() => props.moveOnList(props.character.id, false)}
        >
            ↓
        </button>
        {props.showDeletion && 
        <button onClick={() => props.deleteCharacter(props.character.id)}>X</button>}
        <div className='grid_span3'>
            <input 
            type        = {'text'} 
            className   = {'summon_morph__naming'}
            value       = {name}
            onChange    = {(e: any) => setName(e.target.value)}
            onBlur      = {(e: any) => props.changeName(e.target.value, props.character.id)}
            />
            <span className='summon_morph__subtitle'>Renomeie o personagem</span>
        </div>
    </div>
    </>;
}