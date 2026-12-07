import * as Powerbuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, MultiplePowers, Power, PowerOptions, Variable } from "../../Types/CharactersTraits/Power";

export const _metaPowersProfile: Power[] = metaPowersProfile();

export function metaPowersProfile(): Power[] {
    let powerList: Power[] = [];

    // Controle de Poder: Aflição Cumulativa em Distância Percepção (Resistido e Superado Por Vontade; Controlado), Grau Limitado (Terceiro Apenas), Limitado À Controle Poderes do Alvo • 2 pontos por graduação

    let powerControl: Affliction = Powerbuilder.createAffliction('Controle de Poder', 3, 1, 'Vontade', 'Vontade', '', '', 'Controlado');
    powerControl.extras.push(ModFactory.createCumulative());
    powerControl.flaws.push(ModFactory.createThirdDegreeOnly(), ModFactory.createLimited(1, 'Limitado a controle dos poderes do alvo'));
    powerControl.descriptionElement = <>
        <p>Você pode exercer controle sobre os poderes de um sujeito, essencialmente fazendo-os trabalhar sob seu comando. Você pode fazer um ligar ou desligar ou mudar a forma como está sendo usado dentro dos parâmetros normais de Poderes. Você não controla o corpo do sujeito, entretanto, os alvos mantêm suas ações normais e sua capacidade de visar certos poderes pode ser limitada. Por exemplo, você pode ligar os feixes de laser de um alvo, mas não controlar para onde o alvo está olhando. Por outro lado, você pode controlar os poderes indiretos ou de percepção de um alvo para afetar qualquer coisa em seu alcance normal (a menos que o alvo opte por bloquear os sentidos de mira do poder).</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa em Distância Percepção (Resistido e Superado Por Vontade; Controlado), Grau Limitado (Terceiro Apenas), Limitado À Controle Poderes do Alvo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerControl);

    // Nêmesis: Variável (Poderes Adequado a um oponente), Ação de Movimento, Limitado: Escolha de Poderes • 7 pontos por graduação.
    let nemesis: Variable = Powerbuilder.createVariable('Nêmesis', 1, 'Poderes adequados ao oponente');
    nemesis.extras.push(ModFactory.createVariableAction());
    nemesis.flaws.push(ModFactory.createLimited(1, 'Escolha de poderes limitada'));
    nemesis.descriptionElement = <>
        <p>Nêmesis é um poder adaptativo, concedendo-lhe as características necessárias para superar um determinado oponente. Quando você designa um oponente como o catalisador do poder e exerce um momento de concentração, seu poder de Nêmesis é reatribuído, concedendo-lhe características destinadas a visar as fraquezas desse oponente e protegê-lo de seus pontos fortes. Aplique os modificadores de Ação Livre ou Reação para permitir que você realoque seu poder de Nêmesis mais rapidamente ou em resposta às ações de um inimigo.</p>
        <p>Alguns personagens podem ter uma complicação de perda de poder associada ao seu poder Nêmesis: se enfrentam mais de um oponente de cada vez, seu poder Nêmesis não funciona em absoluto!</p>
        <p className="power_effects__description"><span>Efeito:</span> Variável (Poderes adequados ao oponente), Ação de Movimento, Limitado (escolha de poderes limitada) • <span>7 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(nemesis);

    // Nulificação de Poder: Nulificar • 1 ponto por graduação
    let powerNullification: Power = Powerbuilder.createNullify('Nulificação de Poder', 1, 'Poderes de determinado descritor');
    powerNullification.descriptionElement = <>
        <p>Você desliga os poderes de um alvo, tornando-os inutilizáveis até que o alvo supere o seu efeito de Nulificar Poder. Por padrão, um Nulificar Poder afeta qualquer poder de um descritor específico (ver Nulificar, Módulo Básico, página 118). Você pode aplicar o Extra amplo para permitir descritores de Poderes mais amplos, e o Extra simultâneo para que a anule todos os efeitos de Poder do seu descritor de uma só vez.</p>
        <p className='power_effects__description'><span>Efeito:</span> Nulificar • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerNullification);

    // Campo de Nulificação: Nulificar Área Explosão, Concentração, Simultânea • 4 pontos por graduação
    let nullificationField: Power = Powerbuilder.createNullify('Campo de Nulificação', 1, 'Poderes de determinado descritor');
    nullificationField.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createNullifyConcentration(), ModFactory.createNullifySimultaneous());
    nullificationField.descriptionElement = <>
        <p>Você desliga os poderes de um alvo, tornando-os inutilizáveis até que o alvo supere o seu efeito de Nulificar Poder. Por padrão, um Nulificar Poder afeta qualquer poder de um descritor específico (ver Nulificar, Módulo Básico, página 118). Você pode aplicar o Extra amplo para permitir descritores de Poderes mais amplos, e o Extra simultâneo para que a anule todos os efeitos de Poder do seu descritor de uma só vez.</p>
        <p>Para um Campo de Nulificação aplique os modificadores de Área, Concentração e Simultânea. Você cria uma área na qual todos os efeitos de poder de um descritor em particular são anulados, desde que você se concentre. Aplique o modificador Sustentado se a manutenção do Campo de Nulificação for uma ação livre para você, e Amplo se isso afetar um descritor amplo como poderes mutantes ou tecnológicos. Observe que você pode criar um Campo de Nulificação em qualquer lugar dentro da distância normal; se você estiver limitado a criar o campo em um raio ao seu redor, aplicar a falha de Distância Reduzida.</p>
        <p className='power_effects__description'><span>Efeito:</span> Nulificar Área Explosão, Concentração, Simultânea • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(nullificationField);

    // Roubo de Poder: Aflição Cumulativa (Resistido e Superado por Vontade; Poder Prejudicado, Poder Desabilitado, Transformado – Sem Poder); Variável (Poder Perdido pela Aflição), Ação Livre, Dissipação (Com alvo se Recuperando), limitado a alvos aflitos • 9 pontos por graduação
    let stealPowerV1: Affliction = Powerbuilder.createAffliction('Roubo de Poder - Aflição', 1, 1, 'Vontade', 'Vontade', 'Poderes Prejudicados', 'Poderes Desabilitados', 'Transformado - Sem Poderes');
    stealPowerV1.extras.push(ModFactory.createCumulative());
    let variableStolenV1: Variable = Powerbuilder.createVariable('Poderes Copiados', 1, 'Poderes perdidos pela Aflição');
    variableStolenV1.extras.push(ModFactory.createVariableAction(2));
    variableStolenV1.flaws.push(ModFactory.createFades(), ModFactory.createLimited(1, 'Limitado aos poderes dos alvos da Aflição'));

    let powerStealV1: MultiplePowers = Powerbuilder.createMultiplePowers('Roubo de Poder', stealPowerV1, variableStolenV1);
    powerStealV1.descriptionElement = <>
        <p>Você “rouba” os poderes de um alvo e ganha a capacidade de usar esses poderes você mesmo de forma temporária. A forma padrão de Roubo de Poder exige que você toque o alvo. Você ganha poderes na proporção direta da quantidade que os poderes do alvo são enfraquecidos e depois os perde quando o alvo recupera as graduações do poder enfraquecido. Certas Complicações podem estar associadas ao Roubo de Poder, particularmente assumir algumas das próprias complicações do alvo, sejam psicológicas ou físicas.</p>
        <p className='power_effects__description'><span>Efeito:</span> Aflição Cumulativa (Resistido e Superado por Vontade; Poder Prejudicado, Poder Desabilitado, Transformado – Sem Poder); Variável (Poder Perdido pela Aflição), Ação Livre, Dissipação (Com alvo se Recuperando), limitado a alvos da Aflição • <span>2 pontos por graduação da Aflição + 7 pontos por graduação para Variável</span></p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerStealV1);
    
    // Roubo de Poder: Nulificar Poder, Amplo, Simultânea, Distância: Perto, Ligado à Variável (Poderes Perdidos por Nulificar Alvo), Ação Livre, Dissipação (Com alvo se Recuperando), Limitado a Pontos Perdidos por Nulificar Alvo • 9 pontos por graduação
    let stealPowerV2: Power = Powerbuilder.createNullify('Roubo de Poder', 1, 'Poderes do descritor escolhido');
    stealPowerV2.extras.push(ModFactory.createNullifyBroad(), ModFactory.createNullifySimultaneous());
    stealPowerV2.flaws.push(ModFactory.createIncreasedAction());

    let variableStolenV2: Variable = Powerbuilder.createVariable('Poderes Copiados', 1, 'Poderes perdidos pelo Nulificar');
    variableStolenV2.extras.push(ModFactory.createVariableAction(2));
    variableStolenV2.flaws.push(ModFactory.createFades(), ModFactory.createLimited(1, 'Limitado aos poderes dos alvos do Nulificar'));

    let powerStealV2: MultiplePowers = Powerbuilder.createMultiplePowers('Roubo de Poder', stealPowerV2, variableStolenV2);
    powerStealV2.descriptionElement = <>
        <p>Você “rouba” os poderes de um alvo e ganha a capacidade de usar esses poderes você mesmo de forma temporária. A forma padrão de Roubo de Poder exige que você toque o alvo. Você ganha poderes na proporção direta da quantidade que os poderes do alvo são enfraquecidos e depois os perde quando o alvo recupera as graduações do poder enfraquecido. Certas Complicações podem estar associadas ao Roubo de Poder, particularmente assumir algumas das próprias complicações do alvo, sejam psicológicas ou físicas.</p>
        <p>Uma versão tudo ou nada do Roubo de Poder é baseada em Nulificar em vez de Aflição, e ou leva todos os poderes do alvo (até seus pontos Variáveis disponíveis) ou nenhum deles (se o alvo resistir ou superar com sucesso o efeito Nulificar).</p>
        <p className='power_effects__description'><span>Efeito:</span> Nulificar Poder, Amplo, Simultânea, Distância: Perto, Ligado à Variável (Poderes Perdidos por Nulificar Alvo), Ação Livre, Dissipação (Com alvo se Recuperando), Limitado a Pontos Perdidos por Nulificar Alvo • <span>2 pontos por graduação da Aflição + 7 pontos por graduação para Variável</span></p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerStealV2);

    // Adaptação: Variável (Poderes adequados a um ambiente), Reação, Limitado Escolha de Poderes, Limitado (Poderes Não Ofensivos) • 8 pontos por graduação
    let adaptation: Variable = Powerbuilder.createVariable('Adaptação', 1, 'Poderes adequados ao desafio');
    adaptation.extras.push(ModFactory.createVariableAction(3));
    adaptation.flaws.push(ModFactory.createLimited(1, 'Escolha de poderes limitada'), ModFactory.createLimited(1, 'Apenas poderes não ofensivos'));
    adaptation.descriptionElement = <>
        <p>A adaptação é semelhante a Nêmesis (anteriormente), mas afeta situações desafiadoras e não os oponentes. Quando você se encontra em uma situação que é perigosa para você, seu poder lhe permite adaptar-se, ganhando as características necessários para protegê-lo e superar a situação. Por exemplo, se você for subitamente mergulhado em água gelada, você pode se adaptar Imunidade ao Afogamento e ao Frio, bem como às graduações de Natação; ao mergulhar mais fundo, você também adaptaria a Imunidade Pressão e Sentidos (Visão no Escuro). Entretanto, quando você encontra um grande tubarão-branco, sua adaptação não o ajuda, pois é um adversário e não um ambiente.</p>
        <p>Se você tiver as habilidades combinadas de Adaptação e Nêmesis, basta remover o Limite de Poderes Ofensivos, aumentando o custo para 9 pontos por graduação e permitindo que você se adapte tanto aos inimigos quanto aos ambientes.</p>
        <p className='power_effects__description'><span>Efeito:</span> Variável (Poderes adequados ao desafio), Reação, Limitado (Escolha de poderes limitada), Limitado (Apenas poderes não ofensivos) • <span>8 pontos por graduação da Aflição + 7 pontos por graduação para Variável</span></p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(adaptation);

    // Defesa de Poder: Nulificar, Amplo, Reação, Distância Perto, Limitado a Si • 3 pontos por graduação
    let powerDefense: Power = Powerbuilder.createNullify('Defesa de Poder', 1, 'Poderes do descritor escolhido');
    powerDefense.extras.push(ModFactory.createNullifyBroad(), ModFactory.createReaction('Ao ser atingido com poder de descritor selecionado'));
    powerDefense.flaws.push(ModFactory.createLimited(1, 'Limitado a si'), ModFactory.createReducedRange());
    powerDefense.descriptionElement = <>
        <p>Você tem uma resistência automática aos poderes utilizados sobre ou contra você. Quando visado por um efeito protegido por seu Defesa de Poder, primeiro faça um teste oposto pela sua graduação de poder contra a graduação do efeito atacante. Se você ganhar, o efeito de ataque é contraposto e não o afeta. Se você perder o teste oposto, você ainda receberá seu teste normal de resistência contra o efeito (se houver).</p>
        <p>A Defesa de Poder normalmente se aplica a qualquer efeito de um descritor amplo em particular. O Mestre pode exigir um adicional +1 extra se ele o proteger de todos os efeitos de poder, independentemente do descritor.</p>
        <p className='power_effects__description'><span>Efeito:</span> Nulificar, Amplo, Reação, Disfância Perto, Limitado a Si • <span>3 pontos por graudação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerDefense);

    // Imunização de Poder: Imunidade 2, 5, 10 ou 20 • 1 ponto por graduação
    let powerImmunity: PowerOptions = Powerbuilder.createImmunity('Imunização de Poder', OptionsFactory.immunityCustom(0, 'Poderes de determinado descritor'));
    powerImmunity.descriptionElement = <>
        <p>Você é imune a certos efeitos de poder ou descritores — eles simplesmente não têm efeito quando usados sobre ou contra você. O custo da imunidade de poder baseia se em quão comum é o efeito de energia ou descritor, como designado pelo Mestre com base na série. Veja Imunidade na página 109 do Modulo Básico para exemplos.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 2, 5, 10 ou 20 • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerImmunity);

    // Imunidade Adaptativa: Imunidade 140 (Efeitos de Fortitude, Resistência e Vontade), Limitado a efeitos que você tenha recebido pelo menos uma vez • 70 pontos
    let adaptativeImmunity: PowerOptions = Powerbuilder.createImmunity('Imunidade Adaptativa', OptionsFactory.immunityFortitude(), OptionsFactory.immunityWillpower(), OptionsFactory.immunityToughness());
    adaptativeImmunity.flaws.push(ModFactory.createLimited(1, 'Limitado a efeitos que tenha recebido pelo menos uma vez'));
    adaptativeImmunity.descriptionElement = <>
        <p>Você não pode ser derrotado duas vezes da mesma maneira: uma vez que você tenha sofrido um efeito ou perigo particular, você se adapta, tornando-se imune a ele. Este poder é bastante específico, portanto, se você se adaptar ao dano por explosão de energia de um personagem, ele não o torna necessariamente imune a todos os danos por explosão de energia, a menos que sejam danos com os mesmos descritores. Como em todos os casos que envolvem descritores de efeito, o Mestre julga as aplicações exatas. Acompanhe os vários efeitos aos quais você se tornou imune; o Mestre pode exigir um “reset” à sua energia de tempos em tempos, eliminando efetivamente a lista e recomeçando, como uma complicação de perda de energia. Este grau de imunidade também pode ser limitado aos caracteres controlados pelo Mestre, na discrição do Mestre.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 140 (Efeitos de Fortitude, Resistência e Vontade), Limitado a efeitos que tenha recebido pelo menos uma vez • <span>70 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(adaptativeImmunity);

    // Bússola de Poder: Teleporte, Acurado, Estendido, Limitado a Fonte de Poder mais Próxima • 3 pontos por graduação.
    let powerSeeker: Power = Powerbuilder.createTeleport('Bússola de Poder');
    powerSeeker.extras.push(ModFactory.createTeleportAccurate(), ModFactory.createTeleportExtended());
    powerSeeker.flaws.push(ModFactory.createLimited(1, 'Limitado a fonte de poder mais próxima'));
    powerSeeker.descriptionElement = <>
        <p>Você tem a capacidade de "mirar" para a fonte mais próxima de poderes particulares dentro de seu alcance e se transportar instantaneamente para aquele local. Alguns usam o Bússola de Poder como predadores, encontrando catalisadores para seus outros meta poderes, enquanto outros Bússola de Poder caçam ou rastreiam tipos particulares de inimigos, desde demônios a alienígenas.</p>
        <p>Uma Bússola de Poder pode até mesmo ter uma versão não controlada deste poder, "pulando" para uma determinada fonte de Poder automaticamente, sem nenhum controle sobre quando ela acontece.</p>
        <p className='power_effects__description'><span>Efeito:</span> Teleporte, Acurado, Estendido, Limitado a fonte de Poder mais próxima • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerSeeker);

    // Aumento de Poder: Variável (Aumento Poder Graduação e Modificadores), Afeta Outras, Limitados Outros • 7 pontos por graduação
    let powerEnhancement: Variable = Powerbuilder.createVariable('Aumento de Poder', 1, 'Aumento de graduações de Poder e Modificadores');
    powerEnhancement.extras.push(ModFactory.createAffectsOthersOnly());
    powerEnhancement.descriptionElement = <>
        <p>Você pode aumentar os poderes dos outros. Você tem um reservatório de pontos de poder que você pode alocar para aumentar os níveis de efeito, adicionar extras, e assim por diante. Na versão padrão, você deve tocar no sujeito que deseja melhorar e executar uma ação padrão para usar seu poder. Aplique os modificadores a Distância ou Distância à Percepção se você puder melhorar os indivíduos a uma distância maior, e os modificadores Ação de Movimento ou Ação Livre se você puder fazê-lo mais rapidamente.</p>
        <p className='power_effects__description'><span>Efeito:</span> Variável (Aumento de graduações de poder e modificadores), Afeta Outros, Limitado a Apenas Outros • <span>7 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerEnhancement);

    // Download de Perícias: Variável (Perícias e Vantagens) • 7 por graduações
    let skillDownload: Variable = Powerbuilder.createVariable('Download de Perícias', 1, 'Perícias e Vantagens');
    skillDownload.descriptionElement = <>
        <p>Você tem a capacidade de “baixar” diferentes Perícias em sua mente, ganhando posições temporárias em uma Perícia que você pode “trocar”. Isto pode ser um download literal de Perícia, colocando um “modelo” digital da perícia em seu cérebro (ou um computador conectado), ou pode representar acesso aos Registros Akashic, memória racial, ou algum “campo de conhecimento universal”. A ação necessária para seu efeito variável é o tempo necessário para trocar as perícias existentes por outras; aplique os modificadores Ação Movimento ou Ação Livre a fim de fazê-lo mais rapidamente.</p>
        <p>Para um poder semelhante que afeta outros, veja <i>Transplante de Conhecimento</i> na lista de de Poderes Mentais.</p>
        <p className='power_effects__description'><span>Efeito:</span> Variável (Perícias e Vantagens) • <span>7 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(skillDownload);

    // Mimetizar Perícias: Variável (Perícias e Vantagens Físicas), Ação Livre, Limitado a Traços Visto em Ação, Limitado a Bônus total de Catalisadores • 7 pontos por graduação
    let skillMimicry: Variable = Powerbuilder.createVariable('Mimetizar Perícias', 1, 'Perícias e Vantagens Físicas');
    skillMimicry.extras.push(ModFactory.createVariableAction(2));
    skillMimicry.flaws.push(ModFactory.createLimited(1, 'Limitado a características que tenha assistido em ação'), ModFactory.createLimited(1, 'Limitado ao bônus total dos alvos catalisadores'));
    skillMimicry.descriptionElement = <>
        <p>Você pode duplicar as Perícias físicas de outros simplesmente vendo-as serem executadas uma vez. Por exemplo, depois de assistir a um acrobata de corda bamba, você poderia fazer o mesmo tipo de acrobacia, e depois de observar um mestre de artes marciais, você poderia lutar no estilo deles em seu nível de habilidade. Suas perícias mimetizadas são baseadas em suas próprias habilidades físicas, o que pode torná-lo um pouco menos proficiente do que seu catalisador, mas nunca mais; se sua graduação de habilidade for maior, você ganha menos graduação de perícias, trazendo-lhe mesmo com o bônus total de habilidade de seu catalisador.</p>
        <p className='power_effects__description'><span>Efeito:</span> Variável (Perícias e Vantagens Físicas), Ação Livre, Limitado a características que tenha assistido em ação, Limitado ao bônus total dos alvos catalisadores • <span>7 pontos por graduação</span>.</p>        
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(skillMimicry);

    // Mimetizar Poder: Variável (Poder Possuídos pelos Catalisadores), Limitado a Catalisadores a Distância de Percepção • 6 pontos por graduação
    let powerMimicry: Variable = Powerbuilder.createVariable('Mimetizar Poder', 1, 'Poderes possuídos pelo alvo catalisador');
    powerMimicry.flaws.push(ModFactory.createLimited(1, 'Limitado a poderes de alvos catalisadores no alcance de Percepção'));
    powerMimicry.descriptionElement = <>
        <p>Você pode duplicar os poderes de seu catalisador, dando a si mesmo a capacidade de usar os mesmos poderes com os mesmos efeitos, modificadores e Graduações. Execute uma ação padrão para selecionar um personagem catalisador que você possa perceber (ou sentir com uma habilidade como Detecção de Poder) e realocar seus pontos Variáveis para imitar seus Poderes, até seus pontos disponíveis ou seus custos de poderes, o que for menor. Os poderes duram enquanto você mantém o efeito variável. Aplique os modificadores Ação de Movimento ou Ação Livre para permitir que você reatribua seus pontos Mimetizar Poder mais rapidamente, embora você ainda só possa fazê-lo uma vez por rodada.</p>
        <p className='power_effects__description'><span>Efeito:</span> Variável (Poderes possuídos pelo alvo catalisador), Limitado a poderes de alvos catalisadores no alcance de Percepção • <span>6 pontos por graduação</span>.</p>
        <hr />
        <p><b>Variantes de Mimetizar Poderes</b></p>
        <p>Mimetizar Poder tem uma série de variantes baseadas no tipo de catalisadores que você pode imitar; a versão padrão é para vários poderes sobre-humanos.</p>
        <ul>
            <li><b>Mimetizar Animais:</b> Você está limitado a imitar as características dos animais (isto muitas vezes substitui estar limitado a catalisadores dentro da distância de percepção), permitindo-lhe imitar qualquer animal que você escolher. Algumas mímicas de animais são ainda limitadas a classes específicas de animais, tais como animais da selva ou répteis.</li>
            <li><b>Mimetismo por Contato:</b> Você deve tocar um sujeito para imitá-lo, exigindo um teste bem-sucedido de ataque desarmado para tocar um sujeito não disposto a isso. Isto aplica o modificador de Perto de Alcance ao Poder por –2 custo por graduação. Se o “contato” exigir simplesmente um teste de ataque à distância, aplique um modificador de –1 em vez disso. O teste de ataque é considerado parte da ação necessária para usar o efeito.</li>
            <li><b>Mimetizar Máquinas:</b> Você está limitado a imitar as características das máquinas. Se você realmente se transformar em máquinas diferentes, veja o poder Tecnomorfo no perfil Poderes Tecnológicos. Esta versão frequentemente cai Limitado a catalisadores na distância de percepção.</li>
            <li><b>Mimetizar Materiais:</b> Você imita as propriedades de diferentes substâncias. Isto pode exigir que você toque um material (ver Mimetismo por Contato) a fim de obter suas propriedades. Veja o perfil de Poderes Elementais para os efeitos de Poderes de alguns materiais.</li>
            <li><b>Mimetizar Recordação:</b> Você pode imitar outros usando objetos ligados a eles, como objetos pessoais. Você pode até mesmo imitar alvos que não estão mais vivos usando tais recordações! Substitua “Limitado a Catalisadores em Alcance Percepção” com Limitado a Objetos Ligados ao Catalisador.</li>
            <li><b>Mimetização Vampírica:</b> Você deve consumir parte do catalisador para imitá-lo! Tipicamente, isso é uma quantidade de sangue, mas qualquer material genético pode funcionar. Isto limita o poder como Imitação de Contato (acima) com um Limite adicional, fazendo que, além do contato com catalismo, você deve consumir parte deles. Uma versão mais sombria deste poder pode permiti-lo imitar catalisadores mortos através do consumo deles!</li>
        </ul>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerMimicry);

    // Poder de Detecção: Sentidos 2 (Detecção de Poder, à Distância) • 2 pontos por graduação.
    let powerDetection: PowerOptions = Powerbuilder.createSenses('Poder de Detecção', OptionsFactory.sensesDetection('Poderes', 2));
    powerDetection.descriptionElement = <>
        <p>Você pode detectar a presença de poderes particulares e seus efeitos gerais. Sentidos adicionais — incluindo Agudos, Analíticos e de Rastrear — podem melhorar a capacidade de detecção básica.</p>
        <p className='power_effects__description'><span>Efeito:</span> Sentidos 2 (Detecção de Poder, À Distância) • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(powerDetection);

    // Super Série de Formas: Variável (Série de Formas Características), Contínuo • 8 pontos por graduação
    let serialSuperForms: Variable = Powerbuilder.createVariable('Super Série de Formas', 1, 'Série de Características de Formas diferentes');
    serialSuperForms.extras.push(ModFactory.createIncreasedDuration());
    serialSuperForms.descriptionElement = <>
        <p>Você é capaz de assumir uma série de formas superpoderosas, essencialmente diferentes personagens com suas próprias características de poder. Outras características podem ser diferentes ou permanecer as mesmas; por exemplo, você pode manter seus próprios características mentais em cada forma, ou cada um pode ter características mentais distintas e até personalidades diferentes! Os Super Série de Formas são ideais para complicações ocasionais onde uma nova forma tem uma Fobia, Peculiaridade, Temperatura, ou outra característica de personalidade inesperado.</p>
        <p>Assim como o poder Metamorfo (veja o perfil Poderes de Transformação), isto permite que você realoque pontos de suas características normais também. Essencialmente, você cria um novo personagem para cada forma.</p>
        <p>A ação necessária para reatribuir seu efeito variável é o tempo necessário para assumir uma forma diferente. Normalmente, você deve atribuir pontos a uma graduação de Morfar para a aparência de sua nova forma, a menos que você tenha Metamorfo como um efeito separado (novamente, veja o perfil de Poderes de Transformação). Os Super Séries de Formas são tipicamente Contínuos, o que significa que a forma que você assume é estável, a menos que seu poder seja contrariado ou que você opte por mudar de volta.</p>
        <p className='power_effects__description'><span>Efeito:</span> Variável (Super de Características de formas diferentes), Duração Contínua • <span>8 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Meta Poderes.</p>
    </>;
    powerList.push(serialSuperForms);

    return powerList;
}