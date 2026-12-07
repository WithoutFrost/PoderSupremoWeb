import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, StrengthEffect, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _martialPowerProfile: Power[] = martialPowerProfile();

export function martialPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // ANALISAR ESTILO ◙ ANALYZE STYLE
    let analyzeStyle: Affliction = PowerBuilder.createAffliction('Analisar Estilo', 3, 1, 'Vontade', 'Vontade', 'Vulnerável', 'Indefeso');
    analyzeStyle.flats.push(ModFactory.createSubtle(1, 'Adicionar texto...'), ModFactory.createInsidious());
    analyzeStyle.flaws.push(ModFactory.createLimited(1, 'Condições Limitadas a seus ataques'), ModFactory.createLimitedDegree());
    analyzeStyle.descriptionElement = <>
    	<p>Observando o estilo e a técnica de combate de um inimigo, você pode encontrar pontos fracos que pode explorar a seu favor. Se o alvo não resistir, você obtém uma vantagem devido à queda nas defesas ativas do alvo até que ele consiga cobrir a brecha ao perceber (por meio de habilidade de luta defensiva) o que está acontecendo. Uma forma variante desse poder pode impor condições diferentes, como Prejudicado e Desabilitado.</p>
    	<p className="power_effects__description"><span>Efeito:</span> Aflição em Alcance Percepção (Resistida e Superada por Vontade; Vulnerável, Indefeso), Condições Limitadas a seus Ataques, Grau Limitado, Traiçoeiro, Sutil • <span>2 pontos +1 ponto por graduação</span>.</p>
	<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;    
    powerList.push(analyzeStyle);


    // DIM MAK
    let dimMak: Affliction = PowerBuilder.createAffliction('Dim Mak', 1, 1, 'Fortitude', 'Fortitude', 'Fadigado e Prejudicado', 'Desabilitado e Exausto', 'Incapacitado');
    dimMak.extras.push(ModFactory.createExtraCondition(), ModFactory.createProgression(), ModFactory.createReversible());
    dimMak.descriptionElement = <>
    	<p>Você dominou o lendário “toque da morte”, permitindo introduzir “chi venenoso” no sistema de um alvo que eventualmente o destrói por dentro. A progressão para além de incapacitado eleva a condição do personagem para moribundo. Algumas formas de Dim Mak também são Traiçoeiras e Sutis.</p>
    	<p className="power_effects__description"><span>Efeito:</span> Aflição (Resistido e Superado por Fortitude; Fatigado e Prejudicado, Desabilitado e Exausto, Incapacitado), Condição Extra, Progressivo, Reversível • <span>1 ponto + 4 pontos por graduação</span>.</p>
	<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
    powerList.push(dimMak);


	// FÚRIA DO BERSERKER ◙ BERSERKER RAGE
	let berserkerRage: EnhancedTrait = PowerBuilder.createEnhancedTrait('Fúria do Berserker', new TraitEnhancement(1001, 'Força', 2));
	berserkerRage.enhancedAdvantages.push(AdvFactory.createFearless());
	berserkerRage.flats.push(ModFactory.createQuirk(2, '-1 para defesas ativas'));
	berserkerRage.descriptionElement = <>
		<p>Você pode ativar uma raiva furiosa em combate, tornando-o forte e destemido, mas sem prestar atenção à sua própria segurança. O mestre pode estabelecer um limite para as graduações de Força que você pode ganhar com esse poder, ou permitir que danos adicionais baseados em Força sejam adicionadosà Força Aumentada.</p>
		<p className="power_effects__description"><span>Efeito:</span> Vantagem Aumentada 1 (Destemido), Força Aumentada, Sustentada, Peculiaridade (–1 para defesas ativas, –2 pontos) • <span>1 ponto +2 pontos por graduação de Força adicional</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(berserkerRage);


	// GOLPE CHI ◙ CHI STRIKE
	let chiStrike: Damage = PowerBuilder.createDamage('Golpe Chi', 1, 1, true);
	chiStrike.descriptionElement = <>
		<p>Você concentra suas energias internas em um poderoso ataque desarmado, mais forte do que apenas sua força física. Esse poder geralmente possui uma falha como o Cansativo para representar o consumo de energia do usuário.</p>
		<p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força • <span>1 ponto por graduação</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(chiStrike);


	// GOLPE PENETRANTE ◙ BREAKING BLOW
	let breakingBlow: Damage = PowerBuilder.createDamage('Golpe Penetrante', 1, 1, true);
	breakingBlow.flats.push(ModFactory.createPenetrating(), ModFactory.createActivationModifier());
	breakingBlow.flaws.push(ModFactory.createLimited(1, 'Limitado a Objetos'));
	breakingBlow.descriptionElement = <>
		<p>Com um momento de concentração, você pode “atravessar” um objeto com uma força tremenda, permitindo-lhe destruir madeira, ou mesmo pedra e aço, com as mãos nuas. Você pode combinar isso com uma manobra de um Poder de Ataque para obter um efeito adicional.</p>
		<p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força, Penetrante, Limitado a Objetos, Ativação (ação de movimento, -1 ponto) • <span>1 ponto para a graduação 2, +1 ponto por graduação adicional</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(breakingBlow);


	// GOLPE FANTASMA ◙ GHOST FIGHTING
	let ghostFighting: StrengthEffect = PowerBuilder.createStrengthEffects('Golpe Fantasma');
	ghostFighting.flats.push(ModFactory.createAffectsInsubstantial());
	ghostFighting.descriptionElement = <>
		<p>Você conhece técnicas esotéricas para focar suas energias internas e atingir fantasmas e outros seres sobrenaturais incorpóreos, em que ataques materiais normalmente não funcionam.</p>
		<p className="power_effects__description"><span>Efeito:</span> Dano de Força Afeta Intangível • <span>1 ponto (meia graduação de Dano) ou 2 pontos (graduação de Dano total)</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(ghostFighting);


	// GRITO KIAI ◙ KIAI SHOUT
	let kiaiShout: Affliction = PowerBuilder.createAffliction('Grito Kiai', 1, 1, 'Vontade', 'Vontade', 'Tonto e Vulnerável', 'Atordoado e Indefeso');
	kiaiShout.extras.push(ModFactory.createArea(1, 'Cone'), ModFactory.createExtraCondition());
	kiaiShout.flaws.push(ModFactory.createSenseDependent('Audição'), ModFactory.createLimitedDegree());
	kiaiShout.descriptionElement = <>
		<p>Você aprendeu a arte do kiai, um feroz grito de batalha que, combinado com o controle da respiração, aproveita sua energia pessoal para produzir uma variedade de efeitos. O grito básico do kiai visa abalar e enervar seus oponentes, deixando-os vulneráveis quando você ataca.</p>
		<p className="power_effects__description"><span>Efeito:</span> Aflição em Área Cone (Resistido e Superado por Vontade; Tonto e Vulnerável, Atordoado e Indefeso), Condição Extra, Dependente da Audição, Grau Limitado • <span>1 ponto por graduação</span>.</p>
		<p>Poderes kiai mais exóticos envolvem efeitos mais parecidos com os encontrados na seção de Poderes Sônicos, incluindo a produção de rajadas sonoras apenas com a sua voz.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(kiaiShout);

	// TELEFONE ◙ EAR BOXING
	let earBoxing: Affliction = PowerBuilder.createAffliction('Telefone', 1, 1, 'Fortitude', 'Fortitude', 'Tonto e Prejudicado', 'Atordoado e Desabilitado');
	earBoxing.extras.push(ModFactory.createExtraCondition());
	earBoxing.flaws.push(ModFactory.createLimitedDegree());
	earBoxing.descriptionElement = <>
		<p>Um golpe duplo nos ouvidos de um alvo que fornece uma distração. Esse poder é uma façanha de poder efetiva com Dano de Força para um artista marcial confrontado com um alvo incrivelmente difícil ou invulnerável.</p>
		<p className="power_effects__description"><span>Efeito:</span> Aflição (Resistido e Superado por Vontade; Tonto e Prejudicado, Desabilitado e Atordoado), Condição Extra, Grau Limitado • <span>1 ponto por graduação</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(earBoxing);


    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
	// CAIR EM PÉ ◙ CATFALL
	let catfall: PowerOptions = PowerBuilder.createMovement('Cair em Pé', OptionsFactory.movementSlowFall());
	catfall.enhancedAdvantages.push(AdvFactory.createInstantUp());
	catfall.flaws.push(ModFactory.createLimited(1, 'Limitado a graduação de distância 0'));
	catfall.descriptionElement = <>
		<p>O treinamento e a técnica permitem que você fique facilmente de pé depois de uma queda, usando acrobacias e piruetas para não sofrer danos no processo.</p>	
		<p className="power_effects__description"><span>Efeito:</span> Vantagem Aumentada 1 (De Pé), Movimento 1 (Queda Suave), Limitado a graduação de distância 0 • <span>2 pontos</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(catfall);


	// DEFLETIR PROJÉTIL ◙ DEFLECTING PROJECTILE
	let deflectingProjectile: Power = PowerBuilder.createDeflection('Defletir Projétil');
	deflectingProjectile.flats.push(ModFactory.createQuirk(1, 'Requer um projétil ou arma de arremesso'))
	deflectingProjectile.descriptionElement = <>
		<p>Você pode bloquear ataques à distância, acertando-os com um projétil lançado ou arremessado por você mesmo; de desviar uma estrela ninja em pleno ar arremessando um par de hachis (ou outro objeto à mão) até desviar uma bala, atirando com uma da seu própria arma, por exemplo.</p>
		<p className="power_effects__description"><span>Efeito:</span> Defletir, Peculiaridade (requer um projétil ou arma de arremesso, –1 ponto) • <span>1 ponto por 2 graduações, 1 ponto por graduação adicional</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(deflectingProjectile);


	// CONTRAGOLPE ◙ Counterstrike
	let counterstrike: Damage = PowerBuilder.createDamage('Contragolpe');
	counterstrike.extras.push(ModFactory.createReaction('Quando atacado em combate corpo-a-corpo'));
	modifiersTreatment(counterstrike, ...counterstrike.extras);
	counterstrike.descriptionElement = <>
		<p>Seus reflexos de luta são tão afiados que qualquer ataque contra você corre o risco de sofrer um contra-ataque poderoso. A graduação do poder é limitada à graduação de Dano do seu ataque normal, normalmente Dano de Força.</p>
		<p className="power_effects__description"><span>Efeito:</span> Dano, Reação (quando atacado em combate corpo-a-corpo) • <span>1 ponto por graduação</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(counterstrike);

    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // CORRER NAS PAREDES ◙ RUN UP WALLS
	let runUpWalls: PowerOptions = PowerBuilder.createMovement('Correr nas Paredes', OptionsFactory.movementWalkOnWalls());
	runUpWalls.flaws.push(ModFactory.createLimited(1, 'Limitado a uma ação em movimento'), ModFactory.createLimited(1, 'Limitado a enquanto se move'));
	runUpWalls.descriptionElement = <>
		<p>Você pode percorrer curtas distâncias ao longo de superfícies verticais como paredes. Você pode fazê-lo apenas enquanto se move (você não pode ficar parado em uma superfície vertical) e apenas por uma ação de movimento, após a qual deve se mover para uma superfície horizontal ou cairá. Com um teste de Acrobacia, você pode correr em uma parede e, em seguida pular sobre um alvo para pegá-lo de surpresa por trás. Trate isso como um uso do Finta Ágil (Manual Mutantes & Malfeitores, página 84).</p>
		<p className="power_effects__description"><span>Efeito:</span> Movimento 2 (Escalar Paredes 2), Limitado a uma ação de movimento, Limitado a enquato se move • <span>1 ponto</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(runUpWalls);


	// KUNG FU VOADOR ◙ WIRE FU
	let wireFu: Power = PowerBuilder.createLeaping('Kung Fu Voador');
	wireFu.descriptionElement = <>
		<p>Você tem habilidades acrobáticas e de salto sobre-humanas, as de personagens em filmes de artes marciais. Normalmente, esse poder é quase automático, mas você pode aplicar o modificador de Exige Teste (Acrobacia) para diminuir seu custo.</p>
		<p className="power_effects__description"><span>Efeito:</span> Saltar • <span>1 ponto por graduação</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(wireFu);


	// PASSOS DE PLUMA ◙ FEATHER STEP
	let featherStep: PowerOptions = PowerBuilder.createMovement('Passos de Pluma', OptionsFactory.movementWalkOnWater(), OptionsFactory.movementTrackless(1, 'Audição'));
	featherStep.flaws.push(ModFactory.createLimited(1, 'Limitado a superfícies sólidas'))
	featherStep.descriptionElement = <>
		<p>Você pode ficar em pé sobre superfícies que normalmente não suportariam seu peso, como um galho de árvore fino, uma folha de papel ou sobre neve fresca, sem afundar ou danificar a superfície, e é capaz de se mover normalmente.</p>
		<p className="power_effects__description"><span>Efeito:</span> Movimento 2 (Andar na Água, Sem Rastros), Limitado a superfícies sólidas • <span>2 pontos</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(featherStep);

    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILIDADES
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // COMBATE CEGO ◙ BLIND FIGHTING
    let blindFighting: PowerOptions = PowerBuilder.createSenses('Combate Cego', OptionsFactory.sensesAccurate('Audição'));
    blindFighting.descriptionElement = <>
		<p>Você treinou para se mover e lutar sem usar seus olhos, permitindo-lhe lidar mais facilmente com a escuridão, a cegueira e os inimigos escondidos de várias maneiras, usando apenas os ouvidos. Alguns usuários dessa técnica são realmente cegos, compensando com esse poder para ter suas habilidades de luta.</p>	
		<p className="power_effects__description"><span>Efeito:</span> Sentidos 2 (Audição Acurada) • <span>2 pontos</span>.</p>
		<p>Uma versão um pouco menos cara (e cinematográfica) desse poder é a Vantagem Aumentada (Ataque Preciso) para ataques corpo a corpo contra ocultação. Entretanto, ao contrário da versão completa, essa não afeta ataques à distância nem o alerta sobre do ambiente.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(blindFighting);


	// EQUILÍBRIO DO CHI ◙ CHI BALANCE
	let chiBalance: Power = PowerBuilder.createHealing('Equilíbrio do Chi');
	chiBalance.descriptionElement = <>
		<p>Manipular pontos de pressão e meridianos energéticos, além de usar sua própria energia interna, permite equilibrar e alinhar as energias de um paciente para tratar e curar vários males. Modificadores de cura como Energizante, Persistente e Restaurador são comuns para esse poder. Uma Peculiaridade envolvendo o tratamento que leva pelo menos 10 minutos (tornando-o utilizável somente fora do tempo de ação) também é comum, valendo -2 pontos.</p>
		<p className="power_effects__description"><span>Efeito:</span> Cura (chi) • <span>2 pontos por graduação</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(chiBalance);


	// FÔLEGO EXTRA ◙ SECOND WIND
	let secondWind: Power = PowerBuilder.createHealing('Fôlego Extra');
	secondWind.flats.push(ModFactory.createTrigger(1, 'Quando sofrer dois ou mais graus de Dano'));
	secondWind.flaws.push(ModFactory.createLimited(1, 'Limitado a si mesmo'));
	secondWind.descriptionElement = <>
		<p>Sua determinação, força de vontade ou talvez energia interna permitem ignorar os efeitos dos danos e continuar lutando. Depois de usar o Fôlego Extra em um conflito, você não poderá usá-lo novamente até ter a oportunidade de descansar (“reiniciando” o modificador Engatilhado).</p>
		<p className="power_effects__description"><span>Efeito:</span> Cura, Engatilhado 1 (quando sofrer dois ou mais graus de dano), Limitado ao Si Mesmo • <span>1 ponto + 1 ponto por graduação</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(secondWind);


	// FOCO DE CHI ◙ CHI FOCUS
	let chiFocus: EnhancedTrait = PowerBuilder.createEnhancedTrait('Foco de Chi');
	chiFocus.descriptionElement = <>
		<p>Ao concentrar sua energia interna por meio de técnicas de meditação, você pode aumentar suas habilidades de maneiras diferentes. Características comuns do foco do chi incluem Força, Vigor, Agilidade e Prontidão, além de Fortitude e Vontade. Se você pode aumentar características diferentes, mas não todas de uma vez, adicione Efeitos Alternativos ao primeiro.</p>
		<p className="power_effects__description"><span>Efeito:</span> Característica Aumentada • <span>conforme característica aumentada</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(chiFocus);


	// LEITURA DE CHI ◙ CHI READING
	let chiReading: PowerOptions = PowerBuilder.createSenses('Leitura de Chi', OptionsFactory.sensesDetection('Chi'), OptionsFactory.sensesAcute('Detectar Chi'), OptionsFactory.sensesAnalytic('Detectar Chi'));
	chiReading.descriptionElement = <>
		<p>Você pode “ler” ou escanear as energias internas de outra criatura, sentindo seu grau de saúde e equilíbrio dessas energias. Entre outras coisas, a Leitura do Chi é útil para diagnosticar bloqueios e outros males envolvendo o chi de um sujeito. Observe que o poder base não tem Alcance, exigindo que você examine o assunto de perto (embora você não precise tocá-lo). Para ler o chi a uma distância maior, aplique uma graduação adicional de Sentidos com Alcance.</p>
		<p className="power_effects__description"><span>Efeito:</span> Sentidos 3 (Detectar Chi, Aguçado, Analítico) • <span>3 pontos</span>.</p>
		<p><b>Material:</b> Perfis de Poder - Poderes Marciais.</p>
	</>;
	powerList.push(chiReading);


    return powerList;
}