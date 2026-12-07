import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as AdvFactory from "../Builders-Factories/AdvantageFactory";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as CharacterBuilder from "../Builders-Factories/CharacterBuilder";
import { copyPowerAsNew } from "../Builders-Factories/CopyFactory";
import { Affliction, Damage, MultiplePowers, Power, PowerArray, PowerOptions, Summon } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import Character from "../../Types/Character";
import { CharacterManager } from "../Builders-Factories/CharacterManager";

export const _airPowersProfile: Power[] = airPowersProfile();

export function airPowersProfile(): Power[] {
    let powerList: Power[] = [];

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Asfixia: Aflição Progressiva à Distância (Resistido por Fortitude; Fatigado, Exausto, Incapacitado) • 4 pontos por graduação.
    let suffocation: Power = PowerBuilder.createAffliction('Asfixia', 2, 1, 'Fortitude', 'Fortitude', 'Fadigado', 'Exausto', 'Incapacitado');
    suffocation.extras.push(ModFactory.createProgression());
    suffocation.descriptionElement = <>
        <p>Você corta o ar de um alvo, literalmente retirando o ar de seus pulmões e fazendo com que eles sufoquem. Para controladores de ar com comando suficiente sobre o elemento, esse poder pode ser à Distância de Percepção.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Progressiva à Distância (Resistido por Fortitude; Fatigado, Exausto, Incapacitado) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(suffocation);

    // Explosão de Ar: Aflição Área Explosão à Distância (Resistido por Fortitude, Tonto, Atordoado, Incapacitado) • 3 pontos por graduação.
    let airBurst: Affliction = PowerBuilder.createAffliction('Explosão de Ar', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    airBurst.extras.push(ModFactory.createArea(1, 'Explosão'));
    airBurst.descriptionElement = <>
        <p>Você cria uma explosão de ar comprimido ou um vácuo momentâneo que faz com que o ar circundante aumente com a força de um trovão, potencialmente incapacitando os alvos na área. Se você puder produzir apenas uma explosão em uma área ao seu redor, remova o modificador de Alcance: à Distância.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Área Explosão à Distância (Resistido por Fortitude, Tonto, Atordoado, Incapacitado) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airBurst);

    // Fedor: Aflição Cumulativa, À Distância, Dependente de Sentidos (Olfato) (Resistido por Fortitude; Tonto, Atordoado, Incapacitado) • 2 pontos por graduação.
    let stench: Affliction = PowerBuilder.createAffliction('Fedor', 2, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    stench.extras.push(ModFactory.createCumulative());
    stench.flaws.push(ModFactory.createSenseDependent('Olfato'));
    stench.descriptionElement = <>
        <p>Você preenche o ar ao redor do alvo com um cheiro nauseante e nojento o suficiente para causar uma distração significativa e potencialmente poderoso o suficiente para incapacitar o alvo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa, À Distância, Dependente de Sentidos (Olfato) (Resistido por Fortitude; Tonto, Atordoado, Incapacitado) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(stench);

    // Nuvem de Fedor: Aflição Cumulativa, Área Nuvem à Distância, (Resistido por Fortitude; Tonto, Atordoado, Incapacitado), Depende de Sentido (Olfato) • 3 pontos por graduação.
    let stenchCloud: Affliction = PowerBuilder.createAffliction('Nuvem de Fedor', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    stenchCloud.extras.push(ModFactory.createArea(1, 'Nuvem '), ModFactory.createCumulative());
    stenchCloud.flaws.push(ModFactory.createSenseDependent('Olfato'));
    stenchCloud.descriptionElement = <>
        <p>Você preenche o ar ao redor do alvo com um cheiro nauseante e nojento o suficiente para causar uma distração significativa e potencialmente poderoso o suficiente para incapacitar o alvo.</p>
        <p>Uma versão da Área de Nuvem desse poder é uma variação comum, afetando todos os alvos em um raio de 4 metros por duas rodadas (o ataque inicial e a rodada seguinte).</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa, Área Nuvem à Distância, (Resistido por Fortitude; Tonto, Atordoado, Incapacitado), Depende de Sentido (Olfato) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(stenchCloud);

    // Rajada de Ar: Dano à Distância (ar comprimido) • 2 pontos por graduação.
    let airBlast: Damage = PowerBuilder.createDamage('Rajada de Ar', 2);
    airBlast.descriptionElement = <>
        <p>Você ataca com uma poderosa explosão de ar comprimido que atinge o alvo com uma força de um martelo. Normalmente, esse poder produz redemoinhos e rastros de neblina; se não usar nada além de ar invisível, também se qualifica para o modificador Sutil.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano à Distância (ar comprimido) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airBlast);

    // Rajada de Arremesso: Mover Objeto, Direção limitada • 1 pontos por graduação.
    let flingingGust: Power = PowerBuilder.createMoveObjects('Rajada de Arremesso');
    flingingGust.flaws.push(ModFactory.createMoveObjectsLimitedDirection('Limitado a Afastar'));
    flingingGust.descriptionElement = <>
        <p>Uma poderosa rajada de vento pega seu alvo e arremessa-o a uma distância considerável. Se o ataque acertar, o alvo faz um teste de Força ou Esquiva contra a graduação do efeito. Se o alvo vencer, não há efeito. Se você ganhar, o alvo é arremessado em uma graduação de distância igual à sua graduação de efeito menos a graduação de peso do alvo. Assim, um homem de 100 kg (peso 2) acertado com Rajada de Arremesso 8 seria arremessado 500 metros (distância 6, ou 8 menos 2).</p>
        <p>Note que um personagem com o poder <i>Aerocinese</i> pode duplicar os efeitos desse poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Mover Objeto, Direção Limitada • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(flingingGust);

    // Rifle de Ar: Dano à distância (projéteis) • 2 pontos por graduação.
    let airRifle: Damage = PowerBuilder.createDamage('Rifle de Ar', 2);
    airRifle.descriptionElement = <>
        <p>Em vez de golpear com ar comprimido, você usa essa força para impulsionar pequenos objetos como projéteis, como um rifle de ar. Se você puder fazer isso com qualquer tipo de projetil, adicione 1 graduação de Descritor Variável.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano à distância (projéteis) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;

    // Temporal Cegante: Aflição Cumulativa à Distância (Resistido por Esquiva, Superado por Fortitude; Prejudicado, Desabilitado, Desatento), Limitado à Visão • 2 pontos por graduação.
    let blindingGust: Affliction = PowerBuilder.createAffliction('Temporal Cegante', 2, 1, 'Fortitude', 'Fortitude', 'Prejudicado', 'Desabilitado', 'Desatento');
    blindingGust.extras.push(ModFactory.createCumulative());
    blindingGust.flaws.push(ModFactory.createLimited(1, 'Limitado a apenas Visão'));
    blindingGust.descriptionElement = <>
        <p>Um vento que levanta poeira, areia e outros detritos ou partículas para voar nos olhos do alvo, cegando-os.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa à Distância (Resistido por Esquiva, Superado por Fortitude; Prejudicado, Desabilitado, Desatento), Limitado à Visão • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(blindingGust);

    // Tornado: Mover Objeto, Área Cilíndrica, Dano • 4 pontos por graduação, +1 ponto por graduação por +1 distância de área.
    let tornado: Power = PowerBuilder.createMoveObjects('Tornado');
    tornado.extras.push(ModFactory.createArea(1, 'Cilindro'), ModFactory.createMoveObjectsDamage());
    tornado.descriptionElement = <>
        <p>Você cria um poderoso redemoinho capaz de danificar estruturas e pegar objetos pouco reforçados. O tornado básico tem um raio de 8 metros (distância 0). Pode “agarrar” ou levantar objetos com peso igual ou menor que a sua graduação; um tornado realista deve ser limitado a cerca de graduação 8 em termos de velocidade do vento e capacidade de levantamento (suficiente para captar e arremessar veículos), mas o Mestre pode permitir ciclones de qualquer categoria. Como o poder tem o extra Dano, ele pode levantar objetos, “segurá-los” (presos no redemoinho), arremessá-los para longe ou simplesmente danificá-los.</p>
        <p className="power_effects__description"><span>Efeito:</span> Mover Objeto, Área Cilíndrica, Dano • <span>4 pontos por graduação, +1 ponto por graduação por +1 na distância da Área</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(tornado);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Bolha de Ar: Imunidade 2 (Sufocamento), Afeta Outros, Área Nuvem, Sustentado • 6 pontos + 2 pontos por graduação +1 de área de distância.
    let airBubble: PowerOptions = PowerBuilder.createImmunity('Bolha de Ar', OptionsFactory.immunityAllSuffocation());
    airBubble.extras.push(ModFactory.createSustained(), ModFactory.createAffectsOthers(), ModFactory.createArea(1, 'Nuvem'));
    modifiersTreatment(airBubble, ...airBubble.extras);
    airBubble.descriptionElement = <>
        <p>Você cria uma bolha de ar fresco, limpo e respirável ao seu redor, com 8 metros de diâmetro (distância 0). Qualquer pessoa dentro da bolha é capaz de respirar normalmente (supondo que seja um respirador de ar). Se você parar de sustentar à bolha de ar, sua tensão superficial é suficiente para mantê-la intacta por mais uma rodada antes de estourar.</p>
        <p>Se você puder criar uma bolha de ar à distância, aplique o modificador de Distância por mais 2 pontos. Se a bolha proteger contra outros perigos, aumente a graduação da imunidade (a um custo de 3 pontos por graduação) para cobri-los. Isso inclui a pressão de resistência da bolha (como a profundidade da água) ou o vácuo (no espaço) ou a manutenção de uma temperatura constante.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 2 (Sufocamento), Afeta Outros, Área Nuvem, Sustentado • <span>6 pontos + 2 pontos por graduação, +1 ponto por graduação por +1 na distância da Área</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airBubble);

    // Escudo de Ar: Proteção, Sustentado • 1 ponto por graduação.
    let airShield: Power = PowerBuilder.createProtection('Escudo de Ar');
    airShield.extras.push(ModFactory.createSustained());
    modifiersTreatment(airShield, ...airShield.extras);
    airShield.descriptionElement = <>
        <p>Você se cerca de uma fina barreira de ar endurecido que protege contra-ataques prejudiciais. O escudo de ar padrão é visível como um brilho nebuloso; se estiver realmente invisível, aplique o modificador Sutil também. Um escudo de ar mais forte pode ter o modificador impermeável, permitindo ignorar ataques menores.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção, Sustentado • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airShield);

    // Parede de Vento: Mover Objeto, Área da Linha, Direção Limitada (ao longo do comprimento da linha) • 2 pontos por graduação +1 ponto por graduação por +1 grau de distância do comprimento da parede.
    let windWall: Power = PowerBuilder.createMoveObjects('Parede de Vento');
    windWall.extras.push(ModFactory.createArea(1, 'Linha'));
    windWall.flaws.push(ModFactory.createMoveObjectsLimitedDirection('Ao longo do comprimento da linha'));
    windWall.descriptionElement = <>
        <p>Você cria um corredor estreito ou “parede” onde o vento sopra fortemente em uma direção, criando uma espécie de barreira: qualquer coisa que tente passar pela parede do vento deve passar em um teste de Força ou Velocidade contra a graduação da parede. Se a parede vencer o teste, o alvo é arremessado na direção em que o vento está movendo uma graduação de distância igual à graduação da parede menos a graduação de peso do alvo. Assim, uma pessoa com Força 4 correndo para uma parede de vento de graduação 8 (movendo-se na graduação de Velocidade 0) deve fazer um teste de Força (d20 + 4) contra d20 + 8 (graduação da parede) ou ser jogado a uma distância 8-2 (peso humano médio) ou 500 metros (distância 6). Uma parede de vento pode ser combinada com ventos de deflexão (a seguir) para criar uma barreira que ofereça um bônus defensivo, assim como arremessar de lado as coisas que tentam atravessar a barreira.</p>
        <p className="power_effects__description"><span>Efeito:</span> Mover Objeto, Área da Linha, Direção Limitada (ao longo do comprimento da linha) • <span>2 pontos por graduação, +1 ponto por graduação por +1 grau de distância do comprimento da parede</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(windWall);

    // Névoa: Ambiente (Visibilidade) • 1 ponto por graduação (modificador –2 ou 2 pontos por graduação (modificador –5).
    let mist: PowerOptions = PowerBuilder.createEnvironment('Névoa', OptionsFactory.enviromentVisibility());
    mist.descriptionElement = <>
        <p>Você condensa uma névoa pesada no ar. Ela impõe um modificador de visibilidade –2 na área. Por duas vezes o custo (2 pontos por graduação), a névoa impõe um modificador de visibilidade de –5. Você é incapaz de ver através de sua própria névoa, a menos que tenha um efeito de Sentido Apropriado (como Perfurar Cobertura ou o poder do Sentido de Ar, a seguir). Você também pode aplicar um Benefício ao seu poder (não impede sua própria visão) ou torná-lo Seletivo para decidir quem é e quem não é afetado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ambiente (Visibilidade) • <span>1 ponto por graduação por modificador –2, ou 2 pontos por graduação por modificador –5</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(mist);

    // Suprimento de Ar: Imunidade 2 (sufocação), Sustentado • 2 pontos
    let airSupply: PowerOptions = PowerBuilder.createImmunity('Suprimento de Ar', OptionsFactory.immunityAllSuffocation());
    airSupply.extras.push(ModFactory.createSustained());
    modifiersTreatment(airSupply, ...airSupply.extras);
    airSupply.descriptionElement = <>
        <p>Você pode gerar seu próprio suprimento de ar, suficiente para permitir que você respire normalmente em condições sem ar. Se o seu fornecimento de ar fornecer proteção contra outros riscos ambientais, aumente a graduação de imunidade. Para fornecer um suprimento de ar para outros, veja o poder da Bolha de Ar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 2 (sufocação), Sustentado • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airSupply);

    // Ventos de Deflexão: Deflexão, Área de Explosão, Limitada a Projéteis Físicos • 1 ponto por graduação.
    let deflectingWinds: Power = PowerBuilder.createDeflection('Ventos de Deflexão');
    deflectingWinds.extras.push(ModFactory.createArea(1, 'Explosão'));
    deflectingWinds.flaws.push(ModFactory.createLimited(1, 'Limitado a projéteis físicos'));
    deflectingWinds.descriptionElement = <>
        <p>Você pode manejar os ventos para desviar para longe ataques à distância, montando uma barreira rodopiante que protege qualquer um dentro dela. Role o dado e adicione sua graduação de Deflexão, adicionando 10 ao teste de dado se ele for um 10 ou menos. O resultado torna-se a defesa ativa para alvos dentro da área, se for maior que sua defesa ativa normal. Veja Turbilhão em Poderes Climáticos para um efeito similar, com uma Área de Nuvem, permitindo que o redemoinho desvie os ataques da rodada depois que ela for usada também.</p>
        <p className="power_effects__description"><span>Efeito:</span> Deflexão, Área de Explosão, Limitada a Projéteis Físicos • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(deflectingWinds);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Andar no Ar: Voo 1, Sutil, Peculiaridade (a condição Caído faz com que você tome dano de queda, –1 ponto) • 2 pontos.
    let airWalking: Power = PowerBuilder.createFlight('Andar no Ar');
    airWalking.flats.push(ModFactory.createSubtle(1, 'Ar invisível; Perc. CD 20'), ModFactory.createQuirk(1, 'a condição Caído faz com que você tome dano de queda'));
    airWalking.descriptionElement = <>
        <p>Você pode andar no ar como se fosse terra firme, incluindo inclinações invisíveis ascendentes ou descendentes ou simplesmente ficar de pé e pairando em um ponto.</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo 1, Sutil, Peculiaridade (a condição Caído faz com que você tome dano de queda, –1 ponto) • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airWalking);

    // Andar no Vento: Voo • 2 pontos por graduação.
    let windRiding: Power = PowerBuilder.createFlight('Andar no Vento');
    windRiding.descriptionElement = <>
        <p>Você pode realmente andar no vento, semelhante ao Voo Livre (a seguir), exceto que você pode criar as ascendências necessárias para controlar sua subida e manter a altitude à vontade. Se você pode comandar o vento para transportar outras pessoas com você, aplique os modificadores Afetar Outros, Ataque à Distância e Área, ou use o <i>Aerocinese</i> para pegar e transportar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(windRiding);

    // Aterramento: Nulificar efeitos de Voo e Nadar baseados em descritor Ar, Concentração, Área Cilindro, Sem Esforço • 4 pontos por graduação.
    let grounding: Power = PowerBuilder.createNullify('Aterramento', 1, 'Efeitos de Voo e Natação baseados no descritor Ar');
    grounding.extras.push(ModFactory.createNullifyConcentration(), ModFactory.createArea(1, 'Cilintro'), ModFactory.createNullifyEffortless());
    grounding.descriptionElement = <>
        <p>Seu controle sobre o ar permite que você aterre ou se aproxime de formas de movimento movidas pelo vento em uma área. Isso inclui Voo Alado, Natação à vela e Voo baseado na aerodinâmica convencional como asas (em oposição ao poder absoluto, como antigravidade, magnetismo e assim por diante). Enquanto você mantiver sua concentração, tomando uma ação padrão a cada rodada para fazê-lo, os alvos na área permanecerão no chão sem se mover e aqueles que ainda não estiverem aterrados terão que fazer um novo teste para resistir ao efeito. Se você puder manter uma área de aterramento como uma ação livre, aplique o modificador Sustentado por um adicional de 1 ponto por graduação no custo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Nulificar efeitos de Voo e Nadar baseados em descritor Ar, Concentração, Área Cilindro, Sem Esforço • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(grounding);

    // Vela Cheia: Natação, Afeta Objetos, Limitados a Veículos Movidos a Vento, Efeito Alternativo: Voo, Afeta Objetos, Planar, Limitado a Veículos movidos a Vento • 1 ponto +1 ponto por graduação.
    let fullSailSea: Power = PowerBuilder.createSwimming('Vela Cheia • Marítimo');
    fullSailSea.extras.push(ModFactory.createAffectsOnlyObjects());
    fullSailSea.flaws.push(ModFactory.createLimited(1, 'Limitado a Veículos movidos a vento'));
    fullSailSea.isActive = false;

    let fullSailAir: Power = PowerBuilder.createSwimming('Vela Cheia • Aéreo');
    fullSailAir.extras.push(ModFactory.createAffectsOnlyObjects());
    fullSailAir.flaws.push(ModFactory.createLimited(1, 'Limitado a Veículos movidos a vento'));
    fullSailAir.descriptionElement = <>
        <p>Você evoca um vento para encher as velas de uma embarcação e acelerá-la: aumente sua velocidade para sua graduação de efeito se ela for maior que a velocidade normal da embarcação. O limite de graduação realista na Terra é em torno de graduação 6, mas o Mestre pode permitir qualquer graduação, conforme desejado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Natação, Afeta Objetos, Limitados a Veículos Movidos a Vento, Efeito Alternativo: Voo, Afeta Objetos, Planar, Limitado a Veículos movidos a Vento • <span>1 ponto + 1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    fullSailAir.alternateEffects.push(fullSailSea);    
    powerList.push(fullSailAir);

    // Planar: Voo, Planar • 1 ponto por graduação.
    let gliding: Power = PowerBuilder.createFlight('Planar');
    gliding.flaws.push(ModFactory.createFlightGliding());
    gliding.descriptionElement = <>
        <p>Você pode usar as correntes de vento para planar pelo ar, mas você só pode ganhar altitude com as correntes ascendentes, portanto, sua distância máxima de planamento é igual à sua altura inicial mais sua graduação neste efeito.</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo, Planar • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(gliding);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILIDADES
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Aerocinese: Mover Objetos • 2 pontos por graduação.
    let aerokinesis: Power = PowerBuilder.createMoveObjects('Aerocinese');
    aerokinesis.descriptionElement = <>
        <p>Você usa ventos concentrados ou mini redemoinhos para levantar e mover objetos com uma Força efetiva igual à sua graduação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Mover Objetos • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(aerokinesis);

    // Ar Sólido: Criar Objetos de ar sólido • 2 pontos por graduação.
    let solidAir: Power = PowerBuilder.createCreate('Ar Sólido');
    solidAir.descriptionElement = <>
        <p>Você pode “solidificar o ar” em um material cristalino transparente, como o vidro muito forte, criando objetos dele que se dissolvem de volta ao ar normal quando você escolhe não os manter mais. Se suas criações são realmente invisíveis, aplique o extra Sutil 2 ao poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Criar objetos de ar sólido • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(solidAir);

    // Condições de Vento: Ambiente (Movimento Impedido) • 1 ponto por graduação para uma redução de 1 ponto nas velocidades de movimento, 2 pontos por graduação para urna redução de 2 pontos.
    let windConditions: PowerOptions = PowerBuilder.createEnvironment('Condições do Vento', OptionsFactory.enviromentImpedeMovement());
    windConditions.descriptionElement = <>
        <p>Você agita ventos fortes na área, impedindo o movimento. Além da redução na graduação de velocidade, o Mestre pode impor um modificador de circunstância (–2 de redução para 1 por graduação, –5 para 2 por graduação) para testes de perícia relacionadas a movimento como Acrobacia, Atletismo e Veículos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ambiente (Movimento Impedido) • <span>1 ponto por graduação para uma redução de 1 ponto nas velocidades de movimento, 2 pontos por graduação para urna redução de 2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(windConditions);

    // Forma de Ar: Camuflagem 4 (visual), Voo 1, Intangibilidade 2 (gasoso) • 20 pontos.
    let airForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma de Ar', 0, 
        PowerBuilder.createConcealment('Camuflagem', OptionsFactory.concealAllVisual()),
        PowerBuilder.createFlight(),
        PowerBuilder.createInsubstantial('Intangibilidade', 2)
    );
    airForm.descriptionElement = <>
        <p>Você pode transformar sua carne e osso em uma massa de ar móvel. Na forma de ar você é gasoso e insubstancial, capaz de escapar através de qualquer abertura que não seja hermética, e é, em grande parte, imune a danos físicos (embora ataques de energia e efeitos de área, como explosões, ainda o afetem).</p>
        <p>Você pode se tomar invisível ou aparecer como uma forma enevoada humanoide que se assemelha à sua forma normal. Você pode se mover pelo ar em qualquer direção, mas não tem força física e não pode tocar ou mover objetos por conta própria, embora você ainda possa usar poderes como o Aerocinese para fazê-lo. Sua forma de ar pode conceder-lhe outros poderes de ar, tais como Sufocamento ou Fedor (veja acima), em seu alcance normal ou limitado a curto alcance, exigindo que você englobe o alvo em sua forma de ar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem 4 (visual), Voo 1, Intangibilidade 2 (gasoso) • <span>20 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airForm);

    // Criaturas do Ar: Invocação de Criatura de Ar 6 (capangas de 90 pontos) • 12 pontos.
    let airCreatures: Summon = PowerBuilder.createSummon('Criaturas de Ar', 6);
    airCreatures.descriptionElement = <>
        <p>Você pode invocar ou criar criaturas de ar semi-independentes que obedeçam aos seus comandos. As criaturas do ar que você invoca não estão verdadeiramente vivas, apenas massas animadas de ar. Eles podem se parecer com praticamente qualquer coisa, de humanoides nebulosos a criaturas míticas como pássaros-trovão ou dragões.</p>
        <p>Você pode aplicar os vários modificadores do efeito Invocação para obter criaturas do ar adicionais ou torná-las mais ativas ou capazes (removendo o tipo capangas do modelo, por exemplo). Observe que o modelo de criatura tem um nível de poder maior que o da graduação de efeito de Invocação, uma opção discutida no perfil de Poderes de Invocação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocação de Criatura de Ar 6 (capangas de 90 pontos) • <span>12 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    
    let creature: Character = airCreatures.summons[0];
    creature.name = creature.personalInfo.heroicName = 'Elemental de Ar';
    let airCreatureManager: CharacterManager = new CharacterManager(creature);
    airCreatureManager.setAbilities([0, -5, 2, 0, 0, -5, 0, -5]); // -26
    airCreatureManager.setNull('VIG', true);
    airCreatureManager.setNull('INT', true);
    airCreatureManager.setNull('PRE', true);
    airCreatureManager.setDefenses([10, 10, 0, 0]);
    airCreatureManager.addExtraSkill(CharacterBuilder.createCloseCombat(8, [0], 'Desarmado'));

    let airCreatureArray: PowerArray = PowerBuilder.createArray('Poderes Aéreos', 
        {...copyPowerAsNew(flingingGust), rank: 8},
        {...copyPowerAsNew(suffocation), rank: 8, extras: [ModFactory.createCumulative()]}
    );
    
    let airFavorite: PowerOptions = PowerBuilder.createMovement('Movimento Aéreo', OptionsFactory.movementAdaptation('Aérea'));
    airFavorite.enhancedAdvantages.push(AdvFactory.createImprovedInitiative(2));
    let airCreatureAirWalker = PowerBuilder.createMultiplePowers('Caminhante do Vento',
        airFavorite,
        PowerBuilder.createFlight('Voo', 7)
    );
    
    // • Caminhante do Vento (Vantagem Aprimorada 2 [Iniciativa Aprimorada 2, Movimento 1  [Adaptação Ambiental: Aérea], Voo 7 [400 km/h])

    airCreatureManager.addPowers(
        {...copyPowerAsNew(aerokinesis), rank: 2}, 
        {... copyPowerAsNew(airForm), effectID: 5046, flats: [ModFactory.createInnate()]}, 
        airCreatureArray, 
        PowerBuilder.createImmunity('Não Vivo', OptionsFactory.immunityFortitude()),
        airCreatureAirWalker
    );
    powerList.push(airCreatures);

    // Sentido do Ar: Sentidos 2 (Percepção Aérea, Toque à Distância) • 2 pontos.
    let airSense: PowerOptions = PowerBuilder.createSenses('Sentido do Ar', OptionsFactory.sensesAwareness('Ar'), OptionsFactory.sensesRanged('Toque'));
    airSense.descriptionElement = <>
        <p>Você pode sentir o movimento das correntes de ar ao seu redor, dando a você uma imagem efetiva do ambiente sem ter que ver e permitindo que você perceba quaisquer perturbações incomuns do ar nas proximidades (geralmente a partir do uso de outros poderes com um descritor de ar).</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem 4 (visual), Voo 1, Intangibilidade 2 (gasoso) • <span>20 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(airSense);
    
    // Vento Sussurrante: Comunicação (auditiva, aérea), Sutil • 1 ponto + 4 pontos por graduação.
    let whisperingWind: Power = PowerBuilder.createCommunication('Vento Sussurrante', 1, 'Audição', 'Ar');
    whisperingWind.flats.push(ModFactory.createSubtle(1, 'Invisível pelo Ar'));
    whisperingWind.descriptionElement = <>
        <p>Correntes de ar “carregam” sua voz a grandes distâncias, permitindo que você entregue uma mensagem para alguém mais distante do que você normalmente poderia falar (ou mesmo gritar).</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem 4 (visual), Voo 1, Intangibilidade 2 (gasoso) • <span>20 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Aéreos.</p>
    </>;
    powerList.push(whisperingWind);

    return powerList;
}