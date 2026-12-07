import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";
import { _ImperviousBenchmark } from "../../../Utils/Benchmarks";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function DefensesInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-defenses-info', handler);
        return () => ipcRenderer.off('show-defenses-info', handler);
    }, []);

    return <>
    <Modal title="Defesas" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Heróis enfrentam muitos perigos na sua linha de trabalho, de ataques de vilões ou armadilhas ou até controle mental. A defesa de um herói são habilidades usadas para evitar tais perigos, determinando a dificuldade afetar um herói com um ataque ou fazer um teste de salvamento contra eles. Cada defesa é baseada em uma certa habilidade, modificada pelas vantagens e poderes do herói.</p>
            <p>O valor-base das defesas são iguais a suas graduações nas habilidades associadas. Você pode aumentar suas defesas acima desses valores concedidos pelas suas habilidades gastando pontos de personagem: 1 ponto concede uma graduação adicional na defesa, até o limite impostos pelo nível de poder.</p>
            <div className="sucess_result__table white">
                <section>
                    <b>Grad. de Impenetrável</b>
                    <b>Bônus de Dano</b>
                </section>
                {_ImperviousBenchmark.map(
                (elem) => <React.Fragment key={elem[0]}>
                    <section>
                        <span>{elem[0]}</span>
                        <span>{elem[1]}</span>
                    </section>
                </React.Fragment>)}
            </div>
        </div>
    </Modal>
    </>;
}