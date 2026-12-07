import { useState } from "react";
import { useDisplayContext } from "../../../../../../../Components/Context/CharacterDisplayProvider";
import TraitEnhancement from "../../../../../../../Types/CharactersTraits/TraitEnhancement";
import { findEnhancedTrait } from "../../../../../../../Utils/FindInCharacter/FindEnhancements";
import { getTraitTotal } from "../../../../../../../Utils/FindInCharacter/FindTrait";
import RankField from "../../../../Components/RankField/RankField";

import './style.css';

interface Props {
    trait: TraitEnhancement;
    onChange: (traitSelection: TraitEnhancement) => void;
    onDelete: (traitSelection: TraitEnhancement) => void;
    traitList: any[];
}

export default function TraitSelection(props: Props) {
    const { character } = useDisplayContext();
    const [traitRank, setTraitRank] = useState<number>(props.trait.rank);
    const [selectedTrait, setSelectedTrait] = useState<number>(props.trait.affectedTraitID);
    const [total, setTotal] = useState<number>(findEnhancedTrait(selectedTrait, character));


    // Muda a Característica que está sendo aumentada.
    function changeTrait(traitID: number, selectedTrait: any){
        let traitName: string = selectedTrait.text;
        let tempTrait: TraitEnhancement = props.trait;
        tempTrait.traitName = traitName;
        tempTrait.affectedTraitID = traitID;

        setSelectedTrait(traitID);
        setTotal(findEnhancedTrait(traitID, character));

        props.onChange(tempTrait);
    }

    const changeRankManual = (newRank: number) => {
        let tempTrait: TraitEnhancement = props.trait;
        tempTrait.rank = newRank;
        
        setTraitRank(newRank);
        setTotal(findEnhancedTrait(selectedTrait, character));
        props.onChange(tempTrait);
    }

    const deleteTrait = () => { props.onDelete(props.trait); }

    return(<>
        <div className="trait_selection">
            <select 
            key         = {props.trait.id} 
            defaultValue= {selectedTrait} 
            className   = {"w_100"}
            onChange    = {(e: any) => changeTrait(Number(e.target.value), e.target.options[e.target.selectedIndex])}
            >
                <option value={-1}>-Selecione uma Característica-</option>
                {props.traitList.map(
                    (elem: any, index: number) => 
                    <option key={index +"-"+ elem.id} value={elem.id}>
                        {elem.name}
                    </option>
                )}
            </select>
            <RankField
            min     = {-100} 
            max     = {(selectedTrait === 2003) ? 0 : Number.POSITIVE_INFINITY}
            rank    = {traitRank} 
            onChange= {changeRankManual} 
            />
            <div className={`trait_selection__total ${selectedTrait === -1 && 'vis_hidden'}`}>
                <span>Total: {total}</span>
            </div>
            <button className="dangerButton" onClick={deleteTrait}>X</button>
        </div>
    </>);
}