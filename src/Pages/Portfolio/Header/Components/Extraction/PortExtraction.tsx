import { useEffect, useState } from "react";
import Modal from "../../../../../Components/Modals/Modal";
import Portfolio from "../../../../../Types/Portfolio";
import ExtractionWindow from "./ExtractionWindow";
import SaveIconH from '../../../../../Media/Icones/ExportImport/PS_SaveIcon-B.png';
import SaveIconN from '../../../../../Media/Icones/ExportImport/PS_SaveIcon-Y.png';

import './style.css';
import ReactTooltip from "react-tooltip";

import { ipcRenderer } from '../../../../../Utils/WebBridge';

type extractProps = { port: Portfolio }

export default function PortExtraction(props: extractProps) {
    const [port, setPort] = useState<Portfolio>(props.port);
    const [showModal, setModal] = useState<boolean>(false);
    const [saveIcon, setIcon] = useState(SaveIconN);

    const hoverIn   = () => { setIcon(SaveIconH); }
    const hoverOut  = () => { setIcon(SaveIconN); }

    /**
     * OnMount: Adiciono Listener para abrir o menu de export.
    */
    useEffect(() => {
        ipcRenderer.on('openWindow-export', (event: any, args: any) => {
            setModal(true);
        });
    }, [])

    useEffect(() => { setPort(props.port); }, [props.port]);

    return(<>
        <Modal title={"Salvar ou Extrair Personagem"} closeButton={true} show={showModal} 
        onClose={() => setModal(false)} >
            <ExtractionWindow port={port} />
        </Modal>
        <button 
        className   = "char_header__port_button"
        data-tip    = {"Salvar ou Exportar Ficha"}
        data-class  = {'def_toolTipText'}
        onClick     = {() => setModal(true)} 
        onMouseOver = {hoverIn}
        onMouseOut  = {hoverOut}
        >
            <img src={saveIcon} />
        </button>
        
        <ReactTooltip />
    </>);
}