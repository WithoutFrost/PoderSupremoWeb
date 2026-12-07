import { ReactElement, useEffect, useState } from "react";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { modifierTest } from "../../../../../../Utils/FindInCharacter/FindErrors";
import RankField from "../../../Components/RankField/RankField";
import ModTypeSnippet from "../Components/ModTypeSnippet";
import ModHeader from "./Components/ModHeader";
import ModTraitComponent from "./Components/ModTrait";

interface Props {
    modifier: Modifier;
    onStore: (mod: Modifier) => void;
    onDelete: (mod: Modifier) => void
}

export default function DimensionalModifier(props: Props): ReactElement {
    const modifier: Modifier = props.modifier;
    const [rank, setRank] = useState<number>(modifier.rank);
    const [showTrait, setShow]= useState<boolean>((modifier.rank < 3));
    const [beforeTrait, setBefore] = useState<string>(modifier.traitText);

    useEffect(() => { setRank(props.modifier.rank); }, [props]);

    const changeRank = (value: number) => {
        let mod: Modifier = modifier;
        mod.rank = value;
        if(mod.rank === 3) {
            setBefore(mod.traitText);
            mod.traitText = "Todas as Dimensões";
            setShow(false);
        }
        else {
            if(beforeTrait === 'Todas as Dimensões') mod.traitText = '';
            else mod.traitText = beforeTrait;
            setShow(true); 
        }
        props.onStore(mod);
    }

    /**
     * Confiro se tem erros no Modificador.
     * @returns {boolean}
    **/
     function hasErrors(): boolean {
        if(modifier.traitText.length === 0) return true;
        return false;
    }

    return <>
    <div className={`modifier_block ${hasErrors() ? 'invalidCell': ''}`}>
        <ModHeader modifier={modifier} />

        <RankField 
        min     = {1} 
        max     = {3} 
        rank    = {rank} 
        onChange= {changeRank} 
        />

        <div className="grid_span2">
            {showTrait ? <>
            <ModTraitComponent
            modifier    = {modifier} 
            hasPartial  = {false}
            onChange    = {props.onStore}
            />
            </>
            : <>
            <div className="modifier__max_rank_trait">{modifier.traitText}</div>
            </>}
        </div>

        <button 
        onClick     = {() => props.onDelete(modifier)} 
        className   = {"dangerButton"}
        data-tip    = {"Deletar Modificador"} 
        data-class  = {'def_toolTipText'}>
            X
        </button>
    </div>
    </>;
}