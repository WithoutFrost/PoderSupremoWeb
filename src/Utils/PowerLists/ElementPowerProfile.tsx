import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, Damage, MultiplePowers, Power, PowerOptions } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";

export const _elementPowerProfile: Power[] = elementPowerProfile();

function elementPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Corrosivo: Enfraquecer Resistência, Afeta Objetos, Efeito Secundário, Ligado à a Dano, Efeito Secundário • 5 pontos por graduação
    let corrosiveWeaken: Power = PowerBuilder.createWeaken('Enfraquecer', 1, 1, 'Fortitude', 'Resistência');
    corrosiveWeaken.extras.push(ModFactory.createSecondaryEffect(), ModFactory.createAffectsObjects());
    let corrosiveDamage: Damage = PowerBuilder.createDamage();
    corrosiveDamage.extras.push(ModFactory.createSecondaryEffect())

    let corrosive: MultiplePowers = PowerBuilder.createLinkedEffects('Corrosivo', corrosiveDamage, corrosiveWeaken);
    corrosive.descriptionElement = <>
        <p>Você pode criar um poderoso corrosivo que consome qualquer material. Os efeitos de Enfraquecer e Dano ocorrem simultaneamente, e ambos ocorrem novamente na rodada seguinte, aplicando Dano contra a Resistência Enfraquecida. Se você puder projetar um corrosivo à distância, aplique o modificador de Distância Aumentada nos dois efeitos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Enfraquecer Resistência, Afeta Objetos, Efeito Secundário, Ligado à Dano, Efeito Secundário • <span>5 pontos por graduação</span>.</p>
        <p>Um poder semelhante com descritores diferentes é Desintegração, que é a decomposição da matéria em energia, ao invés de outros químicos. Da mesma forma, um tipo mais limitado de Corrosivo é Oxidar, em que você acelera o efeito corrosivo do oxigênio nos materiais (fazendo com que o ferro enferruje quase instantaneamente, por exemplo). Aplique a falha Limitado a Materiais Oxidantes em ambos os efeitos, reduzindo o custo para 3 pontos por graduação.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(corrosive);

    // Enclausurar: Aflição à Distância (Resistido por Esquiva, Superado por Dano; Impedido e Vulnerável, Imobilizado e Indefeso), Condição Extra, Grau Limitado • 2 pontos por graduação
    let encase: Affliction = PowerBuilder.createAffliction('Enclausurar', 2, 1, 'Esquiva', 'Dano', 'Impedido e Vulnerável', 'Imobilizado e Indefeso');
    encase.extras.push(ModFactory.createExtraCondition());
    encase.flaws.push(ModFactory.createLimitedDegree());
    encase.descriptionElement = <>
        <p>Você prende um alvo com faixas transmutadas de algum material, por exemplo, transformando o ar ao redor do alvo em pedra ou aço, geralmente deixando apenas a face ou a cabeça do alvo descoberta.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição à Distância (Resistido por Esquiva, Superado por Dano; Impedido e Vulnerável, Imobilizado e Indefeso), Condição Extra, Grau Limitado • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(encase);

    // Explosão: Dano em Área (Explosão) • 2 pontos por graduação
    let explosion: Damage = PowerBuilder.createDamage('Explosão');
    explosion.extras.push(ModFactory.createArea(1, 'Explosão'));
    explosion.descriptionElement = <>
        <p>Combinando diferentes elementos químicos voláteis ou convertendo uma pequena quantidade de matéria em energia via fissão, você produz uma poderosa explosão. Se a explosão se originar com você ou perto, você não será afetado. Se você puder produzir a explosão à distância, aplique o modificador Distância Aumentada.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano em Área (Explosão) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(explosion);

    // Imolação: Dano (calor), Reação (tocando ou sendo tocado) • 4 pontos por graduação
    let immolation: Damage = PowerBuilder.createDamage('Imolação');
    immolation.extras.push(ModFactory.createReaction('Tocando ou sendo tocado'));
    modifiersTreatment(immolation, ...immolation.extras);
    immolation.descriptionElement = <>
        <p>Você pode aquecer ou inflamar seu próprio corpo, criando uma poderosa reação oxidante, sem nenhum dano a si mesmo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano (calor), Reação (tocando ou sendo tocado) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(immolation);

    // Nuvem de Gás: Aflição em Área (Nuvem) (Resistido e Superador por Fortitude; Fatigado, Exausto, Incapacitado), Cumulativo • 3 pontos por graduação
    let gasCloud: Affliction = PowerBuilder.createAffliction('Nuvem de Gás', 1, 1, 'Fortitude', 'Fortitude', 'Fadigado', 'Exausto', 'Incapacitado');
    gasCloud.extras.push(ModFactory.createArea(1, 'Nuvem'));
    gasCloud.descriptionElement = <>
        <p>Você cria uma nuvem de gás asfixiante ou inerte capaz de sufocar aqueles que estão dentro dela. Você não é afetado por sua própria nuvem de gás, seja deixando um “buraco” no centro imediatamente ao seu redor, ou simplesmente sendo capaz de negar seus efeitos. Certos gases podem infligir condições diferentes; fique à vontade para variar as condições listadas para se adequar a descritores específicos ou para aplicar o modificador de Condições Variáveis (consulte a seção Poderes de Ilusão) para ter a capacidade de produzir uma ampla variedade de nuvens de gases diferentes. Se você puder criar sua nuvem de gás à distância, aplique o modificador Distância Aumentada.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição em Área (Nuvem) (Resistido e Superador por Fortitude; Fatigado, Exausto, Incapacitado), Cumulativo • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(gasCloud);

    // Petrificar: Aflição (Resistido e Superado por Fortitude; Transformado), Limitado a Terceiro Grau, Progressivo • 2 pontos por graduação
    let petrify: Affliction = PowerBuilder.createAffliction('Petrificar', 1, 1, 'Fortitude', 'Fortitude', '', '', 'Transformado');
    petrify.extras.push(ModFactory.createProgression());
    petrify.flaws.push(ModFactory.createThirdDegreeOnly());
    petrify.descriptionElement = <>
        <p>Você transforma um alvo vivo em uma substância sólida e inanimada, geralmente pedra, mas pode ser tranquilamente qualquer tipo de metal como ouro, ferro ou chumbo. Esta versão requer que você toque no alvo. Se você pode petrificar à distância, aplique o modificador Distância Aumentada. Se você pode restaurar um alvo petrificado, adicione o modificador Reversível.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Resistido e Superado por Fortitude; Transformado), Limitado a Terceiro Grau, Progressivo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(petrify);

    // Olhar Petrificante: Aflição (Resistido e Superado por Fortitude; Transformado), em Alcance Percepção, Limitado a Terceiro Grau, Progressivo, Dependente de Sentidos (Visão) • 3 pontos por graduação
    let petrifyingStare: Affliction = PowerBuilder.createAffliction('Olhar Petrificante', 3, 1, 'Fortitude', 'Fortitude', '', '', 'Transformado');
    petrifyingStare.extras.push(ModFactory.createProgression());
    petrifyingStare.flaws.push(ModFactory.createThirdDegreeOnly(), ModFactory.createSenseDependent('Visão'));
    petrifyingStare.descriptionElement = <>
        <p>Você transforma um alvo vivo em uma substância sólida e inanimada, geralmente pedra, mas pode ser tranquilamente qualquer tipo de metal como ouro, ferro ou chumbo. Esta versão requer que você toque no alvo. Se você pode petrificar à distância, aplique o modificador Distância Aumentada. Se você pode restaurar um alvo petrificado, adicione o modificador Reversível.</p>
        <p>Para o clássico “olhar petrificante” como o da Medusa, adicione os modificadores Distância Aumentada até Percepção e Dependente de Sentidos (Visão), permitindo afetar qualquer alvo que você possa ver e que também possa vê-lo. Alvos que deliberadamente bloqueiam sua visão estão protegidos contra seu poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Resistido e Superado por Fortitude; Transformado), em Alcance Percepção, Limitado a Terceiro Grau, Progressivo, Dependente de Sentidos (Visão) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(petrifyingStare);

    // Poço de Piche: Aflição em Área (Nuvem) (Resistido por Esquiva, Superado por Força; Impedido e Vulnerável, Imobilizado e Indefeso), Cumulativo, Condição Extra, Grau limitado • 3 pontos por graduação
    let tarPit: Affliction = PowerBuilder.createAffliction('Poço de Piche', 1, 1, 'Esquiva', 'Força', 'Impedido e Vulnerável', 'Imobilizado e Indefeso');
    tarPit.extras.push(ModFactory.createArea(1, 'Nuvem'), ModFactory.createExtraCondition(), ModFactory.createCumulative());
    tarPit.flaws.push(ModFactory.createLimitedDegree())
    tarPit.descriptionElement = <>
        <p>Você transmuta uma parte do solo ou do chão em uma substância pegajosa, fazendo com que os alvos parados ali afundem e fiquem presos, incapazes de se mover. Se você está limitado a afetar uma pequena área sob um único alvo, remova o modificador de Área do poder.</p>;
        <p className="power_effects__description"><span>Efeito:</span> Aflição em Área (Nuvem) (Resistido por Esquiva, Superado por Força; Impedido e Vulnerável, Imobilizado e Indefeso), Cumulativo, Condição Extra, Grau limitado • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(tarPit);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Destruir Projéteis: Imunidade 10 (projéteis), Sustentada • 10 pontos
    let destroyProjectiles: PowerOptions = PowerBuilder.createImmunity('Destruir Projéteis', OptionsFactory.immunityCustom(10, 'Projéteis'));
    destroyProjectiles.extras.push(ModFactory.createSustained());
    destroyProjectiles.descriptionElement = <>
        <p>Você pode transmutar projéteis disparados em sua direção em gases inofensivos, ou destruí-los antes de ter qualquer efeito sobre você, a menos que sejam indestrutíveis ou imunes ao seu poder de alguma forma. Você deve ser capaz de agir para Destruir Projéteis (ou seja, o efeito é sustentado ao invés de permanente). Se você puder Destruir Projéteis em uma área mais ampla, aplique os modificadores Afetar Outros e Área. Se você puder escolher quem na área recebe sua proteção, também aplique o modificador Seletivo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 10 (projéteis), Sustentada • <span>10 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(destroyProjectiles);

    // Dureza de Diamante: Proteção Impenetrável, Perceptível • 1 ponto por graduação 1, + 2 pontos por graduação adicional
    let diamondHard: Power = PowerBuilder.createProtection('Dureza de Diamante');
    diamondHard.extras.push(ModFactory.createImpervious());
    diamondHard.flats.push(ModFactory.createNoticeable());
    diamondHard.descriptionElement = <>
        <p>Seu corpo é (ou pode se tornar) tão duro quanto diamante, talvez se transformando em um diamante real no processo! Se o estado de Dureza de Diamante for temporário, aplique os modificadores Ativação ou Sustentada. Uma forma de Dureza de Diamante pode ser acompanhada pelo poder Não-Vivo (a seguir) ou um grau de Força Aumentada.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção Impenetrável, Perceptível • <span>1 ponto por pela primeira graduação, 2 pontos por graduações adicionais</span>.</p>.
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(diamondHard);

    // Faseamento Molecular: Intangibilidade 4 • 20 pontos
    let molecularPhasing: Power = PowerBuilder.createInsubstantial('Faseamento Molecular', 4);
    molecularPhasing.descriptionElement = <>
        <p>Ao alterar as valências moleculares de si mesmo ou de outro material, você se torna capaz de “fasear” através de outros objetos sólidos, passando inofensivamente por esse material como se ele nem estivesse lá. Se você alterar as valências de outros materiais, poderá ter o modificador Afeta os Outros, permitindo que você traga outras pessoas com você ou até crie “portas de fase” para que elas passem sem você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Intangibilidade 4 • <span>20 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(molecularPhasing);

    // Imunidade Química: Imunidade 2 (efeitos químicos) • 2 pontos
    let chemicalImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade Química', OptionsFactory.immunityUncommonDescriptor('Efeitos Químicos'));
    chemicalImmunity.descriptionElement = <>
        <p>Você é quimicamente “inerte” e imune a reações químicas nocivas, incluindo os efeitos de ácidos, bases, queimaduras químicas e assim por diante. Você não está imune aos efeitos colaterais de reações químicas, como a força de uma explosão ou temperaturas extremas, sem pegar graduações adicionais em Imunidade.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 2 (efeitos químicos) • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(chemicalImmunity);

    // Não Vivo: Imunidade 30 (Efeitos de Fortitude) • 30 pontos
    let unliving: PowerOptions = PowerBuilder.createImmunity('Não-Vivo', OptionsFactory.immunityFortitude());
    unliving.descriptionElement = <>
        <p>Você tem um corpo de algo diferente de carne e osso, tornando-o imune a muitas preocupações mortais. Alguns com esse poder também não têm Vigor, o que significa que eles não se recuperam nem se curam sozinhos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 30 (Efeitos de Fortitude) • <span>30 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(unliving);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Desintegração Quântica: Teleporte • 2 pontos por graduação
    let quantumBreakdown: Power = PowerBuilder.createTeleport('Desintegração Quântica');
    quantumBreakdown.descriptionElement = <>
        <p>Esse poder desintegra sua forma física, permitindo que sua consciência mude de local e recrie sua forma física ali, efetivamente desaparecendo de um lugar e reaparecendo em outro.</p>
        <p className="power_effects__description"><span>Efeito:</span> Teleporte • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(quantumBreakdown);

    // Desintegração Quântica Explosiva: Teleporte; Dano em Área (Explosão), Reação (explosão, ao se teletransportar) • 2 pontos por graduação de Teleporte + 5 pontos por graduação de Dano
    let quantumBreakdownExplosiveTeleport: Power = PowerBuilder.createTeleport();
    let quantumBreakdownExplosiveDamage: Damage = PowerBuilder.createDamage();
    quantumBreakdownExplosiveDamage.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createReaction('Ao se teletransportar'));

    let explosiveQuantumBreakdown: MultiplePowers = PowerBuilder.createMultiplePowers('Desintegração Quântica Explosiva', quantumBreakdownExplosiveDamage, quantumBreakdownExplosiveTeleport);
    explosiveQuantumBreakdown.descriptionElement = <>
        <p>Esse poder desintegra sua forma física, permitindo que sua consciência mude de local e recrie sua forma física ali, efetivamente desaparecendo de um lugar e reaparecendo em outro.</p>
        <p>A versão padrão do Desintegração Quântica resulta em nada mais do que um show de luzes inofensivo e possivelmente um som quando você desaparece ou reaparece. A versão a seguir resulta em uma liberação considerável de energia quando você faz isso, criando uma poderosa explosão. Essencialmente, você “detona” em um local, desaparecendo na explosão, para depois se reformar a alguma distância.</p>
        <p className="power_effects__description"><span>Efeito:</span> Teleporte; Dano em Área (Explosão), Reação (explosão, ao se teletransportar) • <span>2 pontos por graduação de Teleporte + 5 pontos por graduação de Dano</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(explosiveQuantumBreakdown);

    // Foguete Químico: Voo • 2 pontos por graduação
    let chemicalRocket: Power = PowerBuilder.createFlight('Foguete Químico');
    chemicalRocket.descriptionElement = <>
        <p>Você pode criar e sustentar uma reação química que lhe fornece o impulso de um foguete, permitindo que voe, possivelmente em alta velocidade.</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(chemicalRocket);


    // Túnel Transmutativo: Escavação • 1 ponto por graduação
    let transmutativeTunneling: Power = PowerBuilder.createBurrowing('Túnel Transmutativo');
    transmutativeTunneling.descriptionElement = <>
        <p>Você transforma rocha e solo em gás, “cavando” um túnel subterrânea. O material transmutado pode voltar ao seu estado original, fechando o túnel atrás de você ou permanecer transformado, deixando um túnel para outros seguirem, à sua escolha.</p>
        <p className="power_effects__description"><span>Efeito:</span> Escavação • <span>1 ponto por graduação</span>.</p>        
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(transmutativeTunneling);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILITÁRIOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Análise Química: Sentidos 3 (Detectar Compostos Químicos, Aguçado, Analítico) • 3 pontos
    let chemicalAnalysis: PowerOptions = PowerBuilder.createSenses('Análise Química', OptionsFactory.sensesDetection('Compostos Químicos'), OptionsFactory.sensesAnalytic('Detectar Compostos Químicos'), OptionsFactory.sensesAcute('Detectar Compostos Químicos'));
    chemicalAnalysis.descriptionElement = <>
        <p>Você pode analisar compostos químicos, descobrindo sua estrutura e composição. O mestre pode exigir um teste de Especialidade da perícia — como Química ou Forense — para entender completamente o que você analisou, mas mesmo apenas as informações básicas podem ser bastante úteis: reconhecer um resíduo químico específico como ácido deixado por um supercriminoso, por exemplo. A configuração padrão do poder pressupõe que você esteja examinando o assunto de perto; se você puder analisar a uma distância maior, aplique também o efeito de Sentidos à Distância.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 3 (Detectar Compostos Químicos, Aguçado, Analítico) • <span>3 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(chemicalAnalysis);

    // Neutralizar Reação: Nulificar (Efeitos Químicos) Amplo, Simultâneo • 3 pontos por graduação
    let neutralizeReaction: Power = PowerBuilder.createNullify('Neutralizar Reação', 1, 'Efeitos Químicos');
    neutralizeReaction.extras.push(ModFactory.createNullifySimultaneous(), ModFactory.createNullifyBroad());
    neutralizeReaction.descriptionElement = <>
        <p>Você pode retardar certas reações químicas tornando-as inertes, nulificando efeitos com descritores químicos apropriados. Isso inclui apagar incêndios, interromper reações oxidantes, ou neutralizar ácidos e explosivos. Também pode impedir que os poderes baseados em reações químicas funcionem. Aplique modificadores de Nulificar para expandir ou refinar o poder, como Concentração, se você puder suprimir reações químicas; Preciso, se você puder escolher quais reações parar; e Área se você puder afetar as reações dentro de uma área ao invés de apenas num único alvo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Nulificar (Efeitos Químicos) Amplo, Simultâneo • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(neutralizeReaction);

    // Transmutação: Transformar (qualquer material em qualquer outra coisa) • 5 pontos por graduação
    let transmutation: Power = PowerBuilder.createTransform('Transmutação', 1, 5);
    transmutation.descriptionElement = <>
        <p>Você pode transmutar elementos e compostos, transformando matéria inanimada em praticamente qualquer coisa que desejar. Consulte Efeito de Transformação nesta seção para obter informações adicionais. O escopo completo do efeito desse poder depende dos modificadores aplicados a ele.</p>
        <ul>
            <li><b>Alcance:</b> A transformação é um efeito de alcance curto por padrão. Se você puder transmutar materiais à distância, aplique o modificador Distância Aumentada. Se você puder fazê-lo sem precisar ter como alvo o material, aplique o modificador de Distância Aumentada Percepção, eliminando a necessidade de um teste de ataque.</li>
            <li><b>Área:</b> A transformação afeta uma quantidade definida de massa com base na graduação. Uma transformação de área pode afetar vários alvos na área, desde que a massa de um alvo individual não exceda a graduação do efeito. Assim, uma Transformação 6 com Área de Explosão pode transformar todos os alvos inanimados em um raio de 8 metros, com nenhum alvo individual a superior 30 quilos (graduação 0). Se você pode transformar seletivamente alguns alvos na área e não outros, aplique o modificador Seletivo. Aplique-o novamente se você também puder transformar alvos na área de maneiras diferentes, como transformar algumas coisas em ar, outras em chumbo e deixar outras não afetadas.</li>
            <li><b>Duração:</b> A transformação é sustentada por padrão, ou seja, quando você para de manter o efeito, os materiais transformados retornam à sua forma e substância originais. Aplique o modificador Duração Aumentada (para Contínuo) se suas transmutações forem permanentes, a menos que sejam revertidas por você ou por algum efeito semelhante.</li>
            <li><b>Forma e Substância:</b> A transmutação afeta a substância de um objeto (de que o material é feito) e a forma (a forma que esse material assume). Por exemplo, você pode transmutar uma barra de aço em uma espada de aço (forma diferente), uma maçã comum em uma feita de ouro maciço (substância diferente) ou um galho de madeira em uma espada de aço (forma e substância diferentes). A transmutação limitada à mudança de forma ou substância é uma Transformação ampla, custando apenas 4 pontos porgraduação. Se você pode produzir cópias exatas de objetos, aplique o modificador Preciso.</li>
        </ul>
        <p className="power_effects__description"><span>Efeito:</span> Transformar (qualquer material em qualquer outra coisa) • <span>5 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Elementos.</p>
    </>;
    powerList.push(transmutation);

    return powerList;
}