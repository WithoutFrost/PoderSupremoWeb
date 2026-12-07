import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import { Affliction, EnhancedTrait, MultiplePowers, Power, PowerOptions, StrengthEffect, Summon, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _technologyPowerProfile: Power[] = technologyPowerProfile();

export function technologyPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Animar Máquinas: Invocar Objeto Animado, Controlado, Tipo Geral (Máquina), Movimentação Individual (veja o arquivo de Poderes de Invocação) • 3 pontos por graduação
    let animateMachines: Summon = PowerBuilder.createSummon('Animar Máquinas');
    animateMachines.extras.push(ModFactory.createSummonControlled(), ModFactory.createSummonVariableType(1, 'Máquinas'));
    animateMachines.flaws.push(ModFactory.createSummonSelfPowered());
    animateMachines.descriptionElement = <>
        <p>Você imbui máquinas, ou peças de máquinas, de vida aparente, transformando-as em Agentes capazes de agir sob seu comando. Essencialmente, você transforma as máquinas afetadas em construtos sob seu controle (consulte Construtos, Manual Muantes & Malfeitores, página 173). Crie a máquina como um construto com graduação de efeito × 15 pontos de poder total. Construtos, como outros agentes, estão sujeitos aos limites de nível de poder da série.</p>
        <p>Este poder assume a habilidade de modificar as máquinas animadas, reconfigurando-as para fornecer quaisquer características ou efeitos razoáveis para o descritor. Então você pode transformar um carro ou mesmo uma pilha de lixo mecânico em um robô, por exemplo. Se não tiver essa capacidade, o mestre pode permitir um Limite adicional no poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar Objeto Animado, Controlado, Tipo Geral (Máquina), Movimentação Individual (veja o arquivo de Poderes de Invocação) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(animateMachines);

    // Controlar Tecnologia: Aflição Cumulativa em Alcance Percepção (Resistido por Vontade, Superado por perícia Tecnologia ou Vontade; Controlado), Limitada apenas ao terceiro grau, Afeta Apenas Objetos, Limitado à Tecnologia • 2 pontos por graduação
    let controlTechnology: Affliction = PowerBuilder.createAffliction('Controlar Tecnologia', 3, 1, 'Vontade', 'Perícia Tecnologia ou Vontade', '', '', 'Controlado');
    controlTechnology.extras.push(ModFactory.createCumulative(), ModFactory.createAffectsOnlyObjects());
    controlTechnology.flaws.push(ModFactory.createThirdDegreeOnly(), ModFactory.createLimited(1, 'Limitado a Tecnologia'));
    controlTechnology.descriptionElement = <>
        <p>Você pode exercer controle sobre os dispositivos e equipamentos tecnológicos de outros personagens. Seu poder não controla as ações do personagem, mas afeta a tecnologia. Isso permite que você faça com que uma arma dispare ou um poder de armadura atue por conta própria, ao contrário dos desejos de seu usuário. O dispositivo não pode fazer nada que normalmente não seja capaz de fazer, como mirar em si mesmo, sem o uso de um poder como o Animar Máquinas (anteriormente). A critério do mestre, a perícia Tecnologia pode ser usada para superar a Aflição deste poder ao invés de um teste de resistência de Vontade, representando alguém reconfigurando ou reiniciando o dispositivo para evitar que você o controle.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa em Alcance Percepção (Resistido por Vontade, Superado por perícia Tecnologia ou Vontade; Controlado), Limitada apenas ao terceiro grau, Afeta Apenas Objetos, Limitado à Tecnologia • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(controlTechnology);

    // Desativar Tecnologia: Nulificar Tecnologia, Área de Explosão (raio de 8 metros), Amplo (Tecnológico), Simultâneo • 4 pontos por graduação
    let deactivateTechnology: Power = PowerBuilder.createNullify('Desativar Tecnologia', 1, 'Tecnologia');
    deactivateTechnology.extras.push(ModFactory.createNullifyBroad(), ModFactory.createNullifySimultaneous(), ModFactory.createArea(1, 'Explosão'));
    deactivateTechnology.descriptionElement = <>
        <p>Você desativa toda e qualquer tecnologia em uma área. Desligar uma máquina específica pode ser simplesmente uma questão de usar o poder tecnológico como um efeito de contra-ataque (consulte Contra-ataque, anteriormente). Este poder tem um alcance mais amplo, afetando todas as tecnologias em uma área particular. Se você pode escolher quais alvos na área são afetados e quais não são, aplique o modificador Seletivo. Caso contrário, você desativa todos os efeitos de tecnologia na área alvo. Se você pode desativar a tecnologia em torno de um ponto à distância, em vez de em um raio ao seu redor, aplique o modificador de Alcance.</p>
        <p className="power_effects__description"><span>Efeito:</span> Nulificar Tecnologia, Área de Explosão (raio de 8 metros), Amplo (Tecnológico), Simultâneo • <span>4 pontos por graduação</span>.</p>
        <p>Ao invés de desligar, você pode fazer com que a tecnologia afetada enlouqueça, ativando e funcionando aleatoriamente. Isso aplica o modificador Aleatório de Nulificar sem alteração no custo.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(deactivateTechnology);

    // Desmantelar: Transformação Contínua à Distância (montar para desmontar) • 4 pontos por graduação
    let disassemble: Power = PowerBuilder.createTransform('Desmantelar', 1, 4, 'Montado para desmontado');
    disassemble.extras.push(ModFactory.createIncreasedDuration());
    modifiersTreatment(disassemble, ...disassemble.extras);
    disassemble.descriptionElement = <>
        <p>Você pode reduzir uma máquina alvo a seus componentes, literalmente fazendo com que ela se desmonte. Esse poder deixa a máquina em pedaços até que ela possa ser remontada. O poder Reunir pode contra-atacar este.</p>
        <p className="power_effects__description"><span>Efeito:</span> Transformação Contínua à Distância (montar para desmontar) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(disassemble);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Corpo de Máquina: Imunidade 30 (efeitos de Fortitude) • 30 pontos
    let machineBody: PowerOptions = PowerBuilder.createImmunity('Corpo de Máquina', OptionsFactory.immunityFortitude());
    machineBody.descriptionElement = <>
        <p>Você é uma máquina ou, pelo menos, tem o corpo de uma, tornando-se imune a muitas das preocupações mundanas das criaturas vivas. Este poder assume que você está se autorreparando até certo ponto, permitindo que você se recupere normalmente dos danos.</p>
        <p className="power_effects__description"><span>Efeito:</span> EFEITO • <span>PONTUAÇÃO</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(machineBody);

    // Mente de Máquina: Imunidade 10 (poderes mentais) • 10 pontos
    let machineMind: PowerOptions = PowerBuilder.createImmunity('Mente de Máquina', OptionsFactory.immunityCommonDescriptor('Poderes Mentais'));
    machineMind.descriptionElement = <>
        <p>Em vez de um cérebro biológico, você tem uma “mente” digital, muito semelhante a um computador de algum tipo. Sua falta de mente lhe dá imunidade total aos poderes que afetam as mentes, ou aplica o modificador Limitado a Meio Efeito se você for parcialmente suscetível. Por outro lado, você pode ser afetado por poderes que funcionam especificamente em computadores. O mestre pode considerar isso uma forma de Perda de Poder para sua Imunidade e lhe recompensar com pontos de vitória pela complicação quando ocorrer.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 10 (poderes mentais) • <span>10 pontos</span>.</p>
        <p>Algumas Mentes de Máquina podem ter imunidades adicionais, tais como perícias de interação ou até mesmo todos os efeitos de Vontade.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(machineMind);


    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Ciberespaço: Movimento 1 (Viagem Dimensional, Ciberespaço) • 2 points
    let cyberspace: PowerOptions = PowerBuilder.createMovement('Ciberespaço', OptionsFactory.movementDimensional(1, 'Ciberespaço'));
    cyberspace.descriptionElement = <>
        <p>Você pode transferir sua consciência, e talvez até seu corpo, para um “mundo” virtual que existe “dentro” de um computador ou rede de computadores, permitindo-lhe interagir com esse mundo como se fosse real e físico: dados e software se manifestam como objetos, outros seres e as interações com eles, afetam os sistemas de computador. O mestre decide se alguma forma de ciberespaço existe no cenário e, em caso afirmativo, como você interage com ele, mas geralmente suas habilidades mentais e perícias como Tecnologia têm o maior impacto. Aplique o modificador Limitado se apenas sua mente viajar pelo ciberespaço, abandonando seu corpo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Viagem Dimensional, Ciberespaço) • <span>2 points</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(cyberspace);

    // Plataforma de Transporte: Voo, Plataforma, Peculiaridade: Requer tecnologia disponível ou peças de máquina (-1 ponto) • 1 ponto para 2 graduações + 1 ponto por graduação adicional
    let transportPlataform: Power = PowerBuilder.createFlight('Plataforma');
    transportPlataform.flats.push(ModFactory.createQuirk(1, 'Requer tecnologia disponível ou peças de máquinas'));
    transportPlataform.flaws.push(ModFactory.createFlightPlataform());
    transportPlataform.descriptionElement = <>
        <p>Você pode transformar a tecnologia ou peças soltas por perto em uma plataforma capaz de carregá-lo no ar. Pode ser autopropelida, usando foguetes ou anti-gravidade, ou levitado por seu próprio poder de animação, uma espécie de “tecnocinesia”. Se a plataforma for um dispositivo regular, em vez de algo que você cria conforme necessário, substitua a Peculiaridade pelo modificador Removível. Caso contrário, você pode montar sua plataforma de transporte com qualquer tecnologia disponível. Este poder geralmente complementa o poder mais amplo Reunir (a seguir).</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo, Plataforma, Peculiaridade: Requer tecnologia disponível ou peças de máquina (-1 ponto) • <span>1 ponto para 2 graduações + 1 ponto por graduação adicional</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(transportPlataform);

    // Salto na Rede: Teletransporte, Acurado, Estendido, Meio (redes) • 3 pontos por graduação
    let networkJump: Power = PowerBuilder.createTeleport('Salto na Rede');
    networkJump.extras.push(ModFactory.createTeleportAccurate(), ModFactory.createTeleportExtended());
    networkJump.flaws.push(ModFactory.createTeleportMedium('Redes'));
    networkJump.descriptionElement = <>
        <p>Você se transforma em dados digitais ou eletricidade para viajar instantaneamente através de um computador ou rede de comunicações, reaparecendo de um dispositivo conectado em seu destino. Se você conseguir ficar “dentro” da rede, veja o poder do Ciberespaço (anteriormente).</p>
        <p className="power_effects__description"><span>Efeito:</span> Teletransporte, Acurado, Estendido, Meio (redes) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(networkJump);


    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILITÁRIOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Cérebro de Computador: Rapidez, Limitado a tarefas mentais; Vantagem Aumentada (Memória Eidética) • 1 ponto + 1 ponto por 2 graduações
    let quickness: Power = PowerBuilder.createQuickness();
    quickness.flaws.push(ModFactory.createQuicknessLimitedOneType('Mentais'));
    let enhancedEideticMemory: EnhancedTrait = PowerBuilder.createEnhancedTrait('Vantagem Aumentada');
    enhancedEideticMemory.enhancedAdvantages.push(AdvFactory.createEideticMemory());

    let computerMind: MultiplePowers = PowerBuilder.createLinkedEffects('Cérebro de Computador', quickness, enhancedEideticMemory);
    computerMind.descriptionElement = <>
        <p>Sua mente funciona como um computador, com memória perfeita e capaz de pensar mais rápido do que um ser humano comum, e até mesmo pode ser um computador! Observe que isso difere do poder Mente de Máquina (anteriormente) por não fornecer nenhuma resistência particular aos poderes mentais, embora os dois poderes sejam encontrados juntos com frequência.</p>
        <p className="power_effects__description"><span>Efeito:</span> Rapidez, Limitado a tarefas mentais; Vantagem Aumentada (Memória Eidética) • <span>1 ponto + 1 ponto por 2 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(computerMind);

    // Interface: Compreender Máquinas 2 • 4 pontos
    let _interface: PowerOptions = PowerBuilder.createComprehend('Interface', OptionsFactory.comprehendMachines());
    _interface.descriptionElement = <>
        <p>Você pode interagir mentalmente com computadores e redes de computadores, operando-os como se você mesmo fosse um computador conectado. Você ainda usa a perícia de Tecnologia para fazer testes de programação ou demais formas interagir com os computadores, embora os personagens geralmente tenham Sábio Tecnológico (a seguir) para acompanhar este poder; vocêtem conhecimento instintivo de como as máquinas funcionam.</p>
        <p>Por padrão, a Interface opera por toque: tanto uma porta de entrada / saída, quanto hub de rede ou dispositivo semelhante. Você pode ter um soquete ou plugue de interface, ou simplesmente tocar no alvo. Se você também pode usar Interface à distância, adicione o efeito Comunicação (Rádio), essencialmente transformando você em uma rede sem fio capaz de se comunicar com computadores dentro de seu alcance.</p>
        <p className="power_effects__description"><span>Efeito:</span> Compreender Máquinas 2 • <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(_interface);

    // Manipular Tecnologia: Mover Objeto 1, Percepção, Preciso, Limitado a Operar máquinas • 3 pontos
    let manipulateTechnology: Power = PowerBuilder.createMoveObjects('Manipular Tecnologia');
    manipulateTechnology.flats.push(ModFactory.createPrecise());
    manipulateTechnology.extras.push(ModFactory.createIncreasedRange());
    modifiersTreatment(manipulateTechnology, ...manipulateTechnology.extras);
    manipulateTechnology.flaws.push(ModFactory.createLimited(1, 'Operar Máquinas'));
    manipulateTechnology.descriptionElement = <>
        <p>Você pode operar a tecnologia à distância sem tocar ou interagir diretamente com ela. Este é um tipo limitado de Animar Máquinas (anteriormente) em que os controles do dispositivo se movem por conta própria, como se opera dos por uma pessoa invisível, mas o próprio objeto não é mais animado do que normalmente é durante a opera ção. Por exemplo, você pode operar um mecanismo para levantar ou abaixar um portão, mas não pode mover um portão que não tenha mecanismo. Este poder também não pode fornecer energia diferente da energia cinéti ca ou “muscular” necessária para mover um mecanismo, portanto, não pode, por exemplo, manipular tecnologia que não tenha uma fonte de energia. Se o poder não tiver nenhum efeito óbvio além da tecnologia alvo operando por conta própria, aplique o modificador Sutil também.</p>
        <p className="power_effects__description"><span>Efeito:</span> Mover Objeto 1, Percepção, Preciso, Limitado a Operar máquinas • <span>3 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(manipulateTechnology);

    // Mascarar Sensores: Camuflagem 10 (todos os sentidos), Limitado à tecnologia • 10 pontos
    let sensorMasking: PowerOptions = PowerBuilder.createConcealment('Mascarar Sensores', OptionsFactory.concealAllVisual(), OptionsFactory.concealAllMental(), OptionsFactory.concealAllAuditory(), OptionsFactory.concealAllOlfactory());
    sensorMasking.flaws.push(ModFactory.createLimited(1, 'Limitado a tecnologia'));
    sensorMasking.descriptionElement = <>
        <p>Você pode “cegar” sensores eletrônicos e dispositivos conectados por computador quanto a sua presença, obtendo camuflagem total. Isso não tem efeito sobre as mentes, apenas a tecnologia, portanto, embora um monitor de segurança não detecte sua presença, um guarda humano ainda pode percebê-lo, desde que esteja presente e não monitorando a área remotamente por meio de tecnologia. Alguns personagens podem até ter Camuflagem Permanente; as máquinas não podem detectá-los!</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem 10 (todos os sentidos), Limitado à tecnologia • <span>10 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(sensorMasking);

    // Rede de Sensores: Sentidos Remotos (Visual e Auditivo), Limitada a Sensores Tecnológicos • 2 pontos por graduação
    let sensorNetwork: Power = PowerBuilder.createRemoteSensing('Rede de Sensores', 1, 3, 'Auditivo e Visual');
    sensorNetwork.descriptionElement = <>
        <p>Você pode perceber através de vários dispositivos sensores e da tecnologia por perto: câmeras de circuito fechado, monitores de segurança, microfones e até mesmo telefones celulares e webcams, exatamente como se estivesse recebendo a saída desses dispositivos. Sua graduação de efeito determina se um dispositivo está ao alcance para que você capte sua saída. Embora o efeito padrão seja a captação de sinais audiovisuais, o mestre pode permitir que sua Rede de Sensores capte outros tipos de entrada, se houver um sensor adequado disponível, especialmente se você também tiver o poder de Interface (anteriormente). A disponibilidade de coisas como sensores químicos, scanners ou semelhantes dentro do alcance de seu poder, geralmente é rara o suficiente para não aumentar seu custo por graduação para contabilizá-los. Se um jogador deseja que um sensor incomum “exista”, esta é uma boa aplicação do uso de Editar Cena para pontos de vitória (Manual Mutantes & Malfeitores, página 20).</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos Remotos (Visual e Auditivo), Limitada a Sensores Tecnológicos • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(sensorNetwork);

    // Reunir: Transformação Contínua à Distância (Peças desmontadas para máquina montada) • 4 pontos por graduação
    let assemble: Power = PowerBuilder.createTransform('Reunir', 1, 4, 'Peças desmontadas para máquina montada');
    assemble.extras.push(ModFactory.createIncreasedDuration());
    modifiersTreatment(assemble, ...assemble.extras);
    assemble.descriptionElement = <>
        <p>Você pode reunir tecnologia instantaneamente a partir de peças, fazendo com que as peças díspares voem por conta própria e se combinem, até mesmo modificando-as para se adequar às necessidades da máquina em particular, como se estivessem trabalhando com ferramentas. Se o mestre permitir, Reunir pode reduzir o tempo necessário para o teste de construção de uma invenção (Manual Mutantes & Malfeitores, página 73) possivelmente criada por um Sábio Tecnológico (veja o poder do Sábio Tecnológico). Se permitido, o mestre pode desejar tratar várias invenções na mesma cena como esforço extra, exigindo fadiga ou pontos heróicos, a fim de equilibrar a velocidade com a qual o personagem pode criá-las.</p>
        <p className="power_effects__description"><span>Efeito:</span> Transformação Contínua à Distância (Peças desmontadas para máquina montada) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(assemble);

    // Sábio Tecnológico: Perícia Aumentada (Tecnologia) • 1 ponto por +2 graduações de perícia
    let techSavant: EnhancedTrait = PowerBuilder.createEnhancedTrait('Sábio Tecnógico', new TraitEnhancement(3011, 'Tecnologia', 2));
    techSavant.descriptionElement = <>
        <p>Você tem uma perícia intuitiva considerável no que diz respeito à tecnologia, e “simplesmente sabe” como trabalhar, operar e até mesmo construir ou reparar a tecnologia sem nenhum treinamento formal ou experiência.</p>
        <p className="power_effects__description"><span>Efeito:</span> Perícia Aumentada (Tecnologia) • <span>1 ponto por +2 graduações de perícia</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(techSavant);

    // Gênio Tecnológico: Vantagem Aumentada (Inventor) • 1 ponto
    let techGenius: EnhancedTrait = PowerBuilder.createEnhancedTrait('Gênio Tecnológico');
    techGenius.enhancedAdvantages.push(AdvFactory.createInventor())
    techGenius.descriptionElement = <>
        <p>Você tem uma perícia intuitiva considerável no que diz respeito à tecnologia, e “simplesmente sabe” como trabalhar, operar e até mesmo construir ou reparar a tecnologia sem nenhum treinamento formal ou experiência.</p>
        <p>Alguns sábios tecnológicos combinam habilidades inventivas extraordinárias com suas epifanias, tornando-os gênios da tecnologia capazes de pegar componentes tecnológicos comuns e montá-los em dispositivos incríveis, embora temporários. Gênios Tecnológicos especialmente brilhantes podem ter o poder Mente de Computador (acelerando o tempo do teste de design para inventar) ou graduações de Rapidez adicionadas ao Gênio Tecnológico, limitado a testes de design (e, portanto, custando 1 ponto de poder por 3 graduações de Rapidez).</p>
        <p className="power_effects__description"><span>Efeito:</span> Vantagem Aumentada (Inventor) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(techGenius);

    // Tecnomorfose: Variável (poderes tecnológicos), Duração Contínua, Ação de Movimento • 9 pontos por graduação
    let technomorph: Variable = PowerBuilder.createVariable('Tecnomorfose', 1, 'Poderes Tecnológicos');
    technomorph.extras.push(ModFactory.createIncreasedDuration(), ModFactory.createVariableAction());
    modifiersTreatment(technomorph, ...technomorph.extras);
    technomorph.descriptionElement = <>
        <p>Você é capaz de transformar a si mesmo — ou partes de si mesmo — em máquinas diferentes, dando-lhe várias capacidades, desde transformar suas mãos ou braços em armas, seus pés ou pernas em foguetes, ou em rodas ou esteiras, ou sua pele em armadura. Cada graduação dá a você 5 pontos de poder para aplicar a diferentes poderes tecnológicos. Você pode realocar esses pontos como uma ação de movimento uma vez a cada rodada, e os pontos alocados permanecem fixos até que você os altere. Tecnomorfos com o modificador Lento podem precisar de modificação em um laboratório.</p>
        <p>Você pode ser composto de nanotecnologia, máquinas microscópicas capazes de se reorganizar em diferentes formas, ou simplesmente capaz de alterar sua estrutura molecular de maneiras diferentes para imitar máquinas e tecnologia. Seus poderes potenciais podem incluir qualquer um dos dados nesta seção, bem como outros poderes com o descritor de tecnologia encontrado em outras seções.</p>
        <p className="power_effects__description"><span>Efeito:</span> Variável (poderes tecnológicos), Duração Contínua, Ação de Movimento • <span>9 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Tecnológicos.</p>
    </>;
    powerList.push(technomorph);

    return powerList;
}