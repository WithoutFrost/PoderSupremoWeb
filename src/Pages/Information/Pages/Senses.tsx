import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function SensesInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-senses-info', handler);
        return () => ipcRenderer.off('show-senses-info', handler);
    }, []);

    return <>
    <Modal title="Sentidos" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Em Mutantes e Malfeitores, os sentidos são divididos em tipos, usados como descritores de efeitos sensoriais. Aqui vão as características de sentidos humanos normais, para você modificá-las com as opções do efeito Sentidos.</p>

            <p><b>Audição</b></p>
            <hr />
            <p>A audição normal é à distância (com um modificador de –1/3 metros), aguçada (capaz de pegar detalhes como diferenças de tom) e radial (capaz de pegar sons vindo de qualquer direção). A audição normal não é acurada.</p>

            <p><b>Mental</b></p>
            <hr />
            <p>Em termos de Mutantes e Malfeitores, o "sexto sentido" ou o tipo sentido mental, é bastante rudimentar em humanos normais, em essência limitado a interações com a perícia Intuição e com a consciência de efeitos mentais usados diretamente em você. Assim, seu alcance é perto e não tem nenhuma das qualidades de Sentido.</p>

            <p><b>Olfato</b></p>
            <hr />
            <p>Os sentidos olfativos humanos, que juntam faro e paladar para propósitos de descritores, são bastante limitados. Os sentidos olfativos humanos normais não são nem aguçados nem acurados. O sentido de faro é radial, no entanto, capaz de captar cheiros vindos de qualquer direção. Seu "alcance" é limitado, entretanto, em efeito apenas para perto, exceto no caso de cheiros especialmente fortes.</p>

            <p><b>Tato</b></p>
            <hr />
            <p>O sentido normal de toque tem, por definição, alcance perto. Ele é acurado (uma vez que você sabe a localização de tudo o que possa tocar) e radial (uma vez que você pode sentir coisas com qualquer parte de seu corpo).</p>

            <p><b>Visão</b></p>
            <hr />
            <p>Visão normal é à distância (com um modificador de –1/3 metros), aguçada (capaz de distinguir detalhes finos) e acurada (capaz de precisar a localização de coisas).</p>
        </div>
    </Modal>
    </>;
}