import { ReactElement } from "react";
import { SheetStyles } from "../../../../../Types/SheetTypes";
import { AbilityData } from "../../Utils/Types/CharacterDataTypes";

type AbilityProps = {
    ability: AbilityData;
    styles: SheetStyles;
}

export default function PSSAbilityRender(props: AbilityProps): ReactElement {
    const ability = props.ability;

    return <>
    <div>
        <header style={props.styles.headerSec}>
            <b>{ability.abrev}</b>
        </header>
        <div style={props.styles.bodyPri} className="body-block">
            {(ability.isNull) ? <>-</> : <>{ability.rank}</>}
            {(ability.total !== ability.rank) && <>/{ability.total}</>}
        </div>
    </div>
    </>;
}