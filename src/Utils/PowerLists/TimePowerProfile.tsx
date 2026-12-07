import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, Damage, MultiplePowers, Power, PowerOptions, Summon } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";

export const _timePowerProfile: Power[] = timePowerProfile();

export function timePowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // CONGELAR NO TEMPO ◙ TIME FREEZE
    let timeFreeze: Affliction = PowerBuilder.createAffliction('Congelar no Tempo', 1, 1, 'Vontade', 'Vontade', 'Tonto', 'Atordoado', 'Incapacitado');
    timeFreeze.extras.push(ModFactory.createCumulative());
    timeFreeze.descriptionElement = <>
        <p>Você aprisiona um alvo em uma “bolha” de tempo parado, ou muito lento, essencialmente congelando-o da perspectiva do mundo exterior. Você deve tocar o alvo por  padrão. Se você pode usar este poder à distância, aplique os modificadores de Alcance ou Alcance de Percepção.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa (congelar tempo; Resistido e Superado por Vontade; Tonto, Atordoado, Incapacitado) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(timeFreeze);


    // EMBOSCADA TEMPORAL ◙ TEMPORAL AMBUSH
    let temporalAmbush: Damage = PowerBuilder.createDamage('Emboscada Temporal', 3);
    temporalAmbush.flats.push(ModFactory.createVariableDescriptor(1, 'objetos e perigos oportunos'), ModFactory.createIndirect(4));
    temporalAmbush.descriptionElement = <>
    <p>Ao parar ou desacelerar bastante o tempo, você pode “posicionar” um alvo para um ataque: colocar um objeto para cair sobre ele, por exemplo, ou um projétil para atingi-lo. Quando você reinicia o tempo novamente, da perspectiva do alvo, o ataque aparece do nada. Este poder é frequentemente usado em conjunto com Mudança Temporal, Movimento Temporal e Parar de Tempo, que também se apoiam em parar o tempo.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano, Percepção (objetos e riscos de oportunidade), Indireto 4, Descritor Variável 1 • <span>5 pontos +3 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(temporalAmbush);


    // MANIPULAÇÃO DE IDADE ◙ AGE MANIPULATION
    let ageManipulation: Affliction = PowerBuilder.createAffliction('Manipulação de Idade', 1, 1, 'Fortitude', 'Fortitude', 'Prejudicado', 'Desabilitado', 'Transformado');
    ageManipulation.extras.push(ModFactory.createCumulative());
    ageManipulation.descriptionElement = <>
    <p>Exercendo controle sobre uma porção de tempo discreta, você pode fazer com que um alvo envelheça ou se torne mais jovem rapidamente, até mesmo a ponto de morrer (ou não nascer) em que ele deixaria de existir! O principal efeito deste poder é retirar algumas das capacidades do alvo: reduzindo as habilidades físicas devido à extrema idade ou juventude, talvez até reduzindo ou removendo habilidades mentais devido à enfermidade ou imaturidade. Em última análise, os efeitos mecânicos são semelhantes. Se você pode deslocar o envelhecimento de um alvo para frente e para trás, aplique 1 graduação do modificador Descritor de Variável.</p>
    <p>Por padrão, esse poder funciona apenas em serevs vivos que puder tocar. Se você não precisa tocar no alvo, aplique a Alcance ou Alcance de Percepção. Se você também pode envelhecer objetos rapidamente, a ponto de fazer com que eles quebrem e se deteriorem, também aplique o modificador Afeta Objetos.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa (envelhecimento; Resistido e Superado por Fortitude; Prejudicado, Desabilitado, Transformado) • <span>2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(ageManipulation);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // ATEMPORAL ◙ TIMELESS
    let timeless: PowerOptions = PowerBuilder.createImmunity('Atemporal', OptionsFactory.immunityCustom(5, 'Efeitos Temporais'));
    timeless.descriptionElement = <>
        <p>Você é um ponto “fixo” no tempo, completamente não afetado por sua passagem ou quaisquer outros efeitos temporais. Esse poder inclui imunidade ao envelhecimento com a passagem normal do tempo. Também pode incluir os benefícios dos recursos Bastião Temporal e Memória Temporal (consulte Características), dependendo de como a viagem no tempo funciona no cenário. As formas mais extremas desse poder incluem os benefícios da Cura Acelerada e até mesmo da Imortalidade, dando a você uma tendência natural de voltar ao seu estado “fixo” quando sua condição é alterada por danos ou ferimentos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 5 (efeitos temporais) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;;
    powerList.push(timeless);

    // ESQUIVA TEMPORAL ◙ TEMPORAL SIDESTEP
    let temporalSidestepImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Ataques', OptionsFactory.immunityCustom(40, 'Ataques visando Esquiva ou Aparar'));
    temporalSidestepImmunity.flats.push(ModFactory.createQuirk(1, 'Não contra ataques surpresas'))
    temporalSidestepImmunity.extras.push(ModFactory.createSustained());
    temporalSidestepImmunity.flaws.push(ModFactory.createConcentrationFlaw())
    let temporalSidestepTeleport: Power = PowerBuilder.createTeleport('Teleporte Reativo');
    temporalSidestepTeleport.flats.push(ModFactory.createTrigger(1, 'Quando atacado'));

    let temporalSidestep: MultiplePowers = PowerBuilder.createMultiplePowers('Esquiva Temporal', temporalSidestepImmunity, temporalSidestepTeleport);
    temporalSidestep.descriptionElement = <>
        <p>Você pode escapar de ataques parando o tempo, saindo do caminho do ataque “congelado” e reiniciando o tempo novamente, fazendo parecer que você se moveu mais rápido do que o olho pode acompanhar ou simplesmente se teletransportou de um lugar para outro. Esse poder requer algum esforço consciente de sua parte, para saber quando parar o tempo e se mover, por isso é inútil contra ataques que você não pode perceber ou que o pegam de surpresa.</p>
        <p><b>Observação:</b> O poder original utilizava "Teleporte com Reação", mas essa configuração não é possível dado que Teleporte é ação de movimento, não padrão ou livre, para receber o extra Reação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 80 (Ataques visando Esquiva ou Aparar) Concentração, Peculiaridade (não contra ataques surpresa); Teleporte 1 (Gatilho [quando atacado]) • <span>19 pontos + 3 pela primeira graduação em teleporte e +2 pontos por graduação adicional em Teleporte</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(temporalSidestep);

    // FASEAMENTO TEMPORAL ◙ TEMPORAL PHASE
    let temporalPhase: Power = PowerBuilder.createInsubstantial('Faseamento Temporal', 4);
    temporalPhase.descriptionElement = <>
        <p>Alterando-se apenas um momento para “fora de fase” do tempo comum, você se torna uma imagem fantasma imaterial, capaz de passar por objetos sólidos e imune a danos. Algumas formas de Faseamento Temporal também o tornam indetectável para qualquer pessoa existente no tempo normal. Neste caso, adicione Camuflagem 10 ao poder, dando a você total ocultação de todos os sentidos, exceto os mais exóticos e específicos, como Sentir o Tempo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Intangibilidade 4 • <span>20 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(temporalPhase);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO TEMPORAL ◙ TEMPORAL SHIFT
    let temporalShift: Power = PowerBuilder.createTeleport('Movimento Temporal');
    temporalShift.extras.push(ModFactory.createTeleportAccurate());
    temporalShift.flaws.push(ModFactory.createLimited(1, 'Limitado a lugares que você pode alcançar fisicamente'));
    temporalShift.descriptionElement = <>
        <p>Ao parar o tempo, movendo-se para um ponto diferente e reiniciando o fluxo do tempo novamente, faz com que pareça como se tivesse “pulado” de um local para outro sem cruzar o espaço entre eles — mesmo que realmente tenha feito isso “fora” do tempo normal. A graduação do poder não é tecnicamente a distância que você pode percorrer, é o tempo que você tem para se mover enquanto o tempo está parado para todos os outros.</p>
        <p className="power_effects__description"><span>Efeito:</span> Teleporte Acurado, Limitado a lugares que você pode alcançar fisicamente • <span>2 pontos por graduação </span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(temporalShift);

    // Ataque de Teleporte em alcance Percepção (Resistido por [escolha uma defesa quando comprar o efeito]), Limitado a coisas que você pode mover fisicamente
    let manipulativeTemporalShift: Power = PowerBuilder.createTeleport('Movimento Temporal Manipulativo');
    manipulativeTemporalShift.extras.push(ModFactory.createAttack('Esquiva'), ModFactory.createIncreasedRange(2));
    modifiersTreatment(manipulativeTemporalShift, ...manipulativeTemporalShift.extras);
    manipulativeTemporalShift.flaws.push(ModFactory.createLimited(1, 'Limitado a coisas que você pode mover fisicamente'));
    manipulativeTemporalShift.descriptionElement = <>
        <p>Ao parar o tempo, movendo-se para um ponto diferente e reiniciando o fluxo do tempo novamente, faz com que pareça como se tivesse “pulado” de um local para outro sem cruzar o espaço entre eles — mesmo que realmente tenha feito isso “fora” do tempo normal. A graduação do poder não é tecnicamente a distância que você pode percorrer, é o tempo que você tem para se mover enquanto o tempo está parado para todos os outros.</p>
        <p>Você também pode ser capaz de levar outros objetos ou pessoas com você quando se move “fora” do tempo. Nesse caso, aplique os modificadores Alcance de Percepção e Ataque a este poder. Isso permite que você, por exemplo, pegue algo da mão de alguém (ou de uma mesa, etc.), fazendo com que “desapareça” em sua perspectiva, ou mover uma pessoa congelada de um local para outro, fazendo-a “pular” de um lugar para outro como você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Teleporte, Ataque, Percepção (Resistido por [escolha uma defesa quando comprar o efeito]), Limitado a coisas que você pode mover fisicamente • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;;
    powerList.push(manipulativeTemporalShift);

    // Ataque de Teleporte em alcance Percepção, Área Explosão, Limitado a coisas que você pode mover fisicamente • 5 pontos por graduação
    let finalTemporalShift: Power = PowerBuilder.createTeleport('Movimento Temporal Manipulativo em Área');
    finalTemporalShift.extras.push(ModFactory.createAttack('Esquiva'), ModFactory.createIncreasedRange(2), ModFactory.createArea(1, 'Explosão'));
    modifiersTreatment(finalTemporalShift, ...finalTemporalShift.extras);
    finalTemporalShift.flaws.push(ModFactory.createLimited(1, 'Limitado a coisas que você pode mover fisicamente'));
    finalTemporalShift.descriptionElement = <>
        <p>Ao parar o tempo, movendo-se para um ponto diferente e reiniciando o fluxo do tempo novamente, faz com que pareça como se tivesse “pulado” de um local para outro sem cruzar o espaço entre eles — mesmo que realmente tenha feito isso “fora” do tempo normal. A graduação do poder não é tecnicamente a distância que você pode percorrer, é o tempo que você tem para se mover enquanto o tempo está parado para todos os outros.</p>
        <p>Você também pode ser capaz de levar outros objetos ou pessoas com você quando se move “fora” do tempo. Nesse caso, aplique os modificadores Alcance de Percepção e Ataque a este poder. Isso permite que você, por exemplo, pegue algo da mão de alguém (ou de uma mesa, etc.), fazendo com que “desapareça” em sua perspectiva, ou mover uma pessoa congelada de um local para outro, fazendo-a “pular” de um lugar para outro como você.</p>
        <p>A versão final desse poder permite que você “reorganize” qualquer coisa em uma área inteira, configurando uma ampla gama de eventos em movimento para quando o tempo retomar seu fluxo normal. Com o modificador Área, você pode mudar coisas ao redor de qualquer alvo. Da perspectiva de outros, tudo “salta” para locais diferentes instantaneamente.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ataque de Teleporte em alcance Percepção, Área Explosão, Limitado a coisas que você pode mover fisicamente • <span>5 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;;
    powerList.push(finalTemporalShift);

    // PORTAL DE TEMPO ◙ TIME PORTAL
    let timePortal: Power = PowerBuilder.createMovement('Portal do Tempo', OptionsFactory.movementTimeTravel(3));
    timePortal.extras.push(ModFactory.createCustomExtraPerRank(2, 'Portal'));
    timePortal.descriptionElement = <>
        <p>Você pode abrir um portal ou portão para um ponto diferente no tempo, permitindo que você ou outros passem por ele e viajem até aquele momento. Os efeitos exatos da viagem no tempo dependem da natureza do cenário, consulte a seção Mudança Temporal.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 3 (Viagem no tempo 3), Portal • <span>15 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(timePortal);

    // VIAGEM TEMPORAL ◙ TIME TRAVEL
    let timeTravel: Power = PowerBuilder.createMovement('Viagem Temporal', OptionsFactory.movementTimeTravel(1, 'Um lugar específico no tempo'));
    timeTravel.descriptionElement = <>
        <p>Você pode transportar a si mesmo (e qualquer coisa que estiver vestindo ou carregando) para um ponto diferente no tempo. Os efeitos exatos da viagem no tempo dependem da natureza do cenário, consulte a seção Mudança Temporal. Aplique o extra de Massa Aumentada, se puder transportar cargas ou passageiros adicionais ao viajar no tempo.</p>
        <p>Os poderes Portal do Tempo e Viagem no Tempo são frequentemente fornecidos tanto por veículos, máquinas do tempo ou cápsulas de viagem no tempo, quanto por quartéis-generais, instalações com algum tipo de portal do tempo, fornecendo uma maneira útil de regulá-los.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento (Viagem no tempo) • <span>2 pontos por graduação até a graduação 3 (6 pontos)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(timeTravel);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILIDADES
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // CURA ACELERADA ◙ ACCELERATED HEALING
    let acceleratedHealing: Power = PowerBuilder.createRegeneration('Cura Acelerada');
    acceleratedHealing.descriptionElement = <>
        <p>Acelerando seu próprio processo de cura natural, você pode se recuperar de lesões em instantes.</p>
        <p className="power_effects__description"><span>Efeito:</span> Regeneração • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(acceleratedHealing);

    // DUPLICATA TEMPORAL ◙ TEMPORAL DUPLICATION
    let temporalDuplication: Summon = PowerBuilder.createSummon('Duplicata Temporal');
    temporalDuplication.extras.push(ModFactory.createSummonHeroic());
    temporalDuplication.descriptionElement = <>
        <p>Dando um “passinho de lado” no tempo ou invocando versões de si mesmo de linhas do tempo paralelas, você pode não apenas encontrar a si mesmo, mas formar uma equipe consigo mesmo, ou vários de você, conforme o caso.</p>
        <p>Veja o poder Duplicata na seção Poderes de Invocação para detalhes adicionais. Este poder pressupõe que suas duplicatas temporais pensam e agem de maneira muito semelhante a você e lhe são naturalmente amigáveis. Você não sofre nenhum efeito nocivo de nada que aconteça com elas, já que elas não são “realmente” você, mas suas versões de outras linhas do tempo. A estreita conexão entre duplicatas temporais pode exigir a falha Retroalimentação no poder. O potencial das duplicatas serem ligeiramente diferentes de você permite pequenas diferenças nas características do jogo. Se você puder invocar uma duplicata do futuro (ou uma linha do tempo com conhecimento mais avançado), o mestre pode escolher tratar isso como um uso de inspiração de pontos heroicos (Manual Mutantes & Malfeitores, página 21).</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar Duplicata, Heroico • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(temporalDuplication);

    // INVOCAÇÃO TEMPORAL ◙ TEMPORAL SUMMONING
    let temporalSummoning: Summon = PowerBuilder.createSummon('Invocação Temporal');
    temporalSummoning.extras.push(ModFactory.createSummonVariableType(2, 'seres históricos'));
    temporalSummoning.descriptionElement = <>
        <p>Você invoca ajuda de outro lugar no fluxo de tempo. Esse poder pode variar desde a habilidade de convocar soldados de diferentes pontos da história, invocar dinossauros e outras criaturas de eras passadas, ou mesmo chamar seres de um futuro distante (ciborgues, alienígenas ou formas de vida superavançadas). O poder básico invoca um único ser como um capanga: aplique os modificadores de Invocação do Manual Mutantes & Malfeitores para personalizar o poder, incluindo invocar seres heroicos ou uma Horda de múltiplos capangas.</p>
        <p>Vilões com este poder podem ter acesso a vastos exércitos de capangas temporais como uma ferramenta de trama, o que realmente não vale a pena ser considerado um poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocação, Tipo Variável (Amplo +2: seres históricos) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(temporalSummoning);

    // PARAR O TEMPO ◙ TIME STOP
    let timeStopQuickness: Power = PowerBuilder.createQuickness('Rapidez', 2);
    timeStopQuickness.flats.push(ModFactory.createSubtle(2), ModFactory.createQuirk(2, 'Limitado a ações rotineiras enquanto ativo'));
    let timeStopSpeed: Power = PowerBuilder.createSpeed('Velocidade', 2);
    timeStopSpeed.flats.push(ModFactory.createSubtle(2), ModFactory.createQuirk(2, 'Limitado a ações rotineiras enquanto ativo'));

    let timeStop: MultiplePowers = PowerBuilder.createMultiplePowers('Parar o Tempo', timeStopQuickness, timeStopSpeed);
    timeStop.descriptionElement = <>
        <p>Pode colocar o tempo em “pausa”, congelando o mundo inteiro e permitindo que você se mova e olhe ao redor livremente. Você não pode afetar nada enquanto o tempo está parado (para isso, veja Emboscada Temporal). Ainda assim, este poder permite uma oportunidade considerável para reconhecimento e vigilância, como Parar o Tempo, entrar em um lugar e dar uma boa olhada ao redor antes de sair e reiniciar o tempo novamente.</p>
        <p>Sua graduação de efeito determina quanto tempo subjetivo você obtém. Com a graduação 9, por exemplo, você tem uma hora “fora” do tempo para fazer as coisas, então o tempo retorna ao seu fluxo normal. O modificador Sutil significa que ninguém percebe que você “se move” quando o tempo para.</p>
        <p className="power_effects__description"><span>Efeito:</span> Rapidez (Sutil 2), Rapidez (Sutil 2), Peculiaridade: Limitado a ações rotineiras enquanto ativo (–4 pontos) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(timeStop);

    // PERCEPÇÃO RÁPIDA ◙ RAPID PERCEPTION
    let rapidPerception: PowerOptions = PowerBuilder.createSenses('Percepção Rápida', 
        OptionsFactory.sensesRapid('Mental'), 
        OptionsFactory.sensesRapid('Olfato'), 
        OptionsFactory.sensesRapid('Tato'), 
        OptionsFactory.sensesRapid('Visão')
    );
    rapidPerception.descriptionElement = <>
        <p>Você acelera sua habilidade de perceber em relação ao fluxo normal do tempo. Cada graduação aumenta sua velocidade de percepção por um fator de 10.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos (rápido, todos os sentidos) • <span>5 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(rapidPerception);

    // REPLAY ◙ REPLAY
    let replay: PowerOptions = PowerBuilder.createSenses('Replay', OptionsFactory.sensesPrecognition());
    replay.flats.push(ModFactory.createFeature(1, 'Refazer eventos'));
    replay.descriptionElement = <>
        <p>Você faz com que o tempo “pule” para trás, essencialmente reproduzindo o passado recente de uma forma que permita que os eventos ocorram de forma diferente para um resultado diferente. Por exemplo, depois que uma vítima é atingida por um carro que se aproxima, você pode repetir o momento em que a vítima sai da calçada, dando-lhe a oportunidade de intervir e salvá-la.</p>
        <p>Em termos de jogo, esse poder é uma Característica adicionada à Precognição; você ganha conhecimento do futuro vivenciando-o e pode usar esse conhecimento para “refazer” certos eventos, tentando fazer com que sejam diferentes. Você pode fazer isso uma vez por sessão de jogo por graduação na Característica.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 4 (Precognição), Característica 1 (refazer eventos) • <span>5 pontos +1 ponto por graduação de Característica adicional</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(replay);

    // SENTIR O TEMPO ◙ TIME SENSE
    let timeSense: PowerOptions = PowerBuilder.createSenses('Sentir o Tempo', OptionsFactory.sensesAwareness('Efeitos Temporais'));
    timeSense.descriptionElement = <>
        <p>Você pode sentir distúrbios temporais e o uso dos poderes do tempo próximos, com um teste bem-sucedido de Percepção.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (percepção temporal) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(timeSense);

    // VER O FUTURO ◙ SEE THE FUTURE
    let seeTheFuture: PowerOptions = PowerBuilder.createSenses('Ver o Futuro', OptionsFactory.sensesPrecognition());
    seeTheFuture.descriptionElement = <>
        <p>Você tem visões do futuro. São visões mais prováveis de futuros possíveis, dependendo de como a alteração temporal é tratada na série.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 4 (Precognição)• <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(seeTheFuture);

    // VISÃO DO PASSADO ◙ VIEW THE PAST
    let viewThePast: PowerOptions = PowerBuilder.createSenses('Visão do Passado', OptionsFactory.sensesPoscognition());
    viewThePast.descriptionElement = <>
        <p>Você pode perceber o que aconteceu no passado em um local como se estivesse lá, embora não possa interagir ou alterar o que ocorreu. Assim como em Ver o Futuro, o mestre pode querer levar esse poder em consideração ao criar desafios adequados para os heróis.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 4 (pós-cognição) • <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Temporais.</p>
    </>;
    powerList.push(viewThePast);

    return powerList;
}
