import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import { Affliction, Damage, EnhancedTrait, Morph, MultiplePowers, Power, PowerOptions, StrengthEffect, Summon, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _animalPowerProfile: Power[] = animalPowerProfile();

export function animalPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Aperto Esmagador: Força Aprimorada, Limitada a Agarrar • 1 ponto por graduação. ◙ CRUSHING GRIP
    let crushingGrip: EnhancedTrait = PowerBuilder.createEnhancedTrait('Aperto Esmagador', new TraitEnhancement(1001, 'Força', 1));
    crushingGrip.flaws.push(ModFactory.createLimited(1, 'Limitado a Agarrar'));
    crushingGrip.descriptionElement = <>
        <p>Quer se trate de um poderoso abraço de urso ou das serpentinas constritivas tipo a píton, você tem um poderoso aperto capaz de segurar e apertar um oponente, A Força Aprimorada concedida por este poder ainda é limitada pelo nível de poder. Aperto Esmagador é muitas vezes acompanhado por vantagens como Agarrar Aprimorado e Imobilizar Aprimorado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Força Aprimorada, Limitada a Agarrar • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(crushingGrip);

    // Armas Naturais: Dano baseado na Força • 1 ponto por graduação. ◙ NATURAL WEAPONS
    let naturalWeapons: Damage = PowerBuilder.createDamage('Armas Naturais', 1, 1, true);
    naturalWeapons.descriptionElement = <>
        <p>A natureza equipa os animais com armas que vão desde garras, dentes afiados, presas, chifres, espinhos e mandíbulas fortes, você possui armas naturais semelhantes; algumas podem ser Penetrantes, enquanto outras têm um efeito de veneno Ligado (veja o poder de Veneno, a seguir) ou graduações de Crítico Aprimorado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(naturalWeapons);

    // Choque: Aflição Cumulativa (choque elétrico; Resistido por Fortitude; Tonto, Atordoado, Incapacitado • 2 pontos por graduação. ◙ SHOCK
    let shock: Affliction = PowerBuilder.createAffliction('Choque', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    shock.extras.push(ModFactory.createCumulative());
    shock.descriptionElement = <>
        <p>Você pode liberar um poderoso choque pelo toque, como uma enguia elétrica. Se você puder gerar o choque por reflexo sempre que alguém o tocar, aplique o modificador Reação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa (choque elétrico; Resistido por Fortitude; Tonto, Atordoado, Incapacitado • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(shock);

    // Espinhos: Dano de reação (a ser tocado) • 4 pontos por graduação. ◙ QUILLS
    let quills: Damage = PowerBuilder.createDamage('Espinhos');
    quills.extras.push(ModFactory.createReaction('Ao ser tocado'));
    modifiersTreatment(quills, ...quills.extras);
    quills.descriptionElement = <>
        <p>Você tem uma camada de espinhos afiados cobrindo seu corpo, fazendo com que seja perigoso agarra-lhe e permitir que você cause mais dano em combate corpo-a-corpo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano, Reação (Ao ser tocado) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(quills);

    // Investida Feroz: Dano baseado na força, limitado à investida • 1 ponto por 2 graduações. ◙ FEROCIOUS CHARGE
    let ferociousCharge: Damage = PowerBuilder.createDamage('Investida Feroz', 1, 1, true);
    ferociousCharge.flaws.push(ModFactory.createLimited(1, 'Limitado à investida'));
    ferociousCharge.descriptionElement = <>
        <p>Com uma corrida de movimento em seu oponente, você pode bater com força considerável, como um rinoceronte ou um touro em investida, Proteção ou Imunidade 2 (Dano do próprio Encontrão) é comum com esse poder, assim como a vantagem Crítico Aprimorado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força, Limitado a investida • <span>1 pontos por 2 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(ferociousCharge);

    // Rugido Terrível: Intimidação Aprimorada • 1 ponto por 2 graduações. ◙ TERRIFYING ROAR
    let terrifyingRoar: EnhancedTrait = PowerBuilder.createEnhancedTrait('Rugido Terrível', new TraitEnhancement(3005, 'Intimidação', 2));
    terrifyingRoar.descriptionElement = <>
        <p>Você pode emitir um rugido terrível, gritar ou fazer outro chamado animal capaz de abalar e assustar seus inimigos. Um rugido realmente aterrorizante pode ser uma Aflição em Área Percepção (Auditiva).</p>
        <p className="power_effects__description"><span>Efeito:</span> Intimidação Aumentada • <span>1 pontos por 2 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(terrifyingRoar);

    // Veneno: Aflição Progressiva (Resistido pela Resistência, Superado pela Fortitude; Tonto, Atordoado, Incapacitado) ◙ VENOM
    let venom: Affliction = PowerBuilder.createAffliction('Veneno', 1, 1, 'Resistência', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    venom.extras.push(ModFactory.createProgression());
    venom.descriptionElement = <>
        <p>O reino animal é preenchido com uma grande variedade de criaturas venenosas, a maioria usando presas ou ferrões para injetar seu veneno em um alvo (daí o uso de Resistência para o teste inicial do efeito).</p>
        <p>O veneno pode ser associado a um efeito de dano para métodos de injeção mais sérios, como garras envenenadas ou presas semelhantes a adagas, varie as condições impostas pela Aflição para se adequar a diferentes tipos de venenos: os paralíticos, por exemplo, podem impedir, imobilizar e paralisar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Intimidação Aumentada • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(venom);

    // Teia: Aflição Cumulativa de Alcance à Distância (Resistido por Esquiva; Impedido e Vulnerável, Indefeso e Imobilizado), Condição Extra, Grau Limitado • 3 pontos por graduação. ◙ WEBBING
    let webbing: Affliction = PowerBuilder.createAffliction('Teia', 2, 1, 'Esquiva', 'Dano ou Força', 'Impedido e Vulnerável', 'Imóvel e Indefeso');
    webbing.extras.push(ModFactory.createExtraCondition(), ModFactory.createCumulative());
    webbing.flaws.push(ModFactory.createLimitedDegree());
    webbing.descriptionElement = <>
        <p>Você pode produzir teias como as de uma aranha, mas dimensionadas para o tamanho humano, dando à sua teia maior resistência à tração e durabilidade. Além de usar a sua teia como um ataque, você pode usá-lo para o efeito Movimento (Balançar-se) ou como um golpe mais comum.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa à Distância (Resistido por Esquiva, Superado por Dano ou Força; Impedido e Vulnerável, Indefeso e Imobilizado), Condição Extra, Grau Limitado • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(webbing);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Pele Protetora: Proteção • 1 ponto por graduação. ◙ PROTECTIVE HIDE
    let protectiveHide: Power = PowerBuilder.createProtection('Pele Protetora');
    protectiveHide.descriptionElement = <>
        <p>Sua pele é mais resistente do que o normal, sendo de couro ou coberta com escamas blindadas, por exemplo. Para peles extremamente resistentes ou blindadas, adicione graduações de Impenetrável.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(protectiveHide);

    // Regenerar: Regeneração, Persistente • 2 pontos por graduação. ◙ REGROWTH
    let regrowth: Power = PowerBuilder.createRegeneration('Regenerar');
    regrowth.extras.push(ModFactory.createPersistent());
    regrowth.descriptionElement = <>
        <p>Como certos lagartos ou vermes, você pode regenerar partes do corpo perdidas e curar rapidamente de uma lesão, ignorando muitas de suas complicações.</p>        
        <p className="power_effects__description"><span>Efeito:</span> Regeneração, Persistente • <span>1 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;

    //  Comprimir: Movimento (Permear), Limitado a Pequenos Espaços • 1 ponto por graduação. ◙ SQUEEZE THROUGH
    let squeezeThrough: PowerOptions = PowerBuilder.createMovement('Comprimir', OptionsFactory.movementPermeate());
    squeezeThrough.flaws.push(ModFactory.createLimited(1, 'Limitado a pequenos espaços'));
    squeezeThrough.descriptionElement = <>
        <p>Você pode comprimir e deslocar seu corpo através de pequenos espaços que um humano comum nunca poderia atravessar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento (Permear), Limitado a Pequenos Espaços • <span>1 ponto por graduação, até 3 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(squeezeThrough);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    //  Rastejo da Serpente: Movimento 1 (Deslizar) • 2 pontos ◙ SERPENT SLITHER
    let serpentSlither: PowerOptions = PowerBuilder.createMovement('Rastejo da Serpente', OptionsFactory.movementSlide());
    serpentSlither.descriptionElement = <>
        <p>Como uma cobra, você pode deslizar pelo chão e escalar de cabeça as superfícies que seu corpo pode agarrar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento (Deslizar) • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(serpentSlither);

    //  Escalar Paredes: Movimento (Escalar Paredes) • 2 pontos por graduação, até 2 graduações. ◙ WALL-WALKER
    let wallWalker: PowerOptions = PowerBuilder.createMovement('Escalar Paredes', OptionsFactory.movementWalkOnWalls(2));
    wallWalker.descriptionElement = <>
        <p>Você pode se ater a paredes e tetos como um inseto (ou alguns tipos de lagartos e salamandras).</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento (Escalar Paredes) • <span>2 pontos por graduação, até 2 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(wallWalker);

    //  Asas: Voo, Asas • 1 ponto por graduação ◙ WINGS
    let wings: Power = PowerBuilder.createFlight('Asas');
    wings.flaws.push(ModFactory.createFlightWings());
    wings.descriptionElement = <>
        <p>Você tem asas totalmente funcionais: parecidas com pássaros, semelhantes a morcegos ou até mesmo insetos ou borboletas. Você pode fazer suas asas crescer e encolher à vontade; se isso demorar mais que uma ação livre, aplique o modificador Ativação ao seu poder. O voo mais rápido sustentado por um animal é aproximadamente o grau de Velocidade 6.</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo, Asas • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(wings);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILITÁRIOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Camuflagem Camaleão: Camuflagem (Visual) 2, Mesclar • 2 pontos. ◙ CHAMELEON CAMOUFLAGE
    let chameleonCamouflage: PowerOptions = PowerBuilder.createConcealment('Camuflagem Camaleão', OptionsFactory.concealOneVisual('Visão Normal'));
    chameleonCamouflage.flaws.push(ModFactory.createConcealmentBlending());
    chameleonCamouflage.descriptionElement = <>
        <p>Você rapidamente muda sua cor e padrão para combinar com seu entorno, permitindo que você se misture ao fundo como um camaleão, embora este poder seja muito mais adaptativo e eficiente.</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem (Visual) 2, Mesclar • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(chameleonCamouflage);

    // Companheiro animal: Invocar Companheiro Animal, Heroico, Movimentação Individual • 3 pontos por graduação. ◙ ANIMAL COMPANION
    let animalCompanion: Summon = PowerBuilder.createSummon('Companheiro Animal');
    animalCompanion.extras.push(ModFactory.createSummonHeroic());
    animalCompanion.flaws.push(ModFactory.createSummonSelfPowered());
    animalCompanion.descriptionElement = <>
        <p>Você tem um aliado animal ou companheiro capaz de entender pelo menos os comandos simples e levá-los para fora, e provavelmente bem favorável a você. Seu companheiro pode ser um animal comumente treinado ou um espécime incomum de alguma forma, como ter um Intelecto maior do que o normal ou habilidades incomuns. Crie seu companheiro como personagem com 15 pontos de poder por graduação, usando os exemplos de animais no Livro Básico e no Guia do Mestre como modelos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar Companheiro Animal, Heroico, Movimentação Individual • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(animalCompanion);

    // Criar Quimera: Invocar Quimera, Tipo Amplo (Animais Misturados) Heroico, Limitado a Animais Disponíveis • 4 pontos por graduação. ◙ CREATE CHIMERA
    let createChimera: Summon = PowerBuilder.createSummon('Criar Quimera');
    createChimera.extras.push(ModFactory.createSummonVariableType(2, 'Animais Misturados'), ModFactory.createSummonHeroic());
    createChimera.flaws.push(ModFactory.createLimited(1, 'Limitado a animais disponíveis'));
    createChimera.descriptionElement = <>
        <p>Você tem o poder incomum de “fundir” dois ou mais animais diferentes, criando uma criatura combinada com uma mistura de suas características — uma quimera — capaz de obedecer seus comandos. Sua graduação no poder define o limite da quimera mais poderosa que você pode criar. Uma vez que você não mantém mais o poder, os animais que formam a quimera retomam às suas formas normais (e provavelmente a seus hábitos e habitats normais o mais rápido possível).</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar Quimera, Tipo Amplo (Animais Misturados) Heroico, Limitado a Animais Disponíveis • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(createChimera);

    // Falar com Animais: Compreender 2 (Animais) • 4 pontos. ◙ SPEAK WITH ANIMALS
    let speakWithAnimals: PowerOptions = PowerBuilder.createComprehend('Falar com Animais', OptionsFactory.comprehendAnimals(2));
    speakWithAnimals.descriptionElement = <>
        <p>Você pode se comunicar com os animais e eles podem responder a você. Esse poder não necessariamente dá aos animais maiores graus de inteligência, de modo que sua comunicação pode se limitar a conceitos e impressões sensoriais bastante simples. Se você puder “falar” com animais sem falar em voz alta (você simplesmente acha suas respostas), aplique o modificador Sutil. Se os outros puderem entender os animais quando você estiver por perto, aplique o modificador Afeta Outros. Para se comunicar com animais em distâncias maiores, use o efeito Comunicação (ou Invocar, se você simplesmente “chamar” animais para ajudá-lo).</p>
        <p className="power_effects__description"><span>Efeito:</span> Compreender 2 (Animais) • <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(speakWithAnimals);

    // Forma Animal: Morfar 2 (Formas Animais), Metamorfo • 10 + 1 por graduação de Metamorfo. ◙ ANIMAL FORM
    let animalForm: Morph = PowerBuilder.createMorph('Forma Animal', 1);
    animalForm.descriptionElement = <>
        <p>Você pode se transformar em uma forma bestial ou animal. Formas intermediárias comuns são misturas humanoides de traços humanos e animais, como um licantropo clássico.</p>
        <p>A versão padrão deste poder permite que você assuma uma única forma animal sem mais pontos de poder do que sua forma normal (humana). Assumindo múltiplas formas, defina como a graduação de Morfar para 2 (para um tipo geral de animais) ou 3 (para todos os animais) e aplique uma graduação de Metamorfo para cada forma individual. Consulte os arquétipos animais nas páginas 133-136 do Guia do Mestre para obter uma lista de formas animais eficientes. Isto inclui o arquétipo de Enxame, permitindo que você se transforme em insetos (ou criaturas minúsculas similares) como um único animal.</p>
        <p>Uma forma humanoide “intermediária” conta como um Metamorfo separado e mistura características humanoides e animais, permitindo, entre outras coisas, falar e ter as mãos enquanto ganha muitas das outras características do animal. As várias dificuldades de função na forma animal são cobertas por complicações.</p>
        <p>Se você pode assumir qualquer forma animal, veja o poder Metamorfose do Poderes de Transformação, com o Limitado a “Somente a Formas Animais”.</p>
        <p className="power_effects__description"><span>Efeito:</span> Morfar 2 (Formas Animais), Metamorfo • <span>10 + 1 por graduação de Metamorfo</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(animalForm);

    // Invocar Animal: Invocar Animais 3, Tipo Amplo (Animais), Horda, Capangas Múltiplos 5 (32 animais), Movimentação Individual • 42 pontos ◙ ANIMAL SUMMONING
    let animalSummoning: Summon = PowerBuilder.createSummon('Invocar Animais', 3);
    animalSummoning.extras.push(ModFactory.createSummonVariableType(2, 'Animais'), ModFactory.createSummonHorde(), ModFactory.createSummonMultipleMinions(5));
    animalSummoning.flaws.push(ModFactory.createSummonSelfPowered());
    animalSummoning.descriptionElement = <>
        <p>Você pode convocar animais para lhe ajudar com seus problemas. A versão padrão deste poder funciona em animais naturais e em seus arredores próximos, os animais vêm em resposta ao seu chamado sob seu próprio poder e cumprem seus comandos com o melhor de suas habilidades. O Mestre determina quais animais (se houverem) estão próximos e com que rapidez eles podem responder.</p>
        <p>A graduação listada é suficiente para invocar qualquer um dos animais no Guia do Mestre (exceto por uma lula gigante) ajustar com base no tipo e quantidade de animais que o personagem pode chamar. bandos de pássaros, por exemplo, substituem o Tipo Geral e podem convocar alguns enxames (Guia do Mestre, página 135) em vez de um total de 5 Capangas, o mesmo para Invocação Animal limitada à vida marinha. Se você invocar os animais do nada, fazendo com que apareçam instantaneamente ao seu lado, remova a falha de Movimentação Individual.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar Animais 3, Tipo Amplo (Animais), Horda, Capangas Múltiplos 5 (32 animais), Movimentação Individual • <span>42 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(animalSummoning);

    // Mimetismo Animal: Variável (características físicas), Limitado a características possuídas por animais • 6 pontos por graduação. ◙ ANIMAL MIMICRY
    let animalMimicry: Variable = PowerBuilder.createVariable('Mimetismo Animal', 1, 'Características Físicas');
    animalMimicry.flaws.push(ModFactory.createLimited(1, 'Limitado a características possuídas por animais'));
    animalMimicry.descriptionElement = <>
        <p>Você pode imitar temporariamente as características de diferentes animais. Veja o perfil de poder Meta Poderes para mais sobre mimetismo em geral.</p>
        <p className="power_effects__description"><span>Efeito:</span> Variável (características físicas), Limitado a características possuídas por animais • <span>6 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(animalMimicry);

    // Múltiplos Membros: Membros Extra • 1 ponto por graduação. ◙ MULTIPLE LIMBS
    let multipleLimbs: Power = PowerBuilder.createExtraLimbs('Múltiplos Membros');
    multipleLimbs.descriptionElement = <>
        <p>Você tem membros adicionais, como muitos membros do reino animal. Esse poder varia de uma cauda preênsil (capaz de funcionar como uma mão) a pés adaptados para funcionar como mãos ou braços (ou tentáculos) adicionais.</p>
        <p className="power_effects__description"><span>Efeito:</span> Membros Extra • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>
    </>;
    powerList.push(multipleLimbs);

    // Sentidos Animais: Sentidos 1 • 1 ponto por graduação ◙ ANIMAL SENSES
    let animalSenses: PowerOptions = PowerBuilder.createSenses('Sentidos Animais');
    animalSenses.descriptionElement = <>
        <p>Os animais têm uma enorme gama de habilidades sensoriais em comparação com os seres humanos normais. Alguns dos efeitos do Sentido Animal podem incluir:</p>
        <ul>
            <li><b>Estendido:</b> Alguns animais possuem sentidos estendidos em comparação aos humanos, notadamente a visão de algumas aves predatórias (1 graduação).</li>
            <li><b>Olfato Aguçado:</b> Muitos animais têm um olfato aguçado (1 graduação), capaz de distinguir os indivíduos apenas pelo cheiro, ou até mesmo um sentido analítico (2 graduações no total) capaz de captar cheiros e pistas sutis. Rastreamento utilizando esta habilidade também é comum para predadores (1 graduação).</li>
            <li><b>Olhos multifacetados:</b> Os insetos têm frequentemente olhos multifacetados (ou múltiplos olhos), concedendo-lhes os benefícios da Visão Radial (1 graduação).</li>
            <li><b>Navegação:</b> Aves e alguns peixes parecem ter um senso inato de navegação (Sentido de Direção, 1 graduação).</li>
            <li><b>Receptores de Calor:</b> Vários répteis têm receptores sensíveis ao calor, concedendo-lhes os benefícios da Infravisão (1 graduação).</li>
            <li><b>Sentido de Sobrevivência:</b> Os animais de presas geralmente têm um senso sobrenatural de perigo, talvez fornecendo os benefícios do Sentido de Perigo (1 graduação).</li>
            <li><b>Sonar:</b> Animais como morcegos e alguns cetáceos usam a eco-localização, fornecendo-lhes uma espécie de sonar (Audição Acurada, 2 graduações).</li>
            <li><b>Ultra-Audição:</b> Animais como cães e algumas das criaturas que usam o sonar (mencionado acima) têm alcance de audição no ultrassom (1 graduação).</li>
            <li><b>Visão na Penumbra:</b> Os animais noturnos têm uma visão noturna consideravelmente melhor que os humanos, proporcionando uma visão com pouca luz (1 graduação).</li>
        </ul>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>        
    </>;
    powerList.push(animalSenses);

    // Sentidos Animais: Variável 1 (características físicas) Limitado a características de animais, limitada a efeitos sensoriais • 5 pontos. ◙ ANIMAL SENSES
    let animalSensesVariable: Variable = PowerBuilder.createVariable('Sentidos Animais Variáveis', 1, 'Características Físicas');
    animalSensesVariable.flaws.push(ModFactory.createLimited(1, 'Limitado a Efeitos Sensoriais'), ModFactory.createLimited(1, 'Limitado a características possuídas por animais'));
    animalSensesVariable.descriptionElement = <>
        <p>Os animais têm uma enorme gama de habilidades sensoriais em comparação com os seres humanos normais. Alguns dos efeitos do Sentido Animal podem incluir:</p>
        <ul>
            <li><b>Estendido:</b> Alguns animais possuem sentidos estendidos em comparação aos humanos, notadamente a visão de algumas aves predatórias (1 graduação).</li>
            <li><b>Olfato Aguçado:</b> Muitos animais têm um olfato aguçado (1 graduação), capaz de distinguir os indivíduos apenas pelo cheiro, ou até mesmo um sentido analítico (2 graduações no total) capaz de captar cheiros e pistas sutis. Rastreamento utilizando esta habilidade também é comum para predadores (1 graduação).</li>
            <li><b>Olhos multifacetados:</b> Os insetos têm frequentemente olhos multifacetados (ou múltiplos olhos), concedendo-lhes os benefícios da Visão Radial (1 graduação).</li>
            <li><b>Navegação:</b> Aves e alguns peixes parecem ter um senso inato de navegação (Sentido de Direção, 1 graduação).</li>
            <li><b>Receptores de Calor:</b> Vários répteis têm receptores sensíveis ao calor, concedendo-lhes os benefícios da Infravisão (1 graduação).</li>
            <li><b>Sentido de Sobrevivência:</b> Os animais de presas geralmente têm um senso sobrenatural de perigo, talvez fornecendo os benefícios do Sentido de Perigo (1 graduação).</li>
            <li><b>Sonar:</b> Animais como morcegos e alguns cetáceos usam a eco-localização, fornecendo-lhes uma espécie de sonar (Audição Acurada, 2 graduações).</li>
            <li><b>Ultra-Audição:</b> Animais como cães e algumas das criaturas que usam o sonar (mencionado acima) têm alcance de audição no ultrassom (1 graduação).</li>
            <li><b>Visão na Penumbra:</b> Os animais noturnos têm uma visão noturna consideravelmente melhor que os humanos, proporcionando uma visão com pouca luz (1 graduação).</li>
        </ul>
        <p>Geralmente, os personagens têm um conjunto fixo de sentidos animais, ou adquirem os sentidos de uma forma animal específica (veja a Forma Animal), Aqueles capazes de obter qualquer sentido animal, podem ter uma versão limitada do Mimetismo Animal. Este poder pode conceder 5 pontos de poder em sentidos animais como um efeito sustentado, utilizando uma ação padrão para realocar pontos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Variável (características físicas), Limitado a características possuídas por animais, Limitado a efeitos sensoriais • <span>5 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Animais.</p>        
    </>;
    powerList.push(animalSensesVariable);


    return powerList;
}