import { ReactElement, useState } from "react";
import { Modifier } from "../../../../../../../Types/CharactersTraits/Modifier";

type modProps = {
    modifier: Modifier,
    hasPartial: boolean,
    onChange: any
}

export default function ModTraitComponent(props: modProps): ReactElement {
    const [modTrait, setModTrait] = useState<string>(props.modifier.traitText);

    function changeModTrait(trait: string) {
        let tempMod: Modifier = props.modifier;
        tempMod.traitText = trait;
        props.onChange(tempMod);
    }

    return <>
        <input 
        type     = "text"
        value    = {modTrait}
        onChange = {(e: any) => setModTrait(e.target.value)}
        onBlur   = {(e: any) => changeModTrait(e.target.value)}
        className= {"modifier_block__trait"}
        style    = {{gridColumn: `${props.hasPartial ? '' : 'span 2'}`}}
        />
    </>;
}