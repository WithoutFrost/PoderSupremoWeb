import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, StrengthEffect, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _cosmicPowerProfile: Power[] = cosmicPowerProfile();

export function cosmicPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Aperto Cósmico: Aflição à Distância (Resistido por Esquiva, Superado por Força; Prejudicado e Vulnerável, Indefeso e Imóvel), Condição Extra, Reversível, Grau Limitado • 1 ponto + 2 pontos por Graduação.
    let cosmicGrasp: Affliction = PowerBuilder.createAffliction('Aperto Cósmico', 2, 1, 'Esquiva', 'Força', 'Prejudicado e Vulnerável', 'Indefeso e Imóvel');
    cosmicGrasp.flats.push(ModFactory.createReversible());
    cosmicGrasp.extras.push(ModFactory.createExtraCondition());
    cosmicGrasp.flaws.push(ModFactory.createLimitedDegree());
    cosmicGrasp.descriptionElement = <>
        <p>Uma gavinha de poder cósmico aprisiona seu alvo, deixando-o paralisado, mantido em suas mãos até que você decida liberá-lo ou ele consiga se libertar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição à Distância (Resistido por Esquiva, Superado por Força; Prejudicado e Vulnerável, Indefeso e Imóvel), Condição Extra, Reversível, Grau Limitado • <span>1 ponto + 2 pontos por Graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicGrasp);
    
    // Campo Nebuloso: Camuflagem de Ataque à Distância com Área Nuvem 4 (Visual) • 16 pontos +4 pontos por +1 graduação em Distância de Área.
    let nebularField: PowerOptions = PowerBuilder.createConcealment('Campo Nebuloso', OptionsFactory.concealAllVisual());
    nebularField.extras.push(ModFactory.createArea(1, 'Nuvem'), ModFactory.createAttack('Esquiva'), ModFactory.createIncreasedRange());
    modifiersTreatment(nebularField, ...nebularField.extras);
    nebularField.descriptionElement = <>
        <p>Você conjura uma nuvem brilhante e rodopiante de gases nebulares, capaz de ocultar tudo dentro dela. Um Campo Nebular pode adicionar sentidos adicionais (particularmente magnético ou rádio) ao efeito de camuflagem, aumentando sua graduação de acordo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem de Ataque à Distância com Área Nuvem 4 (Visual) • <span>16 pontos +4 pontos por +1 graduação em graduação de Área</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(nebularField);
    
    // Chuva de Meteoro: Dano à Distância com Multi-Ataque (fogo e impacto) • 3 pontos por Graduação.
    let meteorShower: Damage = PowerBuilder.createDamage('Chuva de Meteoro', 2, 1);
    meteorShower.extras.push(ModFactory.createMultiattack());
    meteorShower.descriptionElement = <>
        <p>Um bombardeio de rajadas de fogo atinge o alvo escolhido. A chuva de meteoros normalmente vem de suas mãos estendidas, mas aplique o modificador Indireto se você puder invocar uma chuva de meteoros de um ponto diferente.</p>
        <p className="power_effects__description"><span>Efeito:</span>  Dano à Distância com Multi-Ataque (fogo e impacto) • <span>3 pontos por Graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(meteorShower);
    
    
    // Rajada Cósmica: Dano à Distância • 2 pontos por Graduação.
    let cosmicBlast: Damage = PowerBuilder.createDamage('Rajada Cósmica', 2);
    cosmicBlast.descriptionElement = <>
        <p>Você pode liberar uma explosão de pura energia cósmica. Algumas versões desse poder têm o modificador do Descritor de Variável, permitindo que você projete diferentes tipos de energia, talvez ao longo de todo o espectro eletromagnético (Duas Graduações).</p>
        <p className="power_effects__description"><span>Efeito:</span>  Dano à Distância com Multi-Ataque (fogo e impacto) • <span>3 pontos por Graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicBlast);
    
    // Rajada Cósmica Explosiva: Dano À Distância com Área Explosão.
    let cosmicBlastExplosion: Damage = PowerBuilder.createDamage('Rajada Cósmica Explosiva', 2);
    cosmicBlastExplosion.extras.push(ModFactory.createArea(1, 'Explosão'));
    cosmicBlastExplosion.descriptionElement = <>
        <p>Você pode liberar uma explosão de pura energia cósmica. Algumas versões desse poder têm o modificador do Descritor Variável, permitindo que você projete diferentes tipos de energia, talvez ao longo de todo o espectro eletromagnético (duas graduações).</p>
        <p>As Rajadas Cósmicas Explosivas são uma variante comum, atingindo um ponto alvo e explodindo para abranger uma área. Aplique o modificador Área Estouro para este poder, ou Área Nuvem para uma explosão cósmica que cria um efeito de dano persistente na área.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano à Distância com Área Explosão • <span>3 pontos por Graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicBlastExplosion);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Celestial: Imunidade 30 (Efeitos de Fortitude) • 30 pontos. ◙ UNEARTHLY
    let unearthly: PowerOptions = PowerBuilder.createImmunity('Celestial', OptionsFactory.immunityFortitude());
    unearthly.descriptionElement = <>
        <p>Você é um ser do vazio entre os mundos, além da mera fra gilidade mortal. Você não precisa comer ou dormir e está imune aos efeitos nocivos dos ambientes que vão desde as profundezas do espaço até o coração de uma estrela. Você também não envelhece e é efetivamente imortal, contanto que não seja morto. Este poder inclui imunidades menores como Criatura Espacial (abaixo).</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 30 (Efeitos de Fortitude) • <span>30 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(unearthly);
    
    // Criatura Espacial: Imunidade 5 (Frio, Todo tipo de Sufocar, Radiação, Vácuo) • 5 pontos. ◙ SPACEWORTHY
    let spaceworthy: PowerOptions = PowerBuilder.createImmunity('Criatura Espacial', 
        OptionsFactory.immunityAllSuffocation(), 
        OptionsFactory.immunityEnvironment('Frio'), 
        OptionsFactory.immunityEnvironment('Radiação'),
        OptionsFactory.immunityEnvironment('Vácuo')
    );
    spaceworthy.descriptionElement = <>
        <p>Você pode sobreviver sem ajuda no vazio do espaço, uma habilidade útil para aqueles que passam muito tempo longe do conforto de um ambiente planetário.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 5 (Frio, Radiação, Vácuo, todos sufocamentos) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(spaceworthy);
    
    // Escudo Cósmico: Proteção Impenetrável, Sustentado • 2 pontos por Graduação. ◙ COSMIC SHIELD
    let cosmicShield: Power = PowerBuilder.createProtection('Escudo Cósmico');
    cosmicShield.extras.push(ModFactory.createImpervious(), ModFactory.createSustained());
    cosmicShield.descriptionElement = <>
        <p>Uma aura de energia cósmica o envolve, protegendo-o do perigo. Para aqueles que não são Celestiais, Escudo Cósmico pode incluir um efeito de Imunidade Sustentada 10 (suporte vital), fornecendo proteção contra os perigos ambientais do espaço e mundos alienígenas, bem como danos diretos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicShield);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Fenda Espacial: Movimento (Viagem Espacial), Portal • 12 pontos + 4 pontos por graduação para cada graduação acima de 3. ◙ SPACE WARP
    let spaceWarp: PowerOptions = PowerBuilder.createMovement('Fenda Espacial', OptionsFactory.movementSpaceTravel());
    spaceWarp.extras.push(ModFactory.createCustomExtraPerRank(2, 'Portal'));
    spaceWarp.descriptionElement = <>
        <p>Você pode abrir uma fissura na estrutura do cosmos, permitindo que você atravesse instantaneamente uma distância no espaço: entrando no portal em um ponto e emergindo do outro. Como o poder "Mais Rápido que a Luz", Fenda Espacial só é útil para viagens em distâncias interplanetárias; deformar pela superfície de um planeta é um efeito de teletransporte, possivelmente com o modificador Portal também.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento (Viagem Espacial), Portal • <span>4 pontos por graduação, até 3 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(spaceWarp);
    
    // Mais Rápido que a Luz: Movimento (Viagem Espacial) • 2 pontos por graduação, até 3 graduações. ◙ FASTER THAN LIGHT
    let fasterThanLight: PowerOptions = PowerBuilder.createMovement('Mais Rápido que a Luz', OptionsFactory.movementSpaceTravel());
    fasterThanLight.descriptionElement = <>
        <p>Você pode voar pelo espaço mais rápido do que a velocidade da luz, capaz de percorrer a distância entre planetas, estrelas e até galáxias em um período de tempo relativamente curto. Este poder não inclui a habilidade de sobreviver desprotegido no espaço, embora Imunidade (Suporte Vital) ou o poder Sobrenatural sejam comuns para personagens que possuem este poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento (Viagem Espacial) • <span>2 pontos por graduação, até 3 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(fasterThanLight);
    
    // Planar nos Ventos Espaciais: Movimento 1 (Adaptação Ambiental: Espaço) • 2 pontos. ◙ SOAR THE SPACEWAYS
    let soarTheSpaceWays: PowerOptions = PowerBuilder.createMovement('Planar nos Ventos Espaciais', OptionsFactory.movementAdaptation('Espaço'));
    soarTheSpaceWays.descriptionElement = <>
        <p>Você voa pelo vazio negro do espaço com a facilidade de um pássaro no céu. É um ambiente natural para você. Personagens com este poder também podem ter a vantagem de Ambiente Favorito (Espaço), ou Vantagem Aumentada como parte deste poder, concedendo o mesmo benefício.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Adaptação Ambiental: Espaço) • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(soarTheSpaceWays);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILITÁRIOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Comunicação Cósmica: Comunicação 5 (projeção audiovisual pelo sub-espaço, qualquer distância) • 20 pontos. ◙ COSMIC COMMUNICATION
    let cosmicCommunication: Power = PowerBuilder.createCommunication('Comunicação Cósmica', 5, 'Visual', 'Projeção Audiovisual pelo sub-espaço');
    cosmicCommunication.descriptionElement = <>
        <p>Você pode projetar sua voz e imagem em grandes distâncias, permitindo que você se comunique com alvos em outros planetas ou até mesmo outras galáxias como se eles estivessem na mesma sala que você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Comunicação 5 (projeção audiovisual pelo sub-espaço, qualquer distância) • <span>20 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicCommunication);
    
    // Controle Cósmico: Mover Objetos • 2 pontos por graduação. ◙ COSMIC CONTROL
    let cosmicControl: Power = PowerBuilder.createMoveObjects('Controle Cósmico');
    cosmicControl.descriptionElement = <>
        <p>Seu controle sobre a energia cósmica permite que você a use para agarrar, erguer e manipular objetos à distância, sem realmente tocá-los. Normalmente, isso envolve um feixe visível ou gavinha de energia que se estende de você; se for simplesmente uma extensão invisível de sua vontade, aplique o modificador Sutil ao poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Mover Objetos • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicControl);
    
    // Cura Cósmica: Cura • 2 pontos por graduação. ◙ COSMIC HEALING 
    let cosmicHealing: Power = PowerBuilder.createHealing('Cura Cósmica');
    cosmicHealing.descriptionElement = <>
        <p>Você pode canalizar energias cósmicas para aumentar a força vital de criaturas feridas, ajudando a restaurá-las rapidamente. Vários modificadores de Cura são comuns para este poder, até mesmo incluindo Ressurreição para poderosos curadores cósmicos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Cura • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicHealing);
    
    // Força Cósmica: Força Aumentada • 2 pontos por graduação. ◙ COSMIC STRENGTH
    let cosmicStrength: EnhancedTrait = PowerBuilder.createEnhancedTrait('Força Cósmica', new TraitEnhancement(1001, 'Força', 1));
    cosmicStrength.descriptionElement = <>
        <p>A energia cósmica flui através de sua forma corpórea, dando a você maior força física.</p>
        <p className="power_effects__description"><span>Efeito:</span> Força Aumentada • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicStrength);
    
    // Maestria Cósmica: Variável (Poderes Cósmicos) • 7 pontos por graduação. ◙ COSMIC MASTERY
    let cosmicMastery: Variable = PowerBuilder.createVariable('Maestria Cósmica', 1, 'Poderes Cósmicos');
    cosmicMastery.descriptionElement = <>
        <p>Você exerce um grande, mas vagamente definido, “poder cósmico” capaz de fazer praticamente qualquer coisa, limitado apenas por sua vontade e imaginação. Com graduações suficientes, esse poder pode incluir todos os vários outros poderes neste perfil e muito mais. Maestria Cósmica também conhecido como “O Poder Primal” ou “O Poder Cósmico” - pode ter diferentes modificadores de Variável, especificamente Ação para alterar o tempo necessário para o efeito, permitindo que você escolha diferentes efeitos essencialmente à vontade (como uma ação livre). Os Mestre são advertidos contra permitir um grande número de graduações deste poder; a maioria dos heróis com amplos poderes cósmicos é melhor tratada com feitos de poder, enquanto a maioria dos vilões com tal poder são essencialmente dispositivos de trama de Nível de Poder X (Guia do Mestre, página 72).</p>
        <p className="power_effects__description"><span>Efeito:</span> Maestria Cósmica: Variável (Poderes Cósmicos) • <span>7 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicMastery);
    
    // Ordenação Cósmica: Nulificar Efeitos Caóticos, Simultâneo • 2 pontos por graduações. ◙ COSMIC ORDER
    let cosmicOrder: Power = PowerBuilder.createNullify('Ordenação Cósmica', 1, 'Efeitos Caóticos');
    cosmicOrder.extras.push(ModFactory.createNullifySimultaneous());
    cosmicOrder.descriptionElement = <>
        <p>Você pode convocar as forças universais da ordem para eliminar o caos e eliminar os efeitos de poderes não naturais, particularmente aqueles que interferem na estrutura do espaço e do tempo (incluindo coisas como Fissura Espacial e Mais Rápido que a Luz). Este poder geralmente inclui o modificador de Área, trabalhando em todos os efeitos em uma área ao invés de todos os efeitos em um único alvo de uma vez.</p>
        <p className="power_effects__description"><span>Efeito:</span> Nulificar Efeitos Caóticos, Simultâneo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicOrder);
    
    // Percepção Cósmica: Sentidos 6 (Percepção Cósmica Aguçada, Procognição Limitada a Eventos Cósmicos) • 4 pontos. ◙ COSMIC AWARENESS
    let cosmicAwareness: PowerOptions = PowerBuilder.createSenses('Percepção Cósmica', OptionsFactory.sensesAwareness('Cósmica'), OptionsFactory.sensesAcute('Percepção Cósmica'), OptionsFactory.sensesPrecognition());
    cosmicAwareness.flaws.push(ModFactory.createLimited(1, 'Limitado a Eventos Cósmicos'));
    cosmicAwareness.descriptionElement = <>
        <p>Você pode convocar as forças universais da ordem para eliminar o caos e eliminar os efeitos de poderes não naturais, particularmente aqueles que interferem na estrutura do espaço e do tempo (incluindo coisas como Fissura Espacial e Mais Rápido que a Luz). Este poder geralmente inclui o modificador de Área, trabalhando em todos os efeitos em uma área ao invés de todos os efeitos em um único alvo de uma vez.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 6 (Percepção Cósmica Aguçada, Procognição Limitada a Eventos Cósmicos) • <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicAwareness);
    
    //**********************
    // Rastrear pelo Cosmo: Sentidos 8 (Rastrear 2, Acurado, Aguçado, Senso de Direção, Sentir Distâncias, Estendido) • 8 pontos. ◙ COSMIC TRACKING
    let cosmicTracking: PowerOptions = PowerBuilder.createSenses('Rastrear pelo Cosmo', 
    OptionsFactory.sensesDetection('Marcador', 2), 	OptionsFactory.sensesAccurate('Detectar Marcador'),
    OptionsFactory.sensesAcute('Detectar Marcador'), OptionsFactory.sensesExtended('Detectar Marcador'),
    OptionsFactory.sensesTracking('Detectar Marcador', 2)
    );
    cosmicTracking.descriptionElement = <>
        <p>Desde que você tenha algum tipo de conexão (amostra de DNA, traço psíquico, conhecimento prévio, etc.), você pode “travar” um alvo e rastreá-lo através da vastidão do espaço em qualquer lugar do cosmos, embora alguns fenômenos nas profundezas do espaço —Nebulosas ou supernovas, por exemplo — possam fazer com que você perca o rastro. Este poder não inclui a capacidade de movimento necessária para seguir uma trilha que você sente, embora tais capacidades sejam comumente associadas a ele. O Rastreio Cósmico permite que você se mova em sua velocidade total, mesmo usando a Viagem Espacial para voar mais rápido do que a luz através do vazio do espaço.</p>
        <p><b>Observação:</b> A configuração original deste poder não atendia as regras, então segue uma nova versão.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 8 (Detectar Marcador, À Distância, Acurado, Aguçado, Estendido, Rastrear 2) • <span>8 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicTracking);
    
    // Tradutor Universal: Compreender 3 (Falar, Entender, É Entendido; Todos os Idiomas) • 6 pontos. ◙ UNIVERSAL TRANSLATION
    let universalTranslation: PowerOptions = PowerBuilder.createComprehend('Tradutor Universal', OptionsFactory.comprehendLanguages(3));
    universalTranslation.descriptionElement = <>
        <p>Acessando habilidades telepáticas de baixo nível ou a estrutura da consciência cósmica permite que você fale e entenda qualquer idioma, não importa a espécie alienígena ou civilização, e seja compreendido na linguagem do ouvinte, independentemente de quantos seres estejam interagindo com você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Compreender 3 (Falar, Entender, É Entendido; Todos os Idiomas) • <span>6 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(universalTranslation);
    
    // Transmutação Cósmica: Transformação (qualquer coisa em qualquer coisa) • 5 pontos por graduação. ◙ COSMIC TRANSMUTATION
    let cosmicTransmutation: Power = PowerBuilder.createTransform('Transmutação Cósmica', 1, 5, 'Qualquer coisa em qualquer coisa');
    cosmicTransmutation.descriptionElement = <>
        <p>A energia cósmica lhe dá o poder de reorganizar a matéria em um nível molecular ou atômico, reestruturando-a em diferentes formas ou materiais. Consulte Poderes Elementais para obter detalhes adicionais sobre poderes e efeitos de transmutação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Compreender 3 (Falar, Entender, É Entendido; Todos os Idiomas) • <span>6 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Cósmicos.</p>
    </>;
    powerList.push(cosmicTransmutation);

    return powerList;
}