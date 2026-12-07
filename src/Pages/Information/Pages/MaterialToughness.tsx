import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function MaterialToughness(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-materialToughness-info', handler);
        return () => ipcRenderer.off('show-materialToughness-info', handler);
    }, []);

    return <>
    <Modal title="Resistência de Materiais" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Objetos (alvos sem graduação de Vigor) sofrem dano de maneira semelhante a outros alvos. Resultados como tonto e abatido não têm efeito real em objetos inanimados, uma vez que eles não realizam ações. Construtos, capazes de agir, ficam tontos e abatidos normalmente (veja Construtos no capítulo Apetrechos & Equipamento).</p>
            <p>Objetos inanimados são indefesos por definição e, assim, estão sujeitos a ataques finais (veja a manobra Ataque Final): em essência, você pode escolher entre realizar seu ataque contra o objeto como um teste de rotina ou, caso você faça seu teste de ataque normalmente, ganhar um acerto crítico automático caso seu ataque acerte, com um bônus de +5 para o efeito.</p>
            <p>Atacar um objeto segurado ou vestido por outro personagem é uma ação quebrar (veja a manobra Quebrar). Caso a intenção de um atacante seja entortar, quebrar ou destruir um objeto, então dois graus de falha em um teste de Resistência resultam em uma quebra (como um buraco feito por um soco que atravessa o objeto), enquanto três ou mais graus de falha significam que o objeto foi destru- ído (esmigalhado, feito em pedaços, etc.). A graduação de Resistência de alguns materiais comuns é apresentada na tabela Resistência dos Materiais. As graduações listadas são para poucos centímetros (graduação de distância –7) de densidade do material: aplique +1 cada vez que dobrar a densidade ou uma penalidade de –1 cada vez que dividi-la pela metade. Assim, 50 centímetros de ferro têm Resistência 10. O Equipamento tem Resistência baseada no material de que é feito. Dispositivos têm uma Resistência básica igual ao total de pontos do dispositivo dividido por 5 (arredondado para baixo, mínimo 1).</p>

            {/* Tabela */}
            <div className='sucess_result__table white'>
                <section className="table__dark">
                    <div>Material</div>
                    <div>Resistência</div>
                </section>
                <section>
                    <div>Papel</div>
                    <div>0</div>
                </section>
                <section>
                    <div>Terra</div>
                    <div>0</div>
                </section>
                <section>
                    <div>Vidro</div>
                    <div>1</div>
                </section>
                <section>
                    <div>Gelo</div>
                    <div>1</div>
                </section>
                <section>
                    <div>Madeira</div>
                    <div>3</div>
                </section>
                <section>
                    <div>Pedra</div>
                    <div>5</div>
                </section>
                <section>
                    <div>Ferro</div>
                    <div>7</div>
                </section>
                <section>
                    <div>Concreto reforçado</div>
                    <div>8</div>
                </section>
                <section>
                    <div>Aço</div>
                    <div>9</div>
                </section>
                <section>
                    <div>Titânio</div>
                    <div>15</div>
                </section>
                <section>
                    <div>Superligas</div>
                    <div>20+</div>
                </section>
            </div>
        </div>
    </Modal>
    </>;
}