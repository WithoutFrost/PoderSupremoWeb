import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";
import { _ImperviousBenchmark } from "../../../Utils/Benchmarks";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function ConditionsInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-conditions-info', handler);
        return () => ipcRenderer.off('show-conditions-info', handler);
    }, []);

    return <>
    <Modal title="Condições" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Os heróis enfrentam sua parcela de dificuldades em seu trabalho. Uma das formas que Mutantes e Malfeitores reflete isso é com diferentes condições. As condições resumem os modificadores impostos por diferentes situações. Por exemplo, "vulnerável" é uma condição em que as defesas ativas de um herói são reduzidas. Um herói agarrado por um inimigo fica vulnerável, assim como um herói preso numa teia grudenta. Os efeitos são os mesmos (as defesas ativas do herói são reduzidas), então é mais fácil simplesmente se referir à condição geral como "vulnerável" e descrever as diferentes situações que a causam.</p>
            <p>Se múltiplas condições se aplicarem, use todos os efeitos. Algumas condições se sobrepõem a outras, menores, como descrito.</p>
    
            <h2>Condições Básicas</h2>
            <hr />
            <div style={{paddingLeft: '1vw'}}>
                <p>Cada condição básica descreve um único modificador. São as "peças básicas" das condições, da mesma forma que os efeitos são as peças básicas dos poderes. De fato, muitos efeitos de poder se referem a essas condições básicas nas descrições do que fazem. </p>
                <p><b>Atordoado</b></p>
                <p>Um personagem atordoado não pode executar ações, nem mesmo ações livres.</p>
                <p><b>Compelido</b></p>
                <p>Um personagem compelido é dirigido por uma força exterior, mas luta contra essa força; o personagem fica limitado a ações livres e a uma única ação padrão por turno, com todas as ações sendo escolhidas pelo personagem que o controla. Controlado se sobrepõe a compelido.</p>
                <p><b>Controlado</b></p>
                <p>Um personagem controlado não tem vontade própria; suas ações em cada turno são ditadas pelo personagem que o controla.</p>
                <p><b>Debilitado</b></p>
                <p>O personagem tem uma ou mais das habilidades reduzida para abaixo de –5 (veja Habilidades Debilitadas, em Habilidades).</p>
                <p><b>Desabilitado</b></p>
                <p>Um personagem desabilitado sofre uma penalidade de circunstância de –5 em todos os testes. Caso a penalidade se aplique a testes específicos, eles são somados ao nome da condição, como Ataque Desabilitado, Luta Desabilitada, Percepção Desabilitada, etc. Caso se aplique à(s) mesma(s) característica(s), debilitado se sobrepõe a desabilitado.</p>
                <p><b>Desatento</b></p>
                <p>O personagem está completamente inconsciente dos arredores, incapaz de interagir ou de fazer testes de Percepção ou executar qualquer ação baseada neles. Caso a condição se aplique a um sentido, eles são somados ao nome da condição, como visualmente desatento. Alvos têm cobertura total contra todos os sentidos do personagem desatento.</p>
                <p><b>Enfraquecido</b></p>
                <p>O personagem perdeu pontos de poder em uma característica temporariamente. Veja o efeito Enfraquecer. Debilitado se sobrepõe a enfraquecido.</p>
                <p><b>Fatigado</b></p>
                <p>Personagens fatigados estão Impedidos. Um personagem se recupera da condição fatigada com uma hora de descanso.</p>
                <p><b>Imóvel</b></p>
                <p>Personagens imóveis não têm velocidade de movimento e não podem se mover do lugar em que se encontram, embora ainda sejam capazes de executar ações (a menos que estejam impedidos por alguma outra condição).</p>
                <p><b>Impedido</b></p>
                <p>Um personagem impedido se move a metade de seu movimento normal (–1 graduação de velocidade). Imóvel se sobrepõe a impedido.</p>
                <p><b>Indefeso</b></p>
                <p>O bônus das defesas ativas de um personagem indefeso é 0. Atacantes podem atacar oponentes indefesos com testes de rotina. Se o atacante preferir fazer um teste de ataque normal, todos os acertos serão tratados como acertos críticos (veja Acertos Críticos). Personagens indefesos normalmente estão caídos, oferecendo um bônus extra aos testes de ataque (veja Caído).</p>
                <p><b>Normal</b></p>
                <p>O personagem não está sob o efeito de nenhuma condição, podendo agir normalmente.</p>
                <p><b>Prejudicado</b></p>
                <p>Um personagem prejudicado sofre uma penalidade de circunstância de –2 em todos os testes. Se a condição prejudicado se aplicar a testes específicos, eles são somados ao nome da condição, como Ataque Prejudicado, Luta Prejudicada, Percepção Prejudicada e assim por diante. Caso se aplique à(s) mesma(s) característica(s), desabilitado se sobrepõe a prejudicado.</p>
                <p><b>Tonto</b></p>
                <p>Um personagem tonto fica limitado a ações livres e a uma única ação padrão por turno. Atordoado se sobrepõe a tonto.</p>
                <p><b>Transformado</b></p>
                <p>Personagens transformados tiveram algumas ou todas as suas características alteradas. Isso pode ser qualquer coisa, da aparência do personagem a uma mudança completa das graduações de suas características ou a adição de outras! O limite da condição transformado é que o total de pontos de poder do personagem não pode aumentar, embora possa ser diminuído, como no caso de um super-herói poderoso ser transformado em um camundongo ou sapo sem poderes.</p>
                <p><b>Vulnerável</b></p>
                <p>Personagens vulneráveis têm sua habilidade de se defender limitada, dividindo suas defesas ativas pela metade (arredonde o resultado para cima). Indefeso se sobrepõe a vulnerável.</p>
            </div>

            <h2>Condições Combinadas</h2>
            <hr />
            <div style={{paddingLeft: '1vw'}}>

                <p>Condições combinadas são conjuntos de condições básicas ligadas a um descritor comum. Em essência, são um "atalho" para se referir a um grupo de condições básicas unidas por uma circunstância específica, da mesma forma que um poder é uma coleção de efeitos básicos.</p>
                <p>As condições individuais que levam a condições combinadas podem ser resolvidas de maneira individual. Por exemplo, se um efeito que remove a condição tonto é usado em um personagem abalado (que está tonto e impedido), então o personagem não está mais tonto, apenas impedido. De maneira semelhante, se um efeito impõe uma condição que se sobrepõe à parte de uma condição combinada, apenas essa parte é alterada. Assim, um efeito que atordoa um personagem abalado agora o deixa atordoado (sobrepondo-se a tonto) e impedido. De maneira similar, um efeito que imobiliza um personagem abalado deixa o alvo tonto e imóvel (sobrepondo-se ao elemento impedido da condição combinada).</p>
                <p><b>Abatido</b></p>
                <p>Um personagem abatido está tonto e impedido.</p>
                <p><b>Adormecido</b></p>
                <p>Um personagem adormecido está indefeso, atordoado e desatento. É necessário um teste de Percepção com três ou mais graus de sucesso para o personagem ouvir e acordar, removendo todas estas condições. Qualquer movimento brusco ou efeito que permita um teste de salvamento acorda o personagem (retirando todas estas condições).</p>
                <p><b>Amarrado</b></p>
                <p>Um personagem amarrado está indefeso, imóvel e prejudicado.</p>
                <p><b>Caído</b></p>
                <p>Um personagem caído jaz no chão, sofrendo uma penalidade de –5 em testes de combate corpo-a-corpo. Os oponentes ganham um bônus de +5 em testes de combate corpo-a-corpo, mas sofrem uma penalidade de –5 em testes de ataque à distância (na prática, o personagem caído tem cobertura total contra ataques à distância). Personagens caídos estão impedidos. Ficar de pé é uma ação de movimento.</p>
                <p><b>Cego</b></p>
                <p>O personagem não enxerga. Na prática, tudo ganha cobertura visual contra ele. Ele está impedido, visualmente desatento e vulnerável, e pode estar prejudicado ou desabilitado para atividades em que a visão é um fator.</p>
                <p><b>Exausto</b></p>
                <p>Personagens exaustos estão próximos de desmaiar. Estão prejudicados e impedidos. Os personagens se recuperam da condição exausto depois de uma hora de descanso em um ambiente confortável.</p>
                <p><b>Incapacitado</b></p>
                <p>Um personagem incapacitado está indefeso, atordoado e desatento. Personagens incapacitados normalmente ficam caídos, a menos que uma força exterior os mantenha de pé.</p>
                <p><b>Moribundo</b></p>
                <p>Um personagem moribundo está incapacitado (indefeso, atordoado e desatento) e próximo da morte. Quando um personagem ganha esta condição ele precisa fazer um teste de Fortitude de imediato (CD 15). Se o teste for bem-sucedido, não acontece nada. Com dois graus de sucesso, o personagem fica estabilizado, removendo esta condição. Se o teste falhar, o personagem continua moribundo. Três ou mais graus de falha no total significam que o personagem morre: da mesma forma, três falhas em testes de Fortitude, ou um ou dois testes somando três graus indicam que o personagem morreu. Personagens moribundos fazem testes de Fortitude toda rodada até que estabilizem ou morram. Outros personagens podem estabilizar um personagem moribundo com um teste de Tratamento bem-sucedido (CD 15) ou usar um efeito de Cura.</p>
                <p><b>Paralisado</b></p>
                <p>Um personagem paralisado está indefeso, imóvel e fisicamente atordoado, congelado no mesmo lugar e incapaz de se mover, mas se mantém consciente e capaz de executar ações puramente mentais, que não envolvam qualquer tipo de movimento físico.</p>
                <p><b>Restrito</b></p>
                <p>Um personagem restrito está impedido e vulnerável. Se o que quer que o restrinja estiver preso a um objeto imóvel, o personagem está imóvel ao invés de impedido. Caso o personagem seja restrito por outro personagem, o personagem restrito está imóvel, mas pode ser movido pelo personagem que o restringe.</p>
                <p><b>Surdo</b></p>
                <p>O personagem não ouve, concedendo cobertura auditiva total contra ele. Isso pode permitir ataques de surpresa contra o personagem desatento. A interação com outros personagens é limitada à linguagem de sinais e à leitura labial (veja Perícias de Interação em Perícias).</p>
                <p><b>Surpreso</b></p>
                <p>Um personagem surpreso está atordoado e vulnerável, pego com a guarda baixa e, assim, é incapaz de agir, e menos capaz de evitar ataques.</p>
                <p><b>Transe</b></p>
                <p>Um personagem em transe está atordoado, e não pode executar ações além de prestar atenção no efeito que o mantém em transe. Qualquer ameaça óbvia quebra o transe. Um aliado pode libertar o personagem desta condição com um teste de qualquer perícia de interação (CD 10 + as graduações do efeito).</p>
            </div>

            <h2>Lexicon</h2>
            <div className="conditions_table">
                <header><b>1º Grau Inglês</b></header>
                <header><b>1º Grau Português</b></header>
                <header><b>2º Grau Inglês</b></header>
                <header><b>2º Grau Português</b></header>
                <header><b>3º Grau Inglês</b></header>
                <header><b>3º Grau Português</b></header>
                
                <section><i>Dazed</i></section>
                <section>Tonto</section>
                <section><i>Compelled</i></section>
                <section>Compulsão</section>
                <section><i>Asleep</i></section>
                <section>Adormecido</section>
                
                <section><i>Entranced</i></section>
                <section>Transe</section>
                <section><i>Defenseless</i></section>
                <section>Indefeso</section>
                <section><i>Controlled</i></section>
                <section>Controlado</section>
                
                <section><i>Fatigued</i></section>
                <section>Fatigado</section>
                <section><i>Disabled</i></section>
                <section>Desabilitado</section>
                <section><i>Incapacitated</i></section>
                <section>Incapacitado</section>
                
                <section><i>Hindered</i></section>
                <section>Impedido</section>
                <section><i>Exhausted</i></section>
                <section>Exausto</section>
                <section><i>Paralyzed</i></section>
                <section>Paralisado</section>

                <section><i>Impaired</i></section>
                <section>Prejudicado</section>
                <section><i>Immobile</i></section>
                <section>Imóvel</section>
                <section><i>Transformed</i></section>
                <section>Transformado</section>

                <section><i>Vulnerable</i></section>
                <section>Vulnerável</section>
                <section><i>Prone</i></section>
                <section>Caído</section>
                <section><i>Unaware</i></section>
                <section>Desatento</section>

                <section></section>
                <section><i>Stunned</i></section>
                <section>Atordoado</section>
                <section></section>
                <section></section>
                <section></section>
            </div>
        </div>
    </Modal>
    </>;
}