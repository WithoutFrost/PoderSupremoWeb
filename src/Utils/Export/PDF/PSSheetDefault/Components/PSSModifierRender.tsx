import { ReactElement } from "react";
import { ModifierData } from "../../Utils/Types/CharacterDataTypes";

interface ModifierDataProps {
    modifier: ModifierData;
    isExtra: boolean;
    isFlat: boolean;
}

export default function PSSModifierRender(props: ModifierDataProps): ReactElement {
    const modifier = props.modifier;

    return <>
    {modifier.name} <>{(props.isExtra) ? <>+{modifier.rank}</> : <>-{modifier.rank}</>}{!(props.isFlat) && <>/grad</>}</>
    {modifier.hasTrait && <> [{modifier.traitText}]</>}
    </>;
}