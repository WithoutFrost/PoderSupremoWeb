import { ReactElement, useEffect, useState } from "react";
import Modal from "../../Components/Modals/Modal";
import './style.css';

import { ipcRenderer } from '../../Utils/WebBridge';

export default function CreditsModal(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-credits', handler);
        return () => ipcRenderer.off('show-credits', handler);
    }, []);

    if(!showModal) return <></>;

    return <Modal
    title   = {"Poder Supremo - Créditos"}
    show    ={showModal}
    onClose= {() => setShow(false) }
    >
    <div id="credits_modal">
        <p>Aplicação desenvolvida por Bernardo da Silva Rego, com trabalho de design de Janaína Nunes da Silva.</p>
        <p>Agradecimentos especiais ao professor João Ricardo Bittencourt, qual as orientações e acompanhamento foram criticamente necessárias para o projeto. Possivelmente, este projeto não existiria sem sua atenção e suas instruções.</p>
        <p>Agradecimentos a Matheus Dubin, por apresentar as ferramentas que fizeram possíveis a concepção deste projeto.</p>
        <p>Grandes agradecimentos aos nossos testers: </p>
        <ul>
            <li>Beatriz Araújo</li>
            <li>Germano César</li>
            <li>Thiago Miani</li>
            <li>Vinícius Marvulle</li>
        </ul>
        <p><b>Ferramentas</b></p>
        <ul>
            <li>Desenvolvido completamente com Typescript.</li>
            <li>React</li>
            <ul>
                <li style={{listStyleType: 'none'}}>Com as ferramentas:</li>
                <li>react-router</li>
                <li>react-tooltip</li>
                <li>React-Toastify</li>
            </ul>
            <li>Electron.</li>
            <li>js-beautify, para extração em textos HTML.</li>
            <ul>
                <li>Disponível em <a href="https://github.com/beautify-web/js-beautify" rel="noreferrer">GitHub</a></li>
                <li><b>Licença</b>: <a href="https://github.com/beautify-web/js-beautify/blob/main/LICENSE" rel="noreferrer">Link</a></li>
            </ul>
        </ul>
    </div>
    </Modal>;
}