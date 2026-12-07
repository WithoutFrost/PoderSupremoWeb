import { ReactElement, useState } from "react";
import Modal from "../../../../../../../../Components/Modals/Modal";
import DefaultIMG from '../../../../../../../../Media/Icones/Gallery/full-screen--default.png';
import HoverIMG from '../../../../../../../../Media/Icones/Gallery/full-screen--hover.png';
import './style.css';

interface Props { imgURL: string; }

export default function SeeBiggerBT(props: Props): ReactElement {
    const [show, setShow] = useState<boolean>(false);
    const [img, setIMG] = useState(DefaultIMG);
    const imgURL: string = props.imgURL;
    
    
    return <>
    <Modal title="Imagem da Galeria" show={show} onClose={() => setShow(false)}>
        <div className="img_modal__container">
            <img alt="Imagem da galeria" src={imgURL} />
        </div>
    </Modal>
    <button 
    title   ='Ver maior' 
    onClick ={() => setShow(true)}
    className="img_fieldBT"
    onMouseOver = {() => setIMG(HoverIMG)}
    onMouseOut  = {() => setIMG(DefaultIMG)} 
    >
        <img src={img} alt='Ver maior' />
    </button>
    </>;
}