import { ReactElement, useEffect, useState } from "react";
import Modal from "../../Components/Modals/Modal";
import './style.css';

import { ipcRenderer } from '../../Utils/WebBridge';

export default function AppVersion(): ReactElement {
    const [showModal, setShow] = useState<boolean>(false);
    const version: string = '2.0.0 Web (base 1.11.3)';

    useEffect(() => {
        const handler = () => setShow(true);
        ipcRenderer.on('show-version', handler);
        return () => ipcRenderer.off('show-version', handler);
    }, []);

    if(!showModal) return <></>;

    return <Modal 
    title   = {`Poder Supremo - Versão ${version}`}
    show    = {showModal}
    onClose = {() => setShow(false)}
    >
    <div id="appVersion__modal">
        <span>Versão Atual: {version}</span>

        <details key={"2.0.0-web"} open>
            <summary>Versão 2.0.0 Web</summary>
            <section>
                <h3>Novidades da Edição Web</h3>
                <p>Convertido para site estático moderno com Vite + React, pronto para hospedagem no GitHub Pages sem depender do Electron.</p>
                <p>Nova Barra de Menu Web no topo (Arquivo, Editar, Navegação, Personagens, Ajuda e Sobre) com atalhos de teclado e botão rápido de salvamento.</p>
                <p>100% compatível com os arquivos .json de portfólio do Poder Supremo original, além de recuperação automática da última sessão no navegador.</p>
            </section>
        </details>

        <details key={"1.11.3"}>
            <summary>Versão 1.11.3</summary>
            <section>
                <h3>Fix</h3>
                <p>Corrigido erro não estava prevendo a existência de graduações negativas abaixo de -6 para busca na tabela de Graduações e Medidas.</p>
            </section>
        </details>

        <details key={"1.11.2"}>
            <summary>Versão 1.11.2</summary>
            <section>
                <h3>Ajustes</h3>
                <p>Otimização de salvar galeria nas informações de extração.</p>
            </section>
        </details>

        <details key={"1.11.1"}>
            <summary>Versão 1.11.1</summary>
            <section>
                <h3>Ajustes</h3>
                <p>Faltaram vários atributos na exportação da ficha para uso com leitor online, futuramente.</p>
            </section>
        </details>
        
        <details key={"1.10.0"}>
            <summary>Versão 1.11.0</summary>
            <section>
                <h3>Features</h3>
                <p>Nova versão salva os PDFs através da biblioteca html2PDF em vez de usar a impressora do usuário, facilitando a forma de extração.</p>
            </section>
        </details>

        <details key={"1.10.1"}>
            <summary>Versão 1.10.1</summary>
            <section>
                <h3>Bug Fixes</h3>
                <p>Corrigido que poder "Interface" estava com o efeito incorreto.</p>
                <p>Corrigido um bug onde poderes de Invocação desligados desapareciam com o personagem na lista, impedindo de ser editado.</p>
                <p>Corrigido que algumas Invocações poderiam surgir sem as configurações de Capanga.</p>
                <p>Corrigido Leitura Mental aparecer a opção de adicionar o modificador "Distância Aumentada" mas não "Distância Reduzida".</p>
            </section>
        </details>

        <details key={"1.10"}>
            <summary>Versão 1.10</summary>
            <section>
                <h3>Features</h3>
                <p>Adicionado Perfis de Poder: Poderes Marciais.</p>
                <p>Adicionado Perfis de Poder: Poderes de Talentos.</p>
                <p>Adicionado Perfis de Poder: Poderes Temporais.</p>
                <p>Adicionado a funcionalidade de importar fichas para poderes de Invocar e Morfar com Metamorfose. A opção fica no ícone de configuração de Poderes.</p>
                <p>Agora é exibido um texto na descrição de perícias informando porque o mesmo está indisponível.</p>

                <h3>Bug Fixes</h3>
                <p>Corrigido o bônus de Perícias Aumentadas para Arranjos dentro de Múltiplos Poderes dentro de Arranjos não estar chegando nos efeitos.</p>
                <p>Corrigido o Modificador "Quebrar" para Dano que está com descrição incorreta.</p>
                <p>Corrigido um bug onde editar manualmente o valor de graduação de Feitos de Força com Força Irrestrita zerava o valor.</p>
                <p>Corrigido um bug onde a troca de personagens não está atualizando os idiomas.</p>
                <p>Corrigido um bug onde a troca de personagens não está atualizando as configurações de Nível de Poder.</p>
                <p>Corrigido um bug onde o valor da Ação para Variável estava incorreto conforme alterar a graduação do modificador.</p>
                <p>Corrigido um bug onde restaurar o personagem não aparecia na lista de personagens.</p>
                <p>Corrigido um bug onde as vezes, os botões de salvar a ficha não funcionavam.</p>
                <p>Ajustado para que as abas de Configuração e Progressão não estejam disponíveis fichas de Metarmofose.</p>
                <p>Ajustado o poder "Abraço de Urso" que estava com a falha Baseado em Força em seus extras.</p>
                <p>Novamente, corrigido para que a falha Perceptível apareça apenas para poderes Contínuos e Permanentes.</p>
                <p>Corrigido o poder de Velocidade onde tinha Velocidade com Reação.</p>
                <p>Corrido o poder Nulificar, qual não deveria ser solicitado defesa para o ataque.</p>
                <p>Corrigido que a característica de Quartéis-Generais, "Secreto", é graduada.</p>
                <p>Corrigido a descrição do "Descritor Incomum", em Imunidade.</p>
                <p>Corrigido que "Efeitos de Alteração", em Imunidade, estava solicitando campo de texto.</p>
                <p>Corrigido que bônus de Perícias para ataques e críticos aprimorados não estavam sendo aplicado a poderes desligados.</p>
                <p>Corrigido o bônus de Perícia para "Poderes Pais" chegarem em "Poderes Filhos" (ex: Arranjos).</p>
                <p>Corrigido o Crítico Aprimorado para "Poderes Pais" chegarem em "Poderes Filhos" (ex: Arranjos).</p>
                <p>Adicionado uma notificação para caso tentativa de ler uma ficha ocorrá erro. Menos chances de "quebrar o programa" agora.</p>
                <p>Corrigido a pontuação em Original Patriota, Controlador de Energia Elementalista, Engeonhoqueiro Portador do Artefato, Controlador de Energia Destruidor, Tijolão Titânico e Engelheiro Bugigangas.</p>
                
                <h3>Outros</h3>
                <p>Adicionado um campo de texto para Morfar, para poder deixar explícito o grupo de formas que o personagem toma forma.</p>
                <p>O aviso de erro das fichas agora aparece acima das janelas, permitindo acessá-lo em qualquer janela.</p>
                <p>Melhorado a interface para o descritor auto-limitante em Variável.</p>
                <p>Melhorado a listagem de Efeitos de poder e Vantagens para que, ao passar o mouse por cima, fique mais claro qual está vendo no momento.</p>
                <p>Adicionado bortas na listagem de Vantagens e Opções de Efeito para poderes para ficar melhor discriminado eles para o usuário ver.</p>
                <p>Adicionado uma janela de "Você tem certeza?" antes de deletar um personagem.</p>
                <p>Ajustado para que, quando troque entre Personagens e Capangas, a janela inicial troque para não ficar em janelas inacessíveis.</p>

            </section>
        </details>

        <details key={"1.9.7"}>
            <summary>Versão 1.9.7</summary>
            <section>
                <h3>Bug Fixes</h3>
                <p>Corrigido a interface dos modificadores de Dimensional, Indireto e Sutil.</p>
                <p>Corrigido o valor de Extra Aumentado baseado em seus Extras Fixos.</p>
                <p>Corrigido a distância inicial de Ambiente: estava como 15 metros, mas começa em 8 metros.</p>
                
                <h3>Outros</h3>
                <p>Alterado o local dos paineis informativos sobre Habilidades, Defesas, etc. Agora os mesmos se encontram no Menu superior, na aba "Ajuda".</p>
                <p>Adicionado, no Ajuda, informações de Resistência de Materiais.</p>
            </section>
        </details>

        <details key={"version-1.9.6"}>
            <summary>Versão 1.9.6</summary>
            <section>
                <h3>Features</h3>
                <p>Adicionado poderes do Perfis de Poder: Poderes de Animais.</p>
                <p>Adicionado poderes do Perfis de Poder: Poderes Blindados.</p>
                <p>Adicionado poderes do Perfis de Poder: Poderes Cósmicos.</p>
                <p>Adicionado poderes do Perfis de Poder: Poderes de Velocidade.</p>
                <p>Adicionado os benefícios de Movimento Estabilidade.</p>
                <p>Adicionado para que o filtro de poder, na janela de adicionar Efeitos e Poderes, também filtre por efeito.</p>
                
                <h3>Bug Fixes</h3>
                <p>O poder Visão no Escuro estava com nome de Suporte Vital.</p>
                <p>O programa agora acusar erro em Opções de Efeito sem texto.</p>
                <p>Corrigido Veículos que estavam tendo seus valores incrementados em vez de fixos ao serem adicionados.</p>
                <p>Corrigido a exibição de graduação do Extra Aumentado que exibia quase sempre zero.</p>
                <p>Corrigido texto na característica Biblioteca estar  escrito como "testes de Conhecimento" quando deveria ser de Especialidade.</p>
                <p>Corrigido que a Opção de Efeito "Sentido de Perigo", de Sentidos, exigia um sentido.</p>
                <p>Corrigido um bug onde em poderes Permanentes, adicionar extra Sustentado e falha Concentração resultava em uma duração incorreta.</p>
                <p>Corrigido para que a graduação exibida por Feitos de Força seja relativo aos benefícios, ou seja, na instancia de ter apenas Extras Fixos, será de acordo com a quantidade de extras fixos.</p>
                <p>Corrigido a falta de exibição da pontuação de personagens do mestre.</p>
                <p>Corrigido Crescimento/Encolhimento não estar somando em algumas perícias.</p>
                <p>Corrigido um bug onde o valor de Parcial não atualizava junto com a graduação.</p>
                <p>Corrigido um bug onde não acusava quebra de nível de poder para Arremesso em algumas ocasiões.</p>
                <p>Corrigido a altura da janela informativa dos sentidos.</p>
                
                <h3>Interface</h3>
                <p>Melhorar a Galeria: Imagem principal maior, posicionamento dos itens mais uniforme.</p>
                <p>Diminuído tamanho do texto para os pop-up de textos quando passar o mouse.</p>
            </section>
        </details>

        <details key={"version-1.9.5"}>
            <summary>Versão 1.9.5</summary>
            <section>
                <p>Corrigido um bug onde fichas importadas vinham com o Nível de Poder incorreto.</p>
                <p>Corrigido um bug onde preencher os textos das condições de Aflição não mudava a cor do título de Condições.</p>
                <p>Corrigido a exibição da descrição de Modificadores na janela de adicionar Modificadores, que estava exibindo código HTML em vez de devidamente formatado.</p>
                <p>Corrigido um bug onde trocar de personagem não atualizava a página de informações pessoais corretamente.</p>
                <p>Adicionado Imunidade a Fortitude e Imunidade Suporte Vital à lista de Poderes prontos.</p>
            </section>
        </details>

        <details key={"version-1.9.4"}>
            <summary>Versão 1.9.4</summary>
            <section>
               <p>Corrigido um bug na hora de renderizar a descrição de Modificadores que trancava o programa.</p>
            </section>
        </details>

        <details key={"version-1.9.3"}>
            <summary>Versão 1.9.3</summary>
            <section>
               <p>Ajustado um bug onde permitia paginação quando não tinha poderes suficientes.</p>
               <p>Ajustado um bug que somava Crescimento duas vezes na exibição de Resistência em Defesas.</p>
               <p>Ajustado um bug onde não acusava visualmente erros na graduação de Resistência.</p>
               <p>Adicionar Imunidade a Doenças nos poderes base.</p> 
               <p>Adicionar Imunidade a Envelhecimento nos poderes base.</p> 
               <p>Adicionar Imunidade a Venenos nos poderes base.</p> 
               <p>Alterado a forma como é renderizado a lista de poderes, permitindo "Tab" para acessar os botões.</p>
               <p>Componente para Indireto, alterando o valor do texto quando chega à 4 graduações.</p>
            </section>
        </details>
        
        <details key={"version-1.9.2"}>
            <summary>Versão 1.9.2</summary>
            <section>
                <h3>Bug Fixes</h3>
                <p>Reduzido a lentidão ao abrir a seção de adicionar poderes prontos, colocando paginação.</p>
                <p>Consertado um bug onde toda vez que tentar adicionar imagem depois da primeira vez, acabava sendo necessário trocar a janela do painel lateral para funcionar de novo.</p>
                <p>Consertado um bug onde não estava adicionando Perícias com Especialidades não-baseadas em Intelecto.</p>
                <p>Consertado um bug onde não permitia desselecionar um modelo de personagem no início da criação.</p>
                <p>Corrigido do poder "Flash de Fogo" estar sem descrição.</p>
                <p>Corrigido que poderes com os modificadores "Afeta Apenas Outros" e "Afeta Apenas Objetos" contabilizava na quebra de Nível de Poder para o personagem base.</p>
                <p>Corrigido um bug que causava a falha "Concentração" aparecer para poderes instantâneos.</p>
                <p>Corrigido para que a falha "Perceptível" só apareça para poderes Permanentes.</p>
                <p>Corrigido um bug onde deletar o nome do poder deixava o campo em branco.</p>
                <p>Corrigido para o nome das Perícias de Combate alterar conforme alterar o nome do poder que ela está usando.</p>
                <p>Os modificadores "Ação" e "Reação" não estavam se comportando corretamente em Variável.</p>
                <p>O programa agora acusa erro se o jogador não colocar "Resistido por..." e "Afeta..." em Enfraquecer e Nulificar.</p>
                <p>Corrigido um bug onde poderes copiados não copiavam alterações em Ação e Duração.</p>
                <p>Corrigido um bug onde mudar a graduação do poder não mudava o parcial do modificador.</p>
                <p>Corrigido um bug onde mudar de personagem não alterava a graduação das Vantagens quando estava na página.</p>
                <p>Corrigido o modificador Penetrante não estar disponível para Escavação. Agora aparece para todos efeitos.</p>
                <p>Descrição do poder em "Super-Durabilidade" estava incorreto.</p>
                <p>Corrigido de Feitos de Força não estar contabilizando Poderes Alternativos.</p>
                <p>Ajustado um bug onde deletar todos poderes de um Arranjo ainda exibia o último como poder base.</p>

                <h3>Interface</h3>
                <p>Corrigido espaçamento dos itens para o modificador "Aura".</p>
                <p>Aumentado tamanho para campos de texto em Opções de Poderes (em efeitos como Imunidade, Camuflagem, etc.).</p>
                <p>Ajustado os botões para extração de personagem, colocando opções de mesmo tipo juntas.</p>
                <p>Modelos qual o personagem não tem pontuação para comprar ficam em vermelho, mas ainda podem ser selecionados.</p>
                <p>Ajustado um pouco o tamanho máximo das janelas.</p>
                <p>Feito para que a pontuação do personagem esteja visível mesmo com as janelas abertas.</p>
                <p>Ajustado o tamanho do botão de adicionar Perícia.</p>
                <p>O Nível de Poder do personagem agora é exibido do lado do nome do personagem na listagem da extração.</p>

                <h3>Features</h3>
                <p>Adicionado o Perfil de Poder: Poderes Aéreos/Poderes de Ar.</p>
                <p>Adicionado extração para texto de WhatsApp.</p>
                <p>O total da Característica Aumentada agora exibe do lado da mesma.</p>

                <h3>Outros</h3>
                <p>Ajustado para que o nome do Portfólio seja o nome do arquivo.</p>
                <p>Último poder editado ou adicionado pelo jogador em um Arranjo fica ativo para melhor visualização.</p>
                <p>Você pode clicar em qualquer lugar do poder para ativá-lo dentro do Arranjo, não apenas no botão circular de "ativo".</p>
                <p>Adicionado "Imunidade a Fortitude" como um dos poderes "básicos".</p>
            </section>
        </details>

        <details key={"version-1.9.1"}>
            <summary>Versão 1.9.1</summary>
            <section>
                <p>Corrigido um bug onde poderes com personagens (diga-se, Invocar e Metamorfose) desligados não atualizavam a ficha dos personagens.</p>
            </section>
        </details>

        <details key={"version-1.9.0"}>
            <summary>Versão 1.9.0</summary>
            <section>
                <h3>Bug Fixes</h3>
                <p>Trabalhei bastante na questão de lentidão e imagino que tenha encontrado o fator chave. Isso deve ajudar também com quebras no programa resultantes de excesso de renderização. Consequência foi que o programa não irá mais automaticamente adicionar a edição de um campo (Ex: nome do poder, texto em um Modificador, etc.) após alguns segundos, pois isso que resultava em várias chamadas desnecessárias de renderização do programa.</p>
                <p>O valor de graduação de Característica Aumentada agora exibe conforme as graduações investidas, não o total gasto. Vide exemplo, Força Aumentada 4 aparecia como 8 graduações.</p>
                <p>Ajustado de "Limitado a Metade do Efeito" ocultar as Defesas como se fosse imune.</p>
                <p>Ajustado a família da fonte em alguns campos da lista de poderes.</p>
                <p>Ajustado que efeitos com o extra Ataque não estavam aparecendo em Ofensiva.</p>
                <p>Ajustado um bug onde Invocação aparecia na lista de Ofensiva.</p>
                <p>Acredita-se que exibição de valores de Nível de Poder e pontuação para Capangas, Parceiros, Invocações e Metamorfose esteja sendo exibido corretamente.</p>
                <p>Ajustado um bug que apagava o primeiro texto ou letras quando adicionava informações nos campos de Modificadores.</p>
                <p>Ajustado um bug onde ter criado um personagem com certo Nível de Poder e depois ter criado um personagem no Quiz fazia o personagem do quiz adotar aquele Nível de Poder.</p>
                <p>Ajustado um bug onde não exibia corretamente o nome de uma Perícia de Combate Aumentada na lista de seleção.</p>
                <p>Ajustado para que, ao haver erros na ficha, a primeira ficha com erro já apareça listando os erros.</p>
                <p>Ajustado um bug onde aumentar as graduações de Invocação não estava alterando a pontuação de fichas extras criadas (usando o extra "Tipo") antes da alteração de graduação.</p>
                <p>Ajustado um bug onde trocar de personagem não estava atualizando os ataques de Perícias de Combate.</p>
                <p>Ajustado para que Característica Aumentada com extra Área não acuse quebra de Nível de Poder.</p>
                <p>Ajustado para que os valores das vantagens de Ataque Corpo-a-corpo e Ataque À Distância somem nas Perícias de Combate.</p>
                <p>Ajustado um bug onde não encontrava valor aumentado para Perícias de Combate.</p>
                <p>Ajustado a vantagem "Maneiro" não ser graduada.</p>
                <p>Ajustado um bug onde o modificador "Distância Reduzida" não aparecia disponível.</p>
                <p>Ajustado que opção de poder "Viagem Temporal" não permitia edição de informações sobre ponto do tempo que viajaria.</p>
                <p>Ajustado que a opção de Poder "Sem Rastros" é graduada e com campo de texto para informações.</p>
                <p>Ajustado para exibir as características de uma Opção de Poder na ficha do personagem.</p>
                <hr />
                <h3>Features</h3>
                <p>Ajustado para aparecer valor Aumentado em Defesas na seção de Defesas.</p>
                <p>Adicionado um texto abaixo da Defesa para informar quando ela for parcialmente imune.</p>
                <p>Adicionado poderes dos Perfis de Poder Flamejantes, Mentais e Metas.</p>
                <p>Adicionado a opção de colocar mais imagens na galeria de personagem. O jogador também pode ver as imagens em tamanho maior como também selecionar uma para trocar como "imagem principal".</p>
                <p>Adicionado um campo de texto para o efeito "Característica".</p>
                <p>Adicionado a opção de marcar um efeito de "Múltiplos Efeitos" como "Modelo Racial", permitindo assim, um modelo racial com o modificador Inato, sendo não-nulificável.</p>
                <p>Adicionado um campo abaixo das graduações do efeito exibindo o bônus de acerto para aquele efeito, para que o usuário tenha referência de seu Acerto / Efeito. Passando o mouse sobre o campo, exibirá o máximo que pode ter de graduações no efeito.</p>
                <p>Adicionado um botão para desligar todos efeitos dentro de um Arranjo.</p>
                <p>Criado um componente novo para os modificadores Sutil e Dimensional, para que, ao atingir sua graduação máxima, altere o texto de acordo com o benefício da graduação máxima.</p>
                <p>Criado um componente novo para as opções de poder "Viagem Dimensional" e "Viagem Temporal", para que, ao atingir sua graduação máxima, altere o texto de acordo com o benefício da graduação máxima.</p>
                <p>Adicionado a exibição dos benefícios de "Viagem Espacial".</p>
                <p>Adicionado a opção de marcar um Dispositivo como Indestrutível.</p>
                <p>Adicionado no menu superior um botão de "Ajuda", onde contém informações sobre certas mecânicas do jogo para auxílio da criação de personagem.</p>
                <p>No momento, adicionado uma janela sobre "Sentidos padrões" de um personagem.</
                p>
                <p>Erros de um poder agora podem ser vistos na própria janela de poder: quando houver erros, o ícone ao lado do título alterará para um de alarme e terá a opção de abrir uma janela exibindo os erros.</p>
                <hr />
                <h3>Interface</h3>
                <p>Ajustado levemente a interface de seleção de ataques para Crítico Aprimorado e Perícias de Combate.</p>
                <p>Adicionado a listagem de características aumentadas no efeito Característica Aumentada, visível na lista de poderes.</p>
                <p>Alguns ajustes de espaçamentos e letras muito grandes.</p>
                <p>Melhorado a aparência do descritor de Variável e a pontuação disponível para o mesmo.</p>
                <p>Adicionado ao poder exibido na lista de poderes ícones listando a quantidade de Modificadores que o poder tem e, a passar o mouse por cima, quais modificadores.</p>
            </section>
        </details>

        <details key={"version-1.8.5"}>
            <summary>Versão 1.8.5</summary>
            <section>
                <p>Corrigido um bug onde trancava o programa quando tentava exportar fichas para um novo portfólio.</p>
            </section>
        </details>

        <details key={"version-1.8.4"}>
            <summary>Versão 1.8.4</summary>
            <section>
                <p>Corrigido um bug onde não estava separando a progressão de personagens dentro do mesmo arquivo.</p>
            </section>
        </details>
        
        <details key={"version-1.8.3"}>
            <summary>Versão 1.8.3</summary>
            <section>
                <p>Corrigido a cor das janelas Modal para ter cor padrão branco. Anteriormente, a cor preta acabava ocultando o texto por causa do fundo da janela.</p>
            </section>
        </details>

        <details key={"version-1.8.2"}>
            <summary>Versão 1.8.2</summary>
            <section>
                <p>Corrigido um bug onde o nome do personagem não ia para a ficha.</p>
                <p>Ajustado a página de Versão. Estava desatualizada.</p>
                <p>Ajustado em Variável para ficar melhor exposto a quantidade de pontos disponível e o campo de descritor auto-limitante.</p>
                <p>Ajustado a cor nas seções de Arranjo de Equipamentos e de Múltiplos Equipamentos, que fazia difícil ler os campos.</p>
            </section>
        </details>

        <details key={"version-1.8.1"}>
            <summary>Versão 1.8.1</summary>
            <section>
                <p>Ajustado bug onde acusava quebra de Nível de Poder em Perícias, mesmo quando o personagem aumentou seu Nível de Poder em Progressão.</p>
                <p>Consertado progressão que começava sempre com o avanço de ao menos 1 ponto de personagem e 1 nível de poder.</p>
                <p>Adicionado opção de encolher a seção de Modificações ou de Vantagens (ou ambas) em Característica Aumentada.</p>
            </section>
        </details>

        <details key={"version-1.8.0"}>
            <summary>Versão 1.8.0</summary>
            <section>
                <p>Criado uma página pré-novo Personagem, onde você pode configurá-lo, ver seus limites na criação, e poder adicionar modelos de personagem (abaixo).</p>
                <p>Adicionado Modelos de Ficha: modelos de personagens para dar pontapé inicial com algumas configurações. Esses são modelos raciais e sobrenaturais, e mais serão adicionados no futuro. No momento, temos Construto e todos do Supernatural Handbook (Ex: Fantasmas, Vampiros, Licantropos, Robôs, etc.).</p>
                <p>Na tela de seleção de Efeitos ou Poderes, agora você pode filtrar entre as origens dos Poderes Prontos, como os Livros do Perfis de Poder ou simplesmente ver toda a lista.</p>
                <p>Adicionado os poderes de Perfis de Poder: Poderes Gravitacionais.</p>
                <p>Adicionado a opção de reordenar personagens (no Menu da tela, Personagens → Reordenar Personagens).</p>
                <p>Ajustado a falta da exibição das fichas extras (Invocações, Metamorfoses, Capangas e Parceiros) de um personagem no seu formato PDF.</p>
                <p>Adicionado uma segunda versão da ficha em PDF, chamada pessoalmente de "Ficha Compacta".</p>
                <p>Corrigido a ausência do extra "Duração Aumentada" para camuflagem.</p>
                <p>Corrigido um erro onde o gênero do personagem sumia quando carregava a ficha.</p>
                <p>Corrigido um erro onde troca de personagens na página de Perícias não atualizava os valores e as perícias exibidas.</p>
                <p>Ajustado a interface em alguns pequenos itens, como botão de adicionar Poder Copiado na listagem de Efeitos e Poderes, o tamanho da lista de Efeitos, ajustado o campo de exibição do gasto em Múltiplos Poderes, entre outros.</p>
                <p>Ajustado "Capangas Múltiplos", aparentemente com pontuação e cálculo incorreto.</p>
                <p>Adicionado "Levantamento de Carga" à contagem de carga do personagem.</p>
                <p>Ajustado a interface em Equipamentos, podendo estar desalinhado. Também ajustado que certos equipamentos não apareciam em sua lista no formato PDF.</p>
                <p>Ajustado que adicionar Ataque de Perícia na lista de ataques não atualizava na ficha. Também ajustado o nome da Perícia quando removido os poderes dela.</p>
                <p>Adicionado a opção de copiar Veículos e Quartéis-Generais.</p>
            </section>
        </details>

        <details key="version-1.7.2">
            <summary>Versão 1.7.2</summary>
            <section>
                <p>Consertado um bug onde se tu mudasse a distância de um poder, a perícia que continha ele continuava a contabilizar bônus.</p>
                <p>Apresentou-se um bug no Quiz que estava quebrando o programa, então foi necessário um quickfix.</p>
                <p>Além disso, fiz o ajuste para que o Benefício Ambidestria estivesse sem campo de texto e o botão de Poder Copiado está atualizado em novo formato.</p>
            </section>
        </details>

        <details key={"version-1.7.2"}>
            <summary>Versão 1.7.1</summary>
            <section>
                <p>Consertado um bug onde não adicionava Poderes Prontos.</p>
            </section>
        </details>

        <details key={"version-1.7"}>
            <summary>Versão 1.7</summary>
            <section>
                <h3>Features</h3>
                <p>Adicionado a graduação separada em "Compreender" para "Ler Todos Idiomas". É necessário ter "Idiomas" para ter ela.</p>
                <p>Criado um menu especial ao lado do nome do poder para adicionar itens: Descritores, Descrição, Vantagens, Poderes Alternativos e Esforços Extras. Isso substitui esses campos que ficavam na parte de baixa da página do Poder.</p>
                <p>Criado no menu especial opção de Copiar o Poder, substituindo o botão no topo do painel de Poder.</p>
                <p>Permite-se agora ativar Poderes Alternativos dentro de Poderes, assim como os mesmos são agora vistos pelo restante da ficha, como ativar Característica Aumentada de poder alternativo de um item.</p>
                <p>Adicionado o Modificador "Engatilhado (Variável)". Precisa ao menos ter uma graduação em Engatilhado.</p>
                <p>Adicionado Benefícios de Escavação.</p>
                <h3>BUG FIXES</h3>
                <p>Opção para poder "Movimento", "Andar na Água", estava com apenas uma opção de uma (1) graduação.</p>
                <p>Consertado bug onde acusava erro em Defesas quando quebrava o Nível de Poder, sem considerar Progressão do Personagem.</p>
                <p>Consertado bug onde se eu removesse o extra "Ataque" ou "Afeta Outros", tendo ambos, mudava o alcance do Poder para Pessoal novamente.</p>
                <p>Consertado bug onde trocar de personagens não atualizava seu tipo (PdM ou PJ) na seção de Configuração.</p>
                <h3>DESIGN</h3>
                <p>Dado um geral no painel de Poderes. Alterado fundo branco por um melhor aos olhos.</p>
                <p>Deixado de forma mais embelezada e explícita as graduações de um Poder a ser editada.</p>
                <p>Adicionado um "slide-in" e "slide-out" para Complicações e Progressão.</p>
                <p>Embelezado o painel de Erros para estar separado as fichas e seus erros.</p>
                <p>Padronizado o tamanho de certos itens e botões, que poderiam estar diversos em várias páginas.</p>
                <p>Embelezada painéis de Veículos e Quartéis-Generais.</p>
                <p>A fins de evitar bugs, alterado para que aumento de Tamanho, Resistência e Defesa para Veículos e Quartéis-Generais sejam através apenas de botões.</p>
                <p>Criado botões maiores e mais descritivos para o painel de adicionar de Perícias, adicionar Poderes, adicionar Modificadores, adicionar Opções de Poder, adicionar Vantagens, adicionar Quartéis-Generais.</p>
                <p>Alterado para que os botões de Extração e Importação estejam mais distintos.</p>
                <p>Embelezado a ficha de impressão. Adicionado campo para Condições e Ferimentos.</p>
            </section>
        </details>
    </div>
    </Modal>
}