import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from "../Builders-Factories/AdvantageFactory";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions, Summon, Variable } from "../../Types/CharactersTraits/Power";
import * as CopyFactory from "../Builders-Factories/CopyFactory";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from '../../Types/CharactersTraits/TraitEnhancement';
import { _gravitionalPowers } from "./GravitationalPowers";
import { _EffectManager } from "../../Database/Effects";
import { _strengthPowers } from "./StrengthPowers";
import { _mindPowersProfile as _mindPowers, _mindPowersProfile } from "./MindPowers";
import { _metaPowersProfile } from "./MetaPowers";
import { _firePowersProfile } from "./FirePowers";
import { _airPowersProfile } from "./AirPowers";
import { _speedPowerProfile } from "./SpeedPowers";
import { _cosmicPowerProfile } from "./CosmicPowers";
import { _armorPowerProfile } from "./ArmorPowerProfile";
import { _animalPowerProfile } from "./AnimalPowerProfile";
import { _talentPowerProfile } from "./TalentPowerProfile";
import { _timePowerProfile } from "./TimePowerProfile";
import { _martialPowerProfile } from "./MartialPowerProfile";
import { _technologyPowerProfile } from "./TechnologyPowerProfile";
import { _morphingPowerProfile } from "./MorphingPowerProfile";
import { _elementPowerProfile } from "./ElementPowerProfile";

/**
 * Monta os Poderes bases do Livro.
 * @returns {Power[]} Poderes base.
*/
export function coreBookPowers(): Power[] {
  let powerList: Power[] = [];

  let alternateForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa', 1);
  alternateForm.descriptionElement = <>
    <p>Você pode se transformar em algo que não seja apenas carne e osso, de um corpo de aço orgânico a uma nuvem de gás, uma massa de líquido, um enxame de robôs do tamanho de insetos ou qualquer outra coisa que possa inventar. Escolha um conjunto de efeitos que reflitam as capacidades da sua Forma Alternativa, baseado nos exemplos a seguir. Então escolha a ação exigida para assumir sua Forma Alternativa: caso exija uma ação de movimento, diminua 1 ponto de poder do custo total dos efeitos. Caso exija uma ação padrão, diminua 2 pontos. Veja Ativação para detalhes.</p>
    <p>A seguir estão os exemplos.</p>
    <ul>
      <li><b>Bidimensional:</b> você pode achatar seu corpo para se tornar quase infinitamente fino. Camuflagem (Visual, Limitada a Um Lado), Dano (Penetrante — laterais cortantes), Intangibilidade 1 e Movimento (Deslizar).</li>
      <li><b>Energia:</b> você é feito de energia, como fogo ou eletricidade. Dano (perto ou à distância), Imunidade, Intangibilidade 3, Teleporte (Meio de Energia) e Voo.</li>
      <li><b>Enxame:</b> seu "corpo" é na verdade composto por milhares de pequenas criaturas — insetos, vermes ou até mesmo pequenos robôs. Imunidade, Intangibilidade 2, Movimento (Deslizar, Escalar Paredes) e Voo.</li>
      <li><b>Fantasma:</b> você é intangível e invisível, e praticamente não é afetado pelo mundo físico. Camuflagem (Visual), Imunidade, Intangibilidade 4 e Voo.</li>
      <li><b>Gasosa:</b> você é uma nuvem de gás, como névoa ou brumas. Aflição (Sufocamento), Camuflagem (Visual, Ataque), Imunidade, Intangibilidade 2 e Voo.</li>
      <li><b>Heróica:</b> você tem uma forma "heróica" além de sua forma "normal". Em essência, todos os seus poderes têm o modificador Ativação! A incapacidade de assumir sua forma heróica pode constituir uma complicação para você de tempos em tempos.</li>
      <li><b>Líquida:</b> você é feito de um líquido (como água). Aflição (Sufocamento), Alongamento, Camuflagem (Visual, Limitada a Embaixo da Água), Imunidade, Intangibilidade 1 e Natação.</li>
      <li><b>Partículas:</b> seu corpo é composto de grânulos ou partículas como areia, pó, sal... Alongamento, Dano, Imunidade, Intangibilidade 1 e Movimento (Deslizar).</li>
      <li><b>Sólida:</b> você é feito de uma substância sólida e dura como pedra ou metal. Força Aumentada, Vigor Aumentado, Imunidade, e Proteção.</li>
      <li><b>Sombra:</b> você se transforma em uma sombra viva. Camuflagem (Visual, Limitada à Escuridão e às Sombras), Imunidade, Intangibilidade 4 e Movimento (Deslizar, Escalar Paredes).</li>
    </ul>
  </>;
  powerList.push(alternateForm);

  let powerLifting: Power = PowerBuilder.createPowerLifting('Levantamento de Carga');
  powerLifting.descriptionElement = <>
    <p>Sua capacidade de carga e de erguer peso estão fora de proporção com o resto de sua força. Cada graduação neste poder concede um bônus de +1 em sua graduação de Força para determinar quanto peso você pode erguer e carregar, mas não aumenta outros efeitos de Força.</p>
    <p className="power_effects__description"><span>Efeito:</span> Força Aumentada, Limitado a Carga. <span>• 1 ponto por graduação</span></p>
  </>;
  powerList.push(powerLifting);

  /********************************************************/
  /********************************************************/
  // Absorção de Energia
  let energyAbsortion: EnhancedTrait = PowerBuilder.createEnhancedTrait("Absorção de Energia");
  energyAbsortion.extras.push(ModFactory.createReaction('Ao ser atacado por energia selecionada', 1), ModFactory.createFades());
  energyAbsortion.descriptionElement = <>
    <b>Efeito de Poder</b>
    <ul>
      <li><b>Custo</b>: Conforme Característica.</li>
      <li><b>Tipo</b>: Geral.</li>
      <li><b>Ação</b>: Livre.</li>
      <li><b>Distância</b>: Pessoal.</li>
      <li><b>Duração</b>: Sustentada.</li>
    </ul>
    <p>Você pode melhorar uma de suas características, escolhida quando compra este efeito. Enquanto este efeito estiver ativo, você aumenta a característica escolhida em sua graduação. Assim, por exemplo, Força Aumentada 5 aumenta sua Força em +5 enquanto estiver ativa. A característica aumentada ainda está sujeita aos limites do nível de poder.</p>
    <p>O custo por graduação de Característica Aumentada é igual ao custo por graduação da característica afetada. A diferença é que Característica Aumentada é um efeito de poder, em vez de uma característica natural e, como tal, pode ser combinada com esforço extra e outros efeitos.</p>
  </>;
  powerList.push(energyAbsortion);
  
  /********************************************************/
  /********************************************************/
  // Armadilha
  let snare: Affliction = PowerBuilder.createAffliction('Armadilha', 2, 1, 'Esquiva', 'Dano ou Prestidigitação', 'Impedido e Vulnerável', 'Indefeso e Imobilizado');
  snare.name = 'Armadilha';
  snare.resistedBy = 'Esquiva';
  snare.extras.push(ModFactory.createCumulative(), ModFactory.createExtraCondition());
  snare.flaws.push(ModFactory.createLimitedDegree());
  snare.descriptionElement = <>
    <p>Você prende um alvo com gelo, cola, teia, energia e assim por diante (o que quer que seja adequado a seus descritores). O alvo faz um teste de salvamento de Esquiva contra a CD do seu efeito. Um grau de falha o deixa impedido e vulnerável, enquanto dois ou mais graus deixam-no indefeso e imobilizado.</p>
    <p>O teste de salvamento para se libertar de uma Armadilha é baseado no Dano (incluindo Dano de Força) ou em Prestidigitação, para quebrar o efeito ou escorregar para fora dele. Isso é parte da Resistência Alternativa do poder, sem alteração no seu custo.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição, À Distância Cumulativa, Condição Extra, Grau Limitado (Resistido por Esquiva, Superada por Dano ou Prestidigitação. Impedido e Vulnerável, Imóvel e Indefeso). <span>• 3 pontos por graduação.</span></p>
  </>;
  powerList.push(snare);
  
  /********************************************************/
  /********************************************************/
  // Aura de Energia
  let energyAura: Damage = PowerBuilder.createDamage('Aura de Energia');
  energyAura.extras.push(ModFactory.createReaction('Ao ser tocado desarmado ou agarrado/agarrando'));
  modifiersTreatment(energyAura, ...energyAura.extras);
  energyAura.descriptionElement = <>
    <p>Você pode cercar seu corpo com uma aura de energia que causa dano. Qualquer um que o toque deve fazer um teste de salvamento de Resistência contra a graduação de Dano de sua aura. Você pode ligar e desligar sua aura como uma ação livre. Caso sua Aura cause dano a alguns alvos mas não a outros, aplique os modificadores Seletivo ou Limitado (dependendo se a seletividade está sob seu controle ou não).</p>
    <p className="power_effects__description"><span>Efeito:</span>: Dano, Reação <span>• 4 pontos por graduação.</span></p>
  </>;
  powerList.push(energyAura);
  

  /********************************************************/
  /********************************************************/
  // Campo de Força
  let forceField: Power = PowerBuilder.createProtection('Campo de Força');
  forceField.extras.push(ModFactory.createSustained());
  modifiersTreatment(forceField, ...forceField.extras);
  forceField.descriptionElement = <>
    <p>Você pode cercar seu corpo com um campo de energia protetor, recebendo um aumento em Resistência igual à sua graduação. Como um efeito sustentado, seu Campo de Força é perceptível, a menos que você aplique o modificador Sutil. Campos de Força normalmente também são Impenetráveis, imunes a certos mínimos de Dano.</p>
    <p className="power_effects__description"><span>Efeito</span>: Proteção, Sustentado <span>• 1 ponto por graduação.</span></p>
  </>;
  powerList.push(forceField);
  
  /********************************************************/
  /********************************************************/
  // Controle de Elemento 
  let elementControl: Power = PowerBuilder.createMoveObjects('Controle de Elemento');
  elementControl.extras.push(ModFactory.createIncreasedRange(2));
  modifiersTreatment(elementControl, ...elementControl.extras);
  elementControl.flaws.push(ModFactory.createLimited(1, 'Preencha com o material...'));
  elementControl.descriptionElement = <>
    <p>Você pode controlar e mover uma massa de um elemento como ar, terra ou água. A Força efetiva de seu poder é igual à sua graduação, que também é a graduação de massa do elemento que você pode mover de cada vez. Então, Controle de Terra 11 permite que você mova até 50 toneladas de terra e pedra, por exemplo.</p>
    <p>Controle de Elemento pode ser refinado com vários Efeitos Alternativos, ampliando o que você pode fazer com seu controle. Assim, Controle de Terra pode permitir que você levante nuvens de poeira (Ataque de Camuflagem Visual de Área), construa paredes e outras estruturas de pedra (Criar Contínuo ou Permanente), crie túneis para atravessar o chão (Escavação) ou voe em um pedaço de rocha (Voo com Plataforma), para ficar em apenas alguns exemplos. Efeitos Alternativos que você não aplique a seu poder como modificadores ainda assim estão disponíveis como façanhas de poder usando esforço extra.</p>
    <p className="power_effects__description"><span>Efeito</span>: Mover Objeto com Percepção À Distância, Limitado a um Elemento <span>• 2 pontos por graduação.</span></p>
  </>;
  powerList.push(elementControl);

  /********************************************************/
  /********************************************************/
  // Controle Mental
  let mindControl: Affliction = PowerBuilder.createAffliction('Controle Mental', 3, 1, 'Vontade', 'Vontade', 'Tonto', 'Compelido', 'Controlado');
  mindControl.extras.push(ModFactory.createCumulative());
  mindControl.descriptionElement = <>
    <p>Você pode impor sua vontade sobre os outros, forçando-os a obedecê-lo. Alvos que falhem em um teste de Vontade contra a CD do seu efeito ficam atordoados, então compelidos, enquanto tentam se livrar de sua influência. Finalmente, com três graus ou mais de efeito, o alvo se torna controlado e obedece a todos os seus comandos.</p>
    <p>Graus de falha no teste de salvamento contra Controle Mental são cumulativos. Você também pode aplicar o modificador Progressivo (veja o efeito Aflição) para que seu controle mental aumente cada vez que o alvo falhar em um teste de salvamento contra ele!</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa, À Distância de Percepção, Resistida por Vontade (Tonto, Compelido, Controlado)<span>• 4 pontos por graduação</span></p>
  </>;
  powerList.push(mindControl);

  /********************************************************/
  /********************************************************/
  // Duplicação
  let duplication: Summon = PowerBuilder.createSummon('Duplicação');
  duplication.extras.push(ModFactory.createActiveSummonModifier());
  duplication.descriptionElement = <>
    <p>Você pode criar uma cópia de si mesmo. Sua cópia é um capanga com as mesmas características que você, mas sem este poder e sem pontos heroicos. Você pode gastar seus próprios de pontos de vitória para as ações de sua cópia.</p>
    <p>Você deve ter este poder em uma graduação igual ao seu próprio total de pontos de poder (descontando Duplicação), divididos por 15 e arredondado para cima. Caso o tenha em uma graduação menor, crie sua cópia como uma versão menos poderosa de si mesmo (nível de poder igual à sua graduação de Duplicação, pontos de poder iguais à sua graduação de Duplicação x 15).</p>
    <p>Sua cópia pensa e age como você; no geral, o mestre deve permitir que você a controle. Sua cópia desaparece caso seu poder seja contra-atacado. Você também pode fazer sua cópia desaparecer desligando seu poder.</p>
    <p>Use o extra Capangas Múltiplos para ser capaz de criar múltiplas cópias.</p>
    <p className="power_effects__description"><span>Efeito:</span> Invocar, Ativo <span>• 3 pontos por graduação</span></p>
  </>;
  powerList.push(duplication);

  /********************************************************/
  /********************************************************/
  // Sufocamento
  let suffocation: Affliction = PowerBuilder.createAffliction('Sufocamento', 2, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Inconsciente');
  //    Distância Aumentada, Progressivo 500104
  suffocation.extras.push(ModFactory.createProgression());
  suffocation.descriptionElement = <>
    <p>Você deixa o alvo incapaz de respirar. Alvos que falhem no teste de Fortitude ficam tontos, atordoados e, finalmente, incapacitados, desmaiando devido à falta de oxigênio. Uma falha para resistir o efeito em andamento de Sufocamento faz com que a condição do alvo piore em um grau.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição À Distância (Tonto, Atorodoado, Incapacitado), Resistida por Fortitude, Progressivo. <span>• 4 pontos por graduação</span></p>
  </>;
  powerList.push(suffocation);

  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Bidimensional)
  let bidimensionalForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Bidimensional)', 1);
  bidimensionalForm.descriptionElement = <>
    <p>Você pode achatar seu corpo para se tornar quase infinitamente fino.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Camuflagem (Visual, Limitada a um Lado), Dano (Penetrante - Laterais Cortantes), Intangibilidade 1 e Movimento (Deslizar).</p>
  </>;
  //    Camuflagem
  let biFormConcealment: PowerOptions = PowerBuilder.createConcealment('Camuflagem', OptionsFactory.concealAllVisual());
  biFormConcealment.flaws.push(ModFactory.createLimited(1, 'Limitado a um lado'));
  //      Dano
  let biFormDamage: Damage = PowerBuilder.createDamage();
  biFormDamage.flats.push(ModFactory.createPenetrating());
  //      Intangibilidade
  let biFormIntangibility: Power = PowerBuilder.createInsubstantial();
  //      Movimento
  let biFormMovement: PowerOptions = PowerBuilder.createMovement();
  biFormMovement.powerOptions.push(OptionsFactory.movementSlide());
  // Adicionando os Poderes
  bidimensionalForm.powers.push(biFormConcealment, biFormDamage, biFormIntangibility, biFormMovement);
  powerList.push(bidimensionalForm);

  /********************************************************/  
  /********************************************************/
  // Forma Alternativa (Energia)
  let energyForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Energia)', 1);
  energyForm.descriptionElement = <>
    <p>Você é feito de energia, como fogo ou eletricidade.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Dano (perto ou à distância), Imunidade, Intangibilidade 3, Teleporte (Meio de Energia) e Voo.</p>
  </>;
  //    Arranjo de Controle de Energia
  let energyControl: PowerArray = PowerBuilder.createArray('Controle de Energia');
  //      Golpe de Energia
  let energyStrike: Damage = PowerBuilder.createDamage('Golpe de Energia');
  energyStrike.descriptors.push(...PowerBuilder.createDescriptors('Escolha a energia...'));
  energyStrike.isActive = false;
  //      Raio de Energia
  let energyBlast: Damage = PowerBuilder.createDamage('Raio de Energia', 2);
  energyBlast.descriptors.push(...PowerBuilder.createDescriptors('Escolha a energia...'));
  energyControl.alternateEffects.push(energyStrike, energyBlast);
  //      Imunidade a Energia
  let energyImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Energia', OptionsFactory.immunityCommonDescriptor('Escolha a energia...'));
  //      Intangibilidade de Energia
  let energyInsubstantial: Power =  PowerBuilder.createInsubstantial('Intangibilidade de Energia', 3);
  //    Transporte de Energia
  let energyTransport: PowerArray = PowerBuilder.createArray('Transporte de Energia', PowerBuilder.createTeleport(), PowerBuilder.createFlight());
  energyForm.powers.push(energyControl, energyInsubstantial, energyImmunity, energyTransport);
  powerList.push(energyForm);

  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Enxame)
  let swarmForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Enxame)', 1);
  swarmForm.descriptionElement = <>
    <p>Seu “corpo” é na verdade composto por milhares de pequenas criaturas — insetos, vermes ou até mesmo pequenos robôs.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Imunidade, Intangibilidade 2, Movimento (Deslizar, Escalar Paredes) e Voo.</p>
  </>;
  //    Imunidade, Intangibilidade, Movimento;
  swarmForm.powers.push(
    PowerBuilder.createImmunity(), 
    PowerBuilder.createInsubstantial('Intangibilidade', 2),
    PowerBuilder.createMovement('Movimento', OptionsFactory.movementSlide(), OptionsFactory.movementWalkOnWalls()),
    PowerBuilder.createFlight()
  );
  powerList.push(swarmForm);
  
  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Fantasma)
  let ghostForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Fantasma)', 1);
  ghostForm.descriptionElement = <>
    <p>Você é intangível e invisível, e praticamente não é afetado pelo mundo físico.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Camuflagem (Visual), Imunidade, Intangibilidade 4 e Voo.</p>
  </>;

  // Camuflagem, Imunidade, Intangibilidade, Voo 
  ghostForm.powers.push(
    PowerBuilder.createConcealment('Camuflagem', OptionsFactory.concealOneVisual('Visão Normal')),
    PowerBuilder.createImmunity(),
    PowerBuilder.createInsubstantial('Intangibilidade', 4), 
    PowerBuilder.createFlight()
  );
  powerList.push(ghostForm);

  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Gasosa)
  let gasForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Gasosa)', 1);
  gasForm.descriptionElement = <>
    <p>Você é uma nuvem de gás, como névoa ou brumas.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Aflição (Sufocamento), Camuflagem (Visual, Ataque), Imunidade, Intangibilidade 2 e Voo.</p>
  </>;
    // Arranjo Ofensivo
  let gasFormOffensive: PowerArray = PowerBuilder.createArray('Ofensiva do Gás');  
  //  Ataque de Camuflagem
  let obscuringFog: PowerOptions = PowerBuilder.createConcealment('Nevoa Obscura', OptionsFactory.concealOneVisual('Visão Normal'));
  obscuringFog.extras.push(ModFactory.createAttack('Esquiva'));
  //  Sufocamento
  let gasFormSuffocation = CopyFactory.copyPowerAsNew(suffocation);

  gasFormOffensive.alternateEffects.push(obscuringFog, gasFormSuffocation);

  // Imunidade, Intangibilidade, Ofensiva (Nevoa, Sufocamento), Voo
  gasForm.powers.push(
    gasFormOffensive, 
    PowerBuilder.createImmunity(),
    PowerBuilder.createInsubstantial('Intangibilidade', 2), 
    PowerBuilder.createFlight()
  );

  powerList.push(gasForm);

  /********************************************************/
  /********************************************************/  
  // Forma Alternativa (Heroica)
  let heroicForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Heroica)', 1);
  heroicForm.descriptionElement = <p>Você tem uma forma "heróica" além de sua forma "normal". Personalize ela como desejar.</p>;
  powerList.push(heroicForm);
  
  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Liquida)
  let liquidForm: MultiplePowers = PowerBuilder.createAlternateForm('FOrma Alternativa (Líquida)', 1);

  // Ofensiva Líquida
  let liquidFormOffensive: PowerArray = PowerBuilder.createArray('Ofensiva Líquida', CopyFactory.copyPowerAsNew(suffocation));

  //  Camuflagem
  let liquidConcealment: PowerOptions = PowerBuilder.createConcealment('Camuflagem', OptionsFactory.concealOneVisual('Visão Normal'));
  liquidConcealment.flaws.push(ModFactory.createLimited(1, `Apenas abaixo d'água`));

  // Alongamento, Camuflagem Visual Normal, Imunidade, Intangibilidade 1, Natação, Sufocamento
  liquidForm.powers.push(
    PowerBuilder.createElongation(),
    liquidConcealment, 
    PowerBuilder.createImmunity(),
    PowerBuilder.createInsubstantial(),
    PowerBuilder.createSwimming(),
    liquidFormOffensive
  );

  powerList.push(liquidForm);
  
  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Partículas)
  let particlesForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Partículas)', 1);
  particlesForm.descriptionElement = <>
    <p>Seu corpo é composto de grânulos ou partículas, como areia, pó, sal...</p>
    <p className="power_effects__description"><span>Efeitos:</span> Alongamento, Dano, Imunidade, Intangibilidade 1 e Movimento (Deslizar).</p>
  </>;

  particlesForm.powers.push(
    PowerBuilder.createElongation(),
    PowerBuilder.createDamage(),
    PowerBuilder.createImmunity(),
    PowerBuilder.createInsubstantial(),
    PowerBuilder.createMovement('Movimento', OptionsFactory.movementSlide())
  );

  powerList.push(particlesForm);
  
  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Sólida)
  let solidForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Sólida)', 1);
  solidForm.descriptionElement = <>
    <p>Você é feito de uma substância sólida e dura como pedra ou metal.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Força Aumentada, Vigor Aumentado, Imunidade e Proteção.</p>
  </>;
  
  // Habilidades Aumentadas
  let enhancedAbilities: EnhancedTrait = PowerBuilder.createEnhancedTrait('Habilidades Aumentadas', new TraitEnhancement(1001, 'Força', 1), new TraitEnhancement(1002, 'Vigor', 1));

  // Força e Vigor Aumentado, Imunidade, Proteção
  solidForm.powers.push(
    enhancedAbilities, 
    PowerBuilder.createImmunity(),
    PowerBuilder.createProtection()
  );
  powerList.push(solidForm);

  /********************************************************/
  /********************************************************/
  // Forma Alternativa (Sombra)
  let shadowForm: MultiplePowers = PowerBuilder.createAlternateForm('Forma Alternativa (Sombra)', 1);
  shadowForm.descriptionElement = <>
    <p>Você se transforma em uma sombra viva.</p>
    <p className="power_effects__description"><span>Efeitos:</span> Camuflagem (Visual, Limitada a Escuridão e Sombras), Imunidade, Intangibilidade 4 e Movimento (Deslizar, Escalar Paredes).</p>
  </>;

  let shadowConcealment: PowerOptions = PowerBuilder.createConcealment("Camuflagem", OptionsFactory.concealOneVisual('Visão Normal'));
  shadowConcealment.flaws.push(ModFactory.createLimited(1, 'Apenas em escuridão e sombras'));

  // Camuflagem 2 Visual, Imunidade, Intangibilidade 4, Movimento Deslizar e Escalar Paredes.
  shadowForm.powers.push(
    shadowConcealment, 
    PowerBuilder.createImmunity(), 
    PowerBuilder.createInsubstantial('Intangibilidade', 4),
    PowerBuilder.createMovement('Movimento', OptionsFactory.movementSlide(), OptionsFactory.movementWalkOnWalls())
  );
  powerList.push(shadowForm);
  
  /********************************************************/
  /********************************************************/
  // Golpe
  let strike: Damage = PowerBuilder.createDamage('Golpe', 1, 1, true);
  strike.descriptionElement = <>
    <p>Você causa dano adicional em combate corpo-a-corpo. Seu Golpe substitui seu Dano de Força ou se soma a ele, caso seja baseado em Força. Podem ser garras, campos de energia ou qualquer outra coisa, dependendo de seus descritores. Armas de combate corpo-a-corpo são equipamento, ou este poder com a falha Removível.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força. <span>• 1 ponto por graduação</span></p>
  </>;
  powerList.push(strike);

  /********************************************************/
  /********************************************************/
  // Imitar 
  let mimic: Variable = PowerBuilder.createVariable('Imitar', 1, 'Imitar características de alvo no alcance de percepção');
  mimic.extras.push(ModFactory.createVariableAction());
  modifiersTreatment(mimic, ...mimic.extras);
  powerList.push(mimic);

  /********************************************************/
  /********************************************************/
  // Invisibilidade
  //    Normal
  let normalInvisibility: PowerOptions = PowerBuilder.createConcealment('Invisibilidade (Normal)', OptionsFactory.concealOneVisual('Visão Normal'));
  normalInvisibility.descriptionElement = <>
    <p>Você pode desaparecer da vista, ganhando camuflagem visual, embora outros sentidos ainda possam detectá-lo. Este poder custa 4 pontos por ser invisível apenas à visão normal.</p>
  </>;
  powerList.push(normalInvisibility);

  //    Total
  let totalInvisibility: PowerOptions = PowerBuilder.createConcealment('Invisibilidade (Total)', OptionsFactory.concealAllVisual());
  totalInvisibility.descriptionElement = <>
    <p>Você pode desaparecer da vista, ganhando camuflagem visual, embora outros sentidos ainda possam detectá-lo. Este poder custa 8 pontos, sendo impossível de ser detectado por qualquer sentido visual (incluindo infravermelho e ultravioleta).</p>
  </>;
  powerList.push(totalInvisibility);

  /********************************************************/
  /********************************************************/
  // Metamorfo
  let metamorph: Variable = PowerBuilder.createVariable("Metamorfo", 1, "Formas Físicas");
  metamorph.extras.push(ModFactory.createVariableAction());
  modifiersTreatment(metamorph, ...metamorph.extras);
  metamorph.descriptionElement =  <>
    <p>Você pode se transformar em formas diferentes, ganhando as características físicas (habilidades, perícias, vantagens e poderes) da forma assumida. Você ganha (graduação de Metamorfo x 5) pontos de poder em características. Você também pode redistribuir pontos gastos em suas próprias características físicas, diminuindo algumas para aumentar outras. Você está limitado às características inerentes das formas que assume e não ganha novas características mentais.</p>
    <p>Metamorfo é muitas vezes Limitado pelos tipos específicos das formas que o personagem pode assumir, como Limitado a Animais ou Limitado a Máquinas.</p>
    <p className="power_effects__description"><span>Efeito:</span> Variável (Formas físicas), Ação de Movimento. <span>• 8 pontos por graduação</span></p>;
  </>
  powerList.push(metamorph);

  /********************************************************/
  /********************************************************/
  // Pasmar
  let dazzle: Affliction = PowerBuilder.createAffliction('Pasmar', 2, 1, 'Esquiva', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
  dazzle.extras.push(ModFactory.createCumulative());
  dazzle.flaws.push(ModFactory.createLimited(1, 'Apenas um sentido'));
  dazzle.descriptionElement = <>
    <p>Você pode sobrecarregar um dos sentidos do alvo, escolhido quando você adquire este poder. O alvo faz um salvamento de Fortitude ou de Vontade (escolha quando comprar o poder). Um grau de falha deixa o sentido prejudicado (penalidade de –2), dois graus o deixam desabilitado (penalidade de –5) e três graus o deixam desatento: o alvo falha automaticamente em testes de Percepção envolvendo o sentido, e tudo tem camuflagem contra esse sentido.</p>
    <p>O alvo faz um novo salvamento no final de cada turno para se recuperar. Sucesso remove a condição imposta por Pasmar. Falha significa que o efeito persiste.</p>
    <p>Múltiplos efeitos Pasmar contra o mesmo sentido são cumulativos. Por exemplo, caso o alvo já esteja visualmente desabilitado, outro efeito Pasmar Visual com um grau de sucesso deixa o alvo cego.</p>
    <p>Seu efeito Pasmar pode funcionar em mais de um sentido de uma vez só; aplique o modificador Condição Extra para cada sentido afetado adicional.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa, À Distância, Limitada a um Sentido. <span>• 2 pontos por graduação</span></p>;
  </>;
  powerList.push(dazzle);

  // Raio
  let blast: Damage = PowerBuilder.createDamage('Rajada', 2);
  blast.descriptionElement = <>
    <p>Você pode realizar um ataque à distância que causa dano. Pode ser uma rajada de energia, um projétil (flecha, bala, lâmina arremessável, etc.) ou efeito semelhante. Você faz um teste de ataque à distância contra a defesa.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano à Distância. <span>• 2 pontos por graduação</span></p>
  </>;
  powerList.push(blast);

  // Sono
  let sleep: Affliction = PowerBuilder.createAffliction('Sono', 2, 1, 'Fortitude', 'Fortitude', 'Fadigado', 'Exausto', 'Adormecido');
  sleep.descriptionElement = <>
    <p>Você faz com que o alvo sinta um enorme cansaço. Os alvos que falhem em seu teste de Fortitude ficam fatigados, então exaustos e, finalmente, caem adormecidos. Sono normalmente não é cumulativo, mas você pode aplicar os modificadores Cumulativo ou Progressivo, tornando a fatiga muito mais difícil de ser resistida por suas vítimas.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição À Distância, Resistida por Fortitude. <span>• 2 pontos por graduação</span></p>
  </>;
  sleep.extras.push(ModFactory.createCumulative());
  powerList.push(sleep);

  // Supervelocidade
  let superSpeed: MultiplePowers = PowerBuilder.createMultiplePowers('Super-Velocidade');
  superSpeed.descriptionElement = <>
    <p>Você é rápido! Cada graduação de Supervelocidade lhe concede os efeitos de Iniciativa Aprimorada como uma Característica Aumentada, Rapidez e Velocidade, com uma graduação de velocidade terrestre igual à sua graduação de poder. Com Supervelocidade 10, por exemplo, você tem +40 em testes de iniciativa, pode realizar testes de rotina que normalmente exigem duas horas em apenas 6 segundos e tem uma velocidade terrestre de 4.000 km/h!</p>
    <p>Heróis com Supervelocidade muitas vezes têm poderes adicionais baseados em sua velocidade — coisas como Controle do Ar (conjurando ventos poderosos, veja Controle de Elemento) ou modificadores para seu Dano de Força como Área ou Multiataque, para representar a habilidade de realizar séries de ataques em um único turno. Defesas ativas altas (possivelmente Aumentadas) também são comuns para personagens com Supervelocidade.</p>
    <p className="power_effects__description"><span>Efeito:</span> Iniciativa Aprimorada, Rapidez, Velocidade <span>• 3 pontos por 1 graduação em cada efeito</span></p>
  </>;

  // Iniciativa Aumentada
  let enhancedInitiative: EnhancedTrait = PowerBuilder.createEnhancedTrait('Iniciativa Aprimorada');
  enhancedInitiative.enhancedAdvantages.push(AdvFactory.createImprovedInitiative());

  // Iniciativa Aumentada, Rapidez e Velocidade
  superSpeed.powers.push(
    enhancedInitiative, 
    PowerBuilder.createQuickness(),
    PowerBuilder.createSpeed()
  );

  powerList.push(superSpeed);

  /********************************************************/
  /********************************************************/
  // Imunidade a Fortitude
  // Uso direto.
  let fortitudeImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude());
  fortitudeImmunity.descriptionElement = <>
    <p>Você é imune a efeitos de Fortitude. • <b>30 pontos</b></p>
  </>;
  powerList.push(fortitudeImmunity);

  /********************************************************/
  /********************************************************/
  // Defesas Aumentadas
  // Uso direto.
  let enhancedDefenses: EnhancedTrait = PowerBuilder.createEnhancedTrait('Defesas Aumentadas', new TraitEnhancement(2001, 'Esquiva', 1), new TraitEnhancement(2002, 'Aparar', 1));
  enhancedDefenses.descriptionElement = <>
    <p>Aumente as Defesas ativas do personagem. • <b>2 pontos/grad.</b></p>
  </>;
  powerList.push(enhancedDefenses);

  /********************************************************/
  /********************************************************/
  // Imunidade a Venenos.
  let poisonImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Venenos', OptionsFactory.immunityPoison());
  poisonImmunity.descriptionElement = <>
    <p>Seu personagem é Imune a Venenos. • <b>1 ponto.</b></p>
  </>;
  powerList.push(poisonImmunity);

  // Imunidade a Doenças.
  let diseasesImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Doenças', OptionsFactory.immunityPoison());
  diseasesImmunity.descriptionElement = <>
    <p>Seu personagem é Imune a Doenças. • <b>1 ponto.</b></p>
  </>;
  powerList.push(diseasesImmunity);
  
  // Imunidade a Envelhecimento.
  let agingImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Envelhecimento', OptionsFactory.immunityPoison());
  agingImmunity.descriptionElement = <>
    <p>Seu personagem é Imune a Envelhecimento. • <b>1 ponto.</b></p>
  </>;
  powerList.push(agingImmunity);

  // Suporte Vital
  let lifeSupport: PowerOptions = PowerBuilder.createImmunity('Suporte Vital', OptionsFactory.immunityLifeSupport());
  lifeSupport.descriptionElement = <>
    <p>Seu personagem é imune a doenças, veneno, condições ambientais, sufocamento, fome e sede. • <b>10 pontos.</b></p>
  </>;
  powerList.push(lifeSupport);
  
  // Visão no Escuro
  let nightVision: PowerOptions = PowerBuilder.createSenses('Visão no Escuro', OptionsFactory.sensesDarkvision());
  nightVision.descriptionElement = <>
    <p>Seu personagem enxerga na escuridão total como se fosse dia normal; a escuridão não concede camuflagem contra a sua visão. Em essência, isso é o mesmo que Contra-Ataca Camuflagem (Escuridão). • <b>2 pontos.</b></p>
  </>;
  powerList.push(nightVision);

  // Golpe Atordoante: Aflição 
  let stunningStrikeDamage = PowerBuilder.createDamage('Golpe', 1, 1, true);
  let stunningStrikeStun = PowerBuilder.createAffliction('Atordoamento', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Indefeso');
  stunningStrikeStun.extras.push(ModFactory.createCumulative());
  let stunningStrikes: MultiplePowers = PowerBuilder.createLinkedEffects('Golpe Atordoante', stunningStrikeDamage, stunningStrikeStun);
  stunningStrikes.descriptionElement = <>
    <p>Seus ataques são tão poderosos que atordoa seus inimigos.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força ligado à Aflição (Resistido e Superado por Fortitude; Tonto, Atordoado, Indefeso) • <span>3 pontos por graduação</span>.</p>
  </>;
  powerList.push(stunningStrikes);
  
  return powerList;
}

export const _coreBookPowers: Power[] = coreBookPowers();
export const _AllListedPowers: Power[] = _coreBookPowers.concat(
  _airPowersProfile,
  _firePowersProfile, 
  _gravitionalPowers, 
  _metaPowersProfile, 
  _mindPowersProfile, 
  _strengthPowers, 
  _speedPowerProfile,
  _cosmicPowerProfile,
  _armorPowerProfile,
  _animalPowerProfile,
  _talentPowerProfile,
  _timePowerProfile,
  _martialPowerProfile,
  _technologyPowerProfile,
  _morphingPowerProfile,
  _elementPowerProfile
);