import { ReactElement, useEffect, useState } from "react";
import Character from "../../../../../Types/Character";
import { ExportImportSelec } from "../../../../../Types/ExportImportSelec";
import { getPowerLevel } from "../../../../../Utils/NPCCalculation";
import { nameClamping } from "../../../../../Utils/StringUtils";
import './style.css';

interface Props { 
    import: ExportImportSelec;
    updateSelection: any;
}

export default function ExportImportField(props: Props): ReactElement {
    const [character] = useState<Character>(props.import.character);
    const [selected, setSelected] = useState<boolean>(props.import.isSelected);

    useEffect(() => { setSelected(props.import.isSelected); }, [props]);

    return(<>
        <div className="export_import__listed_character">
            <input 
            type    ={'checkbox'} 
            checked ={selected} 
            onChange={() => props.updateSelection({
                character: props.import.character, isSelected: !selected
            })} 
            />
            <span onClick={() => props.updateSelection({
                character: props.import.character, isSelected: !selected})
            }>
                {nameClamping(character.name, 22)} (NP {getPowerLevel(character)})
            </span>
        </div>
    </>);
}