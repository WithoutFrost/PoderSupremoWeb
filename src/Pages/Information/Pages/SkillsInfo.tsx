import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";
import { _ExtendedSkills } from "../../../Database/Skills";
import { _SkillBenchmark } from "../../../Utils/Benchmarks";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function SkillsInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-skills-info', handler);
        return () => ipcRenderer.off('show-skills-info', handler);
    }, []);

    return <>
    <Modal title="Perícias" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Perícias são habilidades aprendidas, uma combinação de treinamento (perícia) e talento natural (habilidade). Cada pericia tem um valor, usado como bônus na rolagem do dado quando usando a habilidade.</p>
            <p>Dê a seu herói graduações em perícias gastando pontos de personagem: 2 pontos de graduação por ponto de personagem. Graduações de perícia não precisam ser atribuídas a mesma perícia. Você pode dividi-los entre perícias diferentes. Personagens podem realizar algumas tarefas sem nenhum treinamento, usando talento puro (definido por suas habilidades), mas personagens especializados são muito melhores nelas. Esses com a combinação certa de perícias e vantagens podem se segurar contra os mais super-poderosos oponentes.</p>

            <h2>Descrições Extendidas</h2>
            {_ExtendedSkills.map((elem) => <details>
                <summary>{elem[0]}</summary>
                <div dangerouslySetInnerHTML={{__html: elem[1]}} />
            </details>)}

            <h2>Referências para Perícias</h2>
            <small>Não-oficial</small>
            <div className="sucess_result__table white">
                <section>
                    <b>Graduação</b>
                    <b>Referência</b>
                </section>
                {_SkillBenchmark.map((elem) => <React.Fragment key={elem[0]}>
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