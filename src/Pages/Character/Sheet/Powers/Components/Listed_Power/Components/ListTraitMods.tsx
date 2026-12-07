import { ReactElement, useEffect, useState } from "react";
import { useDisplayContext } from "../../../../../../../Components/Context/CharacterDisplayProvider";
import Trait from "../../../../../../../Types/CharactersTraits/Trait";
import TraitEnhancement from "../../../../../../../Types/CharactersTraits/TraitEnhancement";
import { findTraitByID } from "../../../../../../../Utils/FindInCharacter/FindTrait";
import { nameClamping } from "../../../../../../../Utils/StringUtils";

interface Props { 
    enhancements: TraitEnhancement[];
    advCount: number;
}

export default function ListTraitModifications(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const [list, setList] = useState<TraitEnhancement[]>(props.enhancements);
    const [advCount, setAdvCount] = useState<number>(props.advCount);

    useEffect(() => { 
        setList(props.enhancements); 
        setAdvCount(props.advCount);
    }, [props]);

    function traitName(traitID: number): string { 
        let trait: (Trait|undefined) = findTraitByID(traitID, character);
        if(!trait) return 'Indefinido';
        return trait.name;
    }

    return <>
    <div className="listedPower__content">
        {list.map( (elem: TraitEnhancement) => 
        <div className="listed_trait" key={elem.id}>
            {nameClamping(traitName(elem.affectedTraitID), 30)} {(elem.rank)}
            <span className="floatR">Característica Aumentada.</span>
        </div>)}
        {advCount > 0 && <div className="listed_trait">{advCount} Vantagem(ns)</div>}
    </div>
    </>;
}