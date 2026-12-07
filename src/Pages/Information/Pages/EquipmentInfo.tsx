import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function EquipmentInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-equipment-info', handler);
        return () => ipcRenderer.off('show-equipment-info', handler);
    }, []);

    return <>
    <Modal title="Equipamentos" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Além de seus dispositivos incríveis (criados com Poderes), os personagens muitas vezes também podem usar equipamentos mundanos — coisas comuns, encontradas no mundo real —, ferramentas comuns, celulares, carros, etc. Esses itens são chamados de equipamento para diferenciá-los de dispositivos.</p>
            
            <h2>Dispositivos vs Equipamentos</h2>
            <p>Às vezes, a linha entre dispositivos (poderes Removíveis) e equipamento (tecnologia mundana) pode ser difícil de discernir. As diferenças primárias são: dispositivos são parte das características de um personagem. Concedem efeitos além das capacidades de equipamento normal, e só se perdem ou são levados de maneira temporária. Caso um item seja integral ao conceito ou habilidades de um personagem, provavelmente trate-se um dispositivo.</p>
            <p>Equipamento, por outro lado, é limitado e trata-se de coisas “comuns”, que podem ser roubadas ou até mesmo destruídas com impunidade, e meramente suplementam as características de um personagem. O equipamento não concede “poderes” per se (embora conceda certos efeitos). Aqui vão alguns exemplos de dispositivos versus equipamento.</p>
            <ul>
                <li>Um traje de batalha de alta tecnologia. <b>Dispositivo</b>.</li>
                <li>Uma espada ou outra arma de combate corpo-a-corpo mundana. <b>Equipamento</b>.</li>
                <li>O poder de conjurar armas do nada. Essas armas nunca ficam sem munição e desaparecem quando roubadas do usuário, que pode conjurar outra arma como uma ação livre. <b>Nenhum dos dois</b>. Isso é apenas um descritor para vários efeitos de poder de ataque. Uma vez que as "armas" não podem ser realmente roubadas, não são dispositivos nem equipamento.</li>
                <li>Uma capa que permite que o personagem plane nas correntes de ar. <b>Equipamento</b>.</li>
                <li>Um comunicador instalado em sua fantasia. <b>Equipamento</b>.</li>
                <li>O personagem tem um implante cibernético que permite que ele "ouça" ondas de rádio. <b>Nenhum dos dois</b>. Embora tenha um descritor tecnológico, o implante não pode ser removido sem cirurgia, então não é nem um dispositivo, nem um equipamento. O mesmo se aplica a dispositivos como garras biônicas ou outros implantes.</li>
            </ul>
            <p>A decisão final se um item específico é um dispositivo ou um equipamento (ou se não é nenhum dos dois) fica a cargo do mestre, dependendo da natureza da série e dos personagem.</p>
        </div>
    </Modal>
    </>;
}
