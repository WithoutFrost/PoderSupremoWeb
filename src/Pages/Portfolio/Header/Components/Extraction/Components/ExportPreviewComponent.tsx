import { ReactElement, useEffect } from "react";
import Character from "../../../../../../Types/Character";
import { findExtraCharacters } from "../../../../../../Utils/FindInCharacter/FindTrait";
import { PSDefaultSheet } from "../../../../../../Utils/Export/PDF/PSSheetDefault/PSDefaultSheet";
import NPCSheet from "../../../../../../Utils/Export/PDF/SimpleNPC/PdMSheet";
import { handleResizeExport, scaleExportPanel } from "../../../../../../Utils/Export/PDF/Utils/ScaleUtils";

interface sheetPDFPreviewProps {
    characters: Character[];
    displayType: number;
}

export default function ExportPreviewComponent(props: sheetPDFPreviewProps): ReactElement {

    useEffect(() => {
        // Adicionamos o listener de resize
        window.addEventListener('resize', handleResizeExport);
        
        // Limpamos o listener quando o componente desmonta
        return () => { window.removeEventListener('resize', handleResizeExport); };
    }, []);

    // Não adiantou colocar no mount.
    useEffect(() => { scaleExportPanel(); });
    
    function displaySheet(displayChar: Character): ReactElement {
        let charList: Character[] = [displayChar];
        charList = charList.concat(findExtraCharacters(displayChar));

        switch(props.displayType) {
            default: 
            case 71:
            return <>{charList.map(character => <><PSDefaultSheet {...character} /></>)}</>;
            case 72:
            return <>{charList.map(character => <><NPCSheet {...character} /></>)}</>;
        }
    }

    return <>
    <div id="sheets_preview">
        {props.characters.map(elem => <div>{displaySheet(elem)} </div>)}
    </div>
    </>;
}