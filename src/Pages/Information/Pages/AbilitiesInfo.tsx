import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";
import { _AbilitiesBenchmark } from "../../../Utils/Benchmarks";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function AbilitiesInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-abilities-info', handler);
        return () => ipcRenderer.off('show-abilities-info', handler);
    }, []);

    return <>
    <Modal title="Habilidades" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Todos tem certas habilidades básicas: quão forte, rápido, esperto e sagaz eles são. Essas habilidades influenciam a maioria das coisas que seu personagem faz. Personagens mais fortes podem levantar pesos maiores, personagens mais ágeis tem melhor equilíbrio, personagens mais resistentes conseguem aguentar mais porrada, e assim em diante.</p>
            <p>Você escolhe as graduações de habilidades de seu herói gastando pontos de personagem nelas. Aumentando uma habilidade em 1 custa 2 pontos de personagem. Você também pode reduzir uma ou mais das habilidades de seu personagem do valor inicial de 0. Cada graduação abaixo lhe concede dois pontos de personagem adicionais para gastar em outro lugar. Você não pode reduzir uma habilidade abaixo de -5, que em si é uma séria deficiência. </p>
            
            {/* Habilidades Desabilitadas */}
            <h2>Habilidades Debilitadas</h2>
            <p>Se uma das habilidades do seu herói cair abaixo de -5 por qualquer razão, ela é dita estar debilitada e o personagem sofre efeitos mais sérios que apenas uma penalidade em algumas rolagens e características, como a seguir: </p>
            <ul>
                <li><b>Força</b>, <b>Agilidade</b> ou <b>Destreza</b> debilitada significa que o herói desaba: indefeso, imobilizado e atordoado (mas ainda consciente);</li>
                <li><b>Vigor</b> debilitado significa que o herói está morrendo e sofre uma penalidade de -5 em testes de Fortitude para evitar morrer em cima disso;</li>
                <li><b>Luta</b> debilitado significa que o herói está tonto e indefeso e não pode realizar ataques corpo-a-corpo;</li>
                <li><b>Intelecto</b>, <b>Prontidão</b> ou <b>Presença</b> debilitadas significa que o herói está desprevenido e se mantém assim até recuperar ao menos o valor de -5 na habilidade;</li>
            </ul>
            <p>Habilidades debilitadas geralmente são resultado de um poder afetando seu personagem. Valores de habilidades não podem ser reduzidas amais uma vez que estiverem debilitadas.</p>

            {/* Habilidades Ausentes */}
            <h2>Habilidades Ausentes</h2>
            <p>Em vez de ter -5 em uma habilidade, alguns seres ou criaturas não possuem a habilidade completamente. Esses seres automaticamente falham qualquer teste que requer a habilidade ausente. Os efeitos adicionais de uma habilidade ausente são os seguintes:</p>
            <ul>
                <li><b>Força</b>: Uma criatura sem Força é incapaz de exercer qualquer força física, seja porque não tem forma física (como um fantasma incorpóreo) ou simplesmente não se move (como uma árvore);</li>
                <li><b>Vigor</b>: Uma criatura sem Vigor não tem corpo físico (como um fantasma) ou não é um ser vivo (como um robô ou outro constructo). Criaturas sem Vigor sofrem e se recuperam de dano como objetos inanimados (veja Danificar Objetos sob o efeito Dano). Eles são imunes às condições de fadiga e exaustão, mas não podem exercer esforço extra. Criaturas em Vigor geralmente – mas não necessariamente – são imunes a muitas outras coisas que afetam seres humanos também (veja Imunidade). Eles não possuem defesa Fortitude.</li>
                <li><b>Destreza</b>: Uma criatura sem Destreza não pode manipular objetos e, portanto, não pode realizar ataques físicos;</li>
                <li><b>Agilidade</b>: Uma criatura sem Agilidade é incapaz de mover seu corpo sob seu próprio poder e não possui a defesa de Esquiva.</li>
                <li><b>Luta</b>: Uma criatura sem Luta é incapaz de fazer qualquer ataque corpo-a-corpo (mas pode ainda ser capaz de ataques à distância se tiver Destreza);</li>
                <li><b>Intelecto</b>: Uma criatura sem Intelecto é um autômato, sem livre arbítrio e operando inteiramente em instintos simples ou instruções pré-programadas. Qualquer coisa sem Intelecto é imune a efeitos mentais e perícias de interação e não possui defesa de Vontade;</li>
                <li><b>Prontidão</b>: Qualquer coisa sem Prontidão é completamente desprevenido e não possui Presença. É um objeto inanimado, não uma criatura. Objetos são imunes a efeitos mentais e perícias de interação e também não tem defesa além de Resistência (e Fortitude, se estiverem vivos).</li>
                <li><b>Presença</b>: Criaturas sem Presença são incapazes de interagir e são imunes a perícias de interação. Elas não possuem defesa de Vontade.</li>
            </ul>
            <p> A falta de uma habilidade é -10 pontos de personagem; isso é, concede ao personagem 10 pontos de personagem adicionais para gastar em outro lugar, parecido com ter -5 em uma habilidade, mas com efeitos diferentes. Heróis nesse sistema não podem ter habilidades ausentes sem a permissão do Mestre, pois pode ter efeito significante no personagem e no jogo. Habilidades ausentes não podem ser drenadas (veja Enfraquecer) ou debilitadas, uma vez que não estão presentes em primeiro lugar. Objetos inanimados não tem habilidades além de sua Resistência.</p>
            <p>Constructos animados, mas não-vivos, como robôs e zumbis tem Força, Agilidade e Destreza, e pode ter graduações em Prontidão e Presença (se conscientes de seu ambiente e capazes de interação) e Luta (se capazes de fazer ataques corpo-a-corpo). Eles podem ter Intelecto (se capazes de pensamento independente), mas não tem Vigor (uma vez que não são seres vivos).</p>

            <h2>Referências para Habilidades</h2>
            <small>Não-oficial</small>
            <div className="sucess_result__table white">
                <section>
                    <b>Graduação</b>
                    <b>Referência</b>
                </section>
                {_AbilitiesBenchmark.map((elem) => <React.Fragment key={elem[0]}>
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