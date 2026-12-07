import { useEffect, useState } from 'react';
import Character from '../../../Types/Character';
import GalleryPanel from './Panels/Personal/GalleryPanel';
import ColorPickerPage from './pages/ColorPicker';
import SeeBiggerSheet from './pages/SeeBiggerSheet';
import { handleResizePanel } from '../../../Utils/Export/PDF/Utils/ScaleUtils';
import SidePanelCharacterSheet from './components/SidePanelCharacterSheet';
import './style.css';

type Props = {
    pageIndex: number;
    character: Character;
    storeGallery: any;
};

export default function SidePanel(props: Props){
    const [localCharacter, setCharacter] = useState<Character>(props.character);
    const [charSheet, setSheet] = useState<boolean>(true);
    const [sheetFormat, setFormat] = useState<number>(0);

    useEffect(() => { setCharacter(props.character); }, [props.character]);

    // Resize da Ficha.
    useEffect(() => {
        // Adicionamos o listener de resize
        window.addEventListener('resize', handleResizePanel);

        // Limpamos o listener quando o componente desmonta
        return () => { window.removeEventListener('resize', handleResizePanel); };
    }, []);

    useEffect(() => { handleResizePanel() });

    /**
     * Armazena a galeria do personagem.
     * @param {string[]} gallery - Caminho de Galeria.
    **/
    const storeGallery = (gallery: string[]) => {
        props.storeGallery(gallery);
    }
    
    return(<>
        <div className="panel-grid">
            <header id="panel__header">
                {!charSheet 
                ? <>
                    <button onClick={() => setSheet(false)} disabled> Exibindo Galeria </button>
                    {/* <span>Galeria</span> */}
                    <button onClick={() => setSheet(true)}> Ver/Editar Ficha </button>
                </>
                : <>
                    <button onClick={() => setSheet(false)}> Voltar para Galeria </button>
                    <div className='grid grid_column'>
                        <SeeBiggerSheet modalTitle={localCharacter.name} 
                        characterSheet={<SidePanelCharacterSheet character={localCharacter} format={sheetFormat} />}
                        />
                        <ColorPickerPage />
                        <select value={sheetFormat} onChange= {(e: any) => setFormat(Number(e.target.value))}>
                            <option value={1}>Formato 1</option>
                            <option value={2}>Formato PdM</option>
                        </select>
                    </div>
                </>}
            </header>

            <section id="sidePanel__body">
                <div id="resume-body">
                    {charSheet 
                    ? <><SidePanelCharacterSheet character={localCharacter} format={sheetFormat} /></> 
                    : <>{<GalleryPanel gallery={props.character.gallery} onChange={storeGallery} />}</>}
                </div>
            </section>
        </div>
    </>);
}