import { ReactElement, useEffect, useState } from "react";
import { EffectOption } from "../../../../../../../Types/CharactersTraits/EffectOption";
import { PowerOptions } from "../../../../../../../Types/CharactersTraits/Power";
import { nameClamping } from "../../../../../../../Utils/StringUtils";
import { sortTraitList } from "../../../../../../../Utils/TraitRendering/TraitsRendering";

interface Props { optionList: EffectOption[] }

export default function ListOptions(props: Props): ReactElement {
    const [list, setList] = useState<EffectOption[]>(sortTraitList(props.optionList));

    useEffect(() => { setList(sortTraitList(props.optionList)); }, [props]);

    return <>
    <div className="listedPower__content">
        {list.map( (elem: EffectOption) => 
        <div className="listed_option" key={elem.id}>
            {nameClamping(elem.name, 30)}
            {" "}
            {(elem.traitText) && <>({nameClamping(elem.traitText, 20)})</>}
            {elem.rank !== 1 && <>{" "}{(elem.rank)}</>}
            <span className="floatR">Opção de Poder.</span>
        </div>)}
    </div>
    </>;
}