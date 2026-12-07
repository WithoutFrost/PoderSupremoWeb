import { ReactElement } from "react";
import { SheetStyles } from "../../../../../Types/SheetTypes";
import { DefenseData } from "../../Utils/Types/CharacterDataTypes";

interface PSSRenderProps {
    defense: DefenseData;
    styles: SheetStyles;
}

export default function PSSDefenseRender(props: PSSRenderProps): ReactElement {

    return <div className={`grid ${props.defense.id === 2003 ? 'grid_span2' : ''}`}>
        <header style={props.styles.headerSec}>
            {props.defense.name}
        </header>
        <div style={props.styles.bodyPri} className="body-block">
            {props.defense.totalText}
        </div>
    </div>;
}