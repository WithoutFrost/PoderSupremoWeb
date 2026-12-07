import { ReactElement, useEffect, useState } from "react";
import Modal from "../../../../Components/Modals/Modal";
import { handleResizeBigger } from "../../../../Utils/Export/PDF/Utils/ScaleUtils";

interface SeeBiggerProps {
    modalTitle: string;
    characterSheet: ReactElement;
}

export default function SeeBiggerSheet({ modalTitle, characterSheet }: SeeBiggerProps): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    useEffect(() => {
        
        // Adicionamos o listener de resize
        window.addEventListener('resize', handleResizeBigger);
        
        // Limpamos o listener quando o componente desmonta
        return () => { window.removeEventListener('resize', handleResizeBigger); };
    }, []);

    // Não adiantou colocar no mount.
    useEffect(() => { fixScale(); });

    const fixScale = () => {
        let parent = document.getElementById('panel__sheet_modal') as HTMLElement;
        let child = parent?.querySelector('.character-sheet') as HTMLElement;
        
        if (parent && child) {
            let parentWidth = parent.offsetWidth;
            let scaleValue = parentWidth / 830; // 100 é a largura original do filho; 850 dá direitinho
            child.style.transform = `scale(${scaleValue})`;
            child.style.transformOrigin = `top left`;
        }
    }

    return <>
    <Modal show={showModal} title={modalTitle} onClose={() => setShow(false)} closeButton={true}>
        <div id={'panel__sheet_modal'}>
            <>{characterSheet}</>
        </div>
    </Modal>
    <button onClick={() => setShow(true)}> Ver Maior </button>
    </>;
}