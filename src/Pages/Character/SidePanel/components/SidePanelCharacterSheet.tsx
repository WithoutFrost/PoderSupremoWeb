import { ReactElement } from "react";
import Character from "../../../../Types/Character";
import { PSDefaultSheet } from "../../../../Utils/Export/PDF/PSSheetDefault/PSDefaultSheet";
import NPCSheet from "../../../../Utils/Export/PDF/SimpleNPC/PdMSheet";
import CardSheetFormat from "../../../../Utils/Export/PDF/Card_Gio/CardSheetFormat";

type SidePanelCharacterSheetProps = {
    character: Character;
    format: number
}

export default function SidePanelCharacterSheet(props: SidePanelCharacterSheetProps): ReactElement {

    switch(props.format) {
        default: 
        case 1: return <PSDefaultSheet  {...props.character} />;
        case 2: return <NPCSheet        {...props.character} />;
        case 3: return <CardSheetFormat character = {props.character} />;
    }

}