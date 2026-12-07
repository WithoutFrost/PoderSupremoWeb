import React, { useEffect, ReactElement, useState } from "react";
import Modal from "../../../Components/Modals/Modal";

import { ipcRenderer } from '../../../Utils/WebBridge';

export default function ComplicationsInfo(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);

    // Exibir Créditos
    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-complications-info', handler);
        return () => ipcRenderer.off('show-complications-info', handler);
    }, []);

    return <>
    <Modal title="Complicações" show={showModal} onClose={() => setShow(false)}>
        <div className="info_window">
            <p>Todo mundo tem maus hábitos, problemas passados ​​ou personagens coloridos que tornam sua vida mais desafiadora. Em Mutantes e Malfeitores, tudo isso são complicações.</p>
            <p>Complicações são qualquer descrição que você dê ao seu herói que possa tornar a vida dele mais complicada ou desafiadora. Eles adicionam drama e perigo extra às suas aventuras. Eles não são medidos em graduações ou bônus como outras partes do seu personagem. Algumas complicações são mais comuns; a fraqueza de um personagem contra o fogo surgirá naturalmente com mais frequência do que o medo de palhaços de outro personagem.</p>
            <p>Sempre que sua complicação surge em uma aventura, o Mestre recompensa você com um Ponto de Vitória que você pode gastar mais tarde.</p>

            <h2>Complicações Iniciais</h2>
            <p>Escolha duas complicações: uma Motivação e pelo menos uma outra. Você pode escolher quantas complicações desejar, entretanto o Mestre pode definir o limite para conseguir acompanhar todas elas. Complicações também são auto limitantes, ou seja, você só ganhará pontos de vitória em complicações que realmente entrem em jogo. Então, mesmo se você tiver mais que uma dúzia, se o Mestre só conseguir por apenas algumas numa sessão, são essas que você ganhará pontos. Você pode – e geralmente deve – buscar oportunidades para incluir suas complicações e oferecer sugestões para o Mestre, que fará a decisão final se a complicação entrará no jogo em algum momento.</p>
            <p>O Mestre também decide que complicações são apropriadas para o jogo e pode anular qualquer complicação em cima do estilo e da necessidade para a história e para campanha. Mantenha em mente que a aventura tem que ter espaço para complicação de todos heróis, então as individuais só podem entrar tantas vezes.</p>

            {/* Motivações */}
            <details>
                <summary>Motivações</summary>
                <p>Motivação é complicada porque é o que determina o que o herói fará dependendo da situação. O Mestre pode usar a motivação de seu herói para encorajá-lo em certas ações e os inimigos podem fazer o mesmo. Quando você interpretar a motivação do seu herói, mesmo que não for a coisa mais “esperta” a fazer, o Mestre lhe recompensa com um ponto de vitória.</p>
                <p>As motivações mais comuns são as seguintes: </p>
                <ul>
                    <li><b>Aceitação</b>: O herói sente-se diferente ou isolado (talvez seja um não-humano numa sociedade humana) e faz o bem para ganhar a confiança e aceitação dos outros e talvez descobrir o que significa ser um humano. Alguns heróis veem seus poderes como uma maldição em vez de uma benção, mas tenta fazer algo de bom com elas em esperança de ter uma vida normal.</li>
                    <li><b>Emoção</b>: Para alguns, a vida de super-herói é toda sobre os perigos, a emoção e os desafios. Esses heróis estão mais pela ação do que qualquer outra coisa.</li>
                    <li><b>Fazer</b> o Bem: Alguns heróis lutam pelo bem simplesmente porque é a coisa certa fazer e eles acreditam em fazer a coisa certa, não importa o que. Seu forte código moral pode vir de uma boa educação (ou uma ruim, mostrando o que não fazer) ou a orientação e inspiração de um mentor ou ídolo.</li>
                    <li><b>Ganância</b>: Esses motivados por nada mais que a oportunidade de fazer lucro de sua carreira heroica. Eles podem ser mercenários ou “heróis propaganda” que fazem boas ações, mas também ganham em fazer aparências públicas e taxas de licenciamento. A maioria dos heróis altruístas tendem a menosprezar esses colegas gananciosos.</li>
                    <li><b>Justiça</b>: Uma insaciável sede de justiça conduz alguns heróis, a necessidade de ver os inocentes protegidos e os culpados punidos, mesmo quando estiverem além do alcance da lei. Esses heróis andam numa linha tênue. Para alguns, a justiça vira uma sede por vingança por causa de uma ferida no passado do herói, como a morte de um ente querido.</li>
                    <li><b>Reconhecimento</b>: Alguns heróis apenas buscam reconhecimento ou atenção, se vestindo em uniformes brilhantes e lutando contra o crime é certamente uma maneira de notarem você. O herói pode ser um ninguém tímido sem uniforme ou até mesmo um louco por glória que adora estar nos holofotes.</li>
                    <li><b>Responsabilidades</b>: A responsabilidade de ter grandes poderes pode ser um peso, mas para alguns heróis sentem que é seu dever usar esses poderes que receberam para o bem maior. Geralmente, esses heróis estão tentando alcançar um ideal, como um mentor ou predecessor que os inspirou.</li>
                    <li><b>Patriotismo</b>: Heróis geralmente são devotos a ideais de sua nação natal (ou adotada) e buscam preservar essa nação e suas pessoas. Heróis patrióticos geralmente são honrados como campeões de sua terra natal, mas seu serviço, e não o reconhecimento, que importa.</li>
                </ul>
            </details>
            
            {/* Exemplos */}
            <details>
                <summary>Exemplos</summary>
                <ul>
                    <li><b>Acidente</b>: Você causa ou sofre algum tipo de acidente usando seus poderes. Talvez um disparo de energia que acerte um prédio ou fira um inocente, seus poderes de fogo acione o sistema de irrigadores ou você faz com que elementos químicos exploda ao redor. Um herói com essa complicação está regularmente propenso a acidentes, inexperiente com seus poderes ou até azarado! O Mestre define os efeitos do acidente, mas eles devem ser problemáticos. Acidentes podem levar até mais complicações, como um complexo de culpa, obsessão ou até fobia envolvendo o acidente.</li>
                    <li><b>Deficiência</b>: Você é limitado por uma deficiência em particular, seja cego, surdo ou paraplégico. Quando sua deficiência causa um desafio sério no seu caminho, sua complicação entra em jogo. Muitos heróis “deficientes” tem poderes ou outras compensações para sua deficiência, como um herói cego ter outros sentidos aguçados ou um herói paraplégico ser um psíquico com mobilidade inigualável da mente sobre o corpo. Mesmo que seus poderes as vezes compensem pela deficiência, essa complicação ainda é apropriada de tempos em tempos.</li>
                    <li><b>Fama</b>: Você é uma figura pública, conhecida em quase qualquer lugar que for, perseguido pela mídia, inundado por fãs e bem desejado, e problemas similares, quais causam várias complicações.</li>
                    <li><b>Fobia</b>: Você tem medo irracional de algo. Quando confrontado com isso, você tem que lutar para controlar seu medo, causando-o hesitar, fugir ou agir irracionalmente.</li>
                    <li><b>Fraqueza</b>: Algumas coisas conseguem lhe ferir, bem seriamente. Você pode ter uma fraqueza que supera suas poderosas defesas, como um lobisomem vulnerável à prata, ou sofrer ferimentos de coisas que são inofensivas para outros, como água ou até ferro ou energias e materiais exóticos. Uma fraqueza pode adicionar graus de um efeito ou impor um efeito totalmente diferente sobre o personagem. Aflição (veja Poderes) é o efeito mais comum, mas algumas fraquezas causam direto Dano, Drenar o alvo ou algum outro efeito. Você e o Mestre podem discutir o efeito em comum antes e o Mestre decide o que acontece quando a fraqueza entra em jogo. Quando o Mestre usa a fraqueza contra você, é uma complicação.</li>
                    <li><b>Honra</b>: Você tem um forte código pessoal de honra. Isso geralmente significa que você não vai tomar oportunidades injustas de seus oponentes ou usar trapaças, mas você pode definir exatamente os termos de seu código de honra com o Mestre. Sua honra se torna uma complicação quando ela o amarra ou na ponta de um dilema moral.</li>
                    <li><b>Inimigo</b>: Você tem um inimigo ou inimigos que tentam te ferir. O Mestre pode ter seu inimigo aparecer para causar problemas e suas aventuras envolvendo seu inimigo tendem a serem mais complicadas para você; até mesmo revanches, se a inimizade for dos dois lados. Quando ter um inimigo causa problemas para você (como abduzir alguém amado ou deixar uma armadilha para você), você ganha um ponto de vitória.</li>
                    <li><b>Identidade</b>: Heróis geralmente mantém identidades secretas, criando várias complicações quando tentam de manter ela segredo de seus amigos e inimigos. Dupla identidade pode ir além de um disfarce para os heróis que realmente se transformam em uma pessoa diferente, criando complicações ao redor de controlar essa transformação ou a falta de poderes ou habilidades naquela persona.</li>
                    <li><b>Obsessão</b>: Você é obcecado com um assunto em particular e o persegue a ponto de excluir o resto, o que pode criar algumas complicações.</li>
                    <li><b>Ódio</b>: Você tem ódio irracional de algo, levando-o a agir contra o alvo de seu desgosto em alguma maneira, não importa as consequências. Complicações envolvendo seu ódio tendem a confundir seu julgamento.</li>
                    <li><b>Peculiaridades</b>: Complicações podem ser várias peculiaridades de personalidade: gostos, desgostos, hobbies, neuroses, e assim em diante. Por exemplo, o herói pode ter a peculiaridade de sempre deixar um “cartão profissional” junto com os criminosos presos para as autoridades. Isso seria uma complicação se alguém começar o imitar ou causar problema ao herói.</li>
                    <li><b>Perda</b> de Poder: Algumas circunstâncias causam alguns ou todos seus poderes pararem de funcionar ou falhar, ou até serem roubados. Você pode depender de um objeto em particular que outros podem roubar ou tomar de você, ou você pode perder seus poderes no lado escuro da lua, ou exposto por radiação exótica. Você pode até perder fé em si mesmo, causando uma fraqueza temporária. Quando isso acontece e causa um desafio para você, sua complicação entra em jogo.</li>
                    <li><b>Preconceito</b>: Você faz parte de uma minoria sujeita a preconceito de outros, que pode gerar problemas. Também, personagem com origens incomuns ou aparências estranhas podem ser alvos de preconceito, como um personagem com aparência demoníaca que pode ser considerado suspeito. Alguns Mestres e grupos de jogos podem preferir não trabalhar com esses problemas em seus jogos, no caso, o Mestre está livre de banir essa complicação.</li>
                    <li><b>Relacionamentos</b>: Pessoas importantes na vida do herói são sua fonte de força, mas também podem ser assuntos complicados de lidar. Se eles não sabem da identidade do herói, então ele provavelmente ficar fazendo malabarismo nas duas vidas e manter os entes queridos seguros sem saber. Em outra mão, se as pessoas na vida do herói sabem a verdade, elas estão em perigo se os vilões descobrirem.</li>
                    <li><b>Reputação</b>: Você tem uma má reputação, afetando o que os outros acham de você (seja se merece ou não). Ter alguém tendo uma má atitude contra você por causa de sua reputação é uma complicação. Você pode se esforçar para superar essa reputação, tomando riscos ou enfrentando dificuldades que outros não sofrem como resultado.</li>
                    <li><b>Responsabilidades</b>: Você tem várias demandas que tomam seu tempo e atenção. Responsabilidades incluem obrigações familiares, deveres profissionais e coisas do gênero. Falhar essas responsabilidades pode resultar na perda de relacionamentos, emprego e outros problemas.</li>
                    <li><b>Rivalidade</b>: Você tem um forte sentimento de competição com uma pessoa ou grupo e tenta seu melhor para superar seu rival em toda oportunidade.</li>
                    <li><b>Segredo</b>: Você tem algo particularmente perigoso ou vergonhoso que está escondendo do mundo. O mais comum é identidade secreta de seu herói, mas também pode ser uma fraqueza secreta (outra complicação) ou um segredo do seu passado sombrio. Ocasionalmente, algo (ou alguém) pode ameaçar de revelar seu segredo.</li>
                    <li><b>Temperamento</b>: Certas coisas simplesmente te tiram do sério. Quando perde sua cabeça, você ataca o que tiver lhe provocado.</li>
                    <li><b>Vício</b>: Você precisa de algo, seja por razões física ou psicológicas. Você faz o que for necessário para satisfazer seu vício e, quando incapaz de o satisfazer, poderá levar a outras complicações, seja com sua própria sanidade ou sua relação com as pessoas. Vários heróis de quadrinhos já enfrentaram vícios em suas vidas e seus efeitos.</li>
                </ul>
            </details>

            <h2>Pontos de Vitória</h2>
            <p>Pontos de Vitória permitem os jogadores “editar” a trama da aventura e as regras do jogo a um certo ponto. Eles dão aos heróis a habilidade de fazer coisas incríveis como heróis em quadrinhos fazem, mas dentro de certos limites e encorajam os jogadores a fazer o tipo de escolha que heróis fazem nos quadrinhos a fim de ganhar mais Pontos de Vitória.</p>
            <p>Todo jogador começa a sessão com 1 Ponto de Vitória. Durante a aventura, eles ganham oportunidades de ganhar mais Pontos de Vitórias. Jogadores podem usar vários tokens (fichas de poker, marcadores de vidro, etc.) para manter o controle de Pontos de Vitória, entregando para o Mestre quando os usar. O Mestre também pode dar aos jogadores tokens quando presentando-os com Pontos de Vitória.</p>
            <p><b>Usando Pontos de Vitória</b></p>
            <hr/>
            <p>Salvo indicação ao contrário, gastar um Ponto de Vitória é uma reação, gastando tempo nenhum e pode gastar quantos pontos de Vitória achar necessário. Você pode gastar pontos de vitória para o seguinte: </p>
            <p><b>Contra-Ataque Instantâneo</b></p>
            <p>Você pode gastar um Ponto de Vitória para tentar contra-atacar um efeito usado contra você como uma reação.</p>
            <p><b>Editar Cena</b></p>
            <p>Você pode “editar” a cena, concedendo ao herói uma vantagem adicionando ou mudando certos detalhes. Por exemplo, um herói está lutando contra um vilão com poderes baseados em planta em um laboratório. Você deduz que o vilão possa ser enfraquecido por desfolhadores, então pergunta para o Mestre se há alguns produtos químicos que possa juntar e criar um desfolhador. O Mestre requer um Ponto de Vitória para adicionar o detalhe e então diz que os produtos estão bem à mão, só usá-los!</p>
            <p>O quanto os jogadores são permitidos a “editar” as circunstâncias depende de cada Mestre, mas geralmente Pontos de Vitória não devem permitir mudar eventos que já ocorreram ou detalhes já explicados em jogo. Por exemplo, jogadores não podem “editar” fora o dano ou efeito de um poder. O Mestre pode também vetar o uso de edição que possa arruinar a aventura ou facilitar demais para os jogadores. Essa opção tem a intenção de dar aos jogadores mais entrada na história e permitir dar chances para seus heróis terem sucesso, mas não substituição para planejamento e inteligência, e sim uma maneira de aprimorá-las.</p>
            <p><b>Feito Heroico</b></p>
            <p>Você pode gastar um Ponto de Vitória para ganhar uma graduação em vantagem que você não tem até o fim do seu próximo turno. Você deve ser capaz de usar a vantagem e não pode ganhar os benefícios de Vantagens de Fortuna, apenas dos outros tipos. Se a vantagem tem algum outro pré-requisito, você deve tê-lo para ganhar os benefícios da vantagem como Feito Heroico.</p>
            <p><b>Inspiração</b></p>
            <p>Você pode gastar um Ponto de Vitória para ganhar uma inspiração súbita, seja na forma de uma pista, dica ou ajuda do Mestre. Pode ser uma maneira de fugir da armadilha mortal do vilão, uma pista vital para resolver o mistério ou uma ideia da fraqueza do vilão. Depende do Mestre exatamente quanta ajuda os jogadores recebem de inspiração e como se manifesta, mas já que os Pontos de Vitória são um recurso bem limitado, a ajuda deve ser de maneira significante.</p>
            <p><b>Melhorar Rolagem</b></p>
            <p>Um Ponto de Vitória permite re-rolar qualquer rolagem de dado feita e pegar o melhor das duas. Em um resultado de 1 a 10 na segunda rolagem, some 10 ao resultado, enquanto 11 para cima permanece como está (assim a rolagem sempre será um resultado de 11-20). Você deve gastar o Ponto de Vitória para melhorar a rolagem antes do mestre anunciar o resultado da sua rolagem inicial. Você não pode gastar Ponto de Vitória em rolagens do Mestre ou de outros jogadores sem o efeito de Controle de Sorte.</p>
            <p><b>Recuperação</b></p>
            <p>Você pode gastar um Ponto de Vitória para se recuperar mais rápido. Um ponto permite remover imediatamente as condições de tontura, fadiga ou atordoado, sem usar uma ação. Entre outras coisas, essa opção permite usar Esforço Extra sem sofrer com Fatiga. Gastar um ponto de Vitória também permite converter uma condição de Exausto em condição de Fatiga.</p>
            <hr />
            <p><b>Ganhando Pontos de Vitória</b></p>
            <p>Em histórias em quadrinhos, heróis geralmente confrontam o(s) vilão(ões) e lidam com vários obstáculos. Talvez o herói seja derrotado ou é enganado pelo vilão nas primeiras cenas. Talvez um ou mais heróis tenham que lidar com problemas pessoais. As vezes o vilão tem um segredo que precisa ser descoberto e assim em diante. No fim da trama, os heróis superaram esses desafios e estão prontos para derrotar o vilão.</p>
            <p>Esse jogo reflete esse tipo de narrativa através da recompensa de Pontos de Vitória. Os heróis ganham pontos de Vitória a medida que a aventura progride. Quando as coisas apertam, os heróis ficam mais resistentes, pois ganham Pontos de Vitória para enfrentar os desafios no futuro. Heróis ganham Pontos de Vitória através de complicações, atos de heroísmo e interpretação.</p>
        </div>
    </Modal>
    </>;
}