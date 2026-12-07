import { ReactElement } from "react";
import { ListedModifier } from "../../../../../../Types/CharactersTraits/Modifier";
import './style.css';

interface Props {
    mod: ListedModifier;
    isInvalid: boolean;
    exclusive: boolean;
    contains: boolean;
    addMod: (modId: number) => void;
    mouseOver: (modId: number) => void;
    removeMod?: any;
}

export default function ListedModButton(props: Props): ReactElement {
    const mod: ListedModifier = props.mod;

    /**
     * Adiciona modificador, mas apenas se for Válido.
    */
    const addMod = (): void => { 
        if(!props.isInvalid && !props.contains) props.addMod(mod.id); 
    }
    
    function testExclusive(): string {
        if(props.contains) return 'includedMod';
        if(props.exclusive) return 'exclusiveMod';
        if(mod.extra) return "extraMod";
        return 'flawMod';
    }

    /**
     * Invoco 
     * @returns 
    */
    function testValidity(): string {
        if(props.isInvalid) return 'invalidedListedMod';
        return '';
    }

    return <>
    <button 
    className   = {`mod_button__block ${testExclusive()} ${testValidity()}`} 
    onClick     = {addMod} 
    onMouseOver = {() => props.mouseOver(mod.id)}
    >
        <div className="mod_button__header">
            <div className="modType__block"> {mod.extra ? <>+</>:<>-</>} </div>
            <div> <span className="mod_button__title">{mod.name}</span> </div>
            <div>
                <span className="mod__cost_field">
                    {mod.id === 10088 ? <>1 - 3/grad.</>
                    : <>
                    {mod.rank}
                    {!(mod.maxRank <= 1) && <>-{mod.maxRank}</>}
                    {" "}{mod.flat ? <>fixo</>:<>/grad.</>}
                    </>}
                </span>
            </div>
        </div>
        <div>
            <span className="mod_button__description" style={{display: 'grid'}}>
                <span>{props.exclusive && <>Este modificador é exclusivo do efeito.</>}</span>
                {props.contains && <>
                    <div className="mod_button__remove">O poder já tem esse Modificador.</div></>}
            </span>
        </div>
    </button>
    </>;
}