import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, Damage, EnhancedTrait, Power, PowerOptions, StrengthEffect } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _strengthPowers: Power[] = strengthPowersProfile();

export function strengthPowersProfile(): Power[] {
  let powerList: Power[] = [];

  // ***********************************
  // Abraço de Urso
  // ***********************************
  let sleeperHold: Affliction = PowerBuilder.createAffliction('Abraço de Urso', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
  sleeperHold.extras.push(ModFactory.createProgression());
  sleeperHold.flaws.push(ModFactory.createGrabBased());
  sleeperHold.descriptionElement = <>
    <p>Você pode aplicar sua força aos pontos de pressão, deixando rapidamente um oponente agarrado inconsciente. Esta é uma forma mais eficaz da vantagem Estrangular, uma vez que ela tem seu próprio grau de resistência em vez de começar no CD 10 e aumentar como asfixia normal. Se o alvo escapar de sua garra, o efeito termina.</p>
    <p className="power_effects__description"><span>Efeito</span>: Aflição (Resistido e Superado por Fortitude; Tonto, Atordoado, Incapacitado), Progressivo, Baseado em Agarrar • <span>2 pontos por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(sleeperHold);


  // ***********************************
  // Armas de Mão
  // ***********************************
  let cuttingLoose: StrengthEffect = PowerBuilder.createStrengthEffects('Armas de Mão');
  cuttingLoose.flats.push(ModFactory.createPenetrating());
  cuttingLoose.descriptionElement = <>
    <p>Suas mãos são praticamente armas mortais, mas não há quase nada que sua força não possa rasgar ou esmagar.</p>
    <p className="power_effects__description"><span>Efeito</span>: Penetrante aplicado a Força • <span>1 ponto por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>
  powerList.push(cuttingLoose);
  
  /***********************************/
  // Bala Improvisada: Dano À Distância (Balística), Peculiaridade (requer objetos para jogar, -1 ponto) 
  /***********************************/
  let bulletToss: Damage = PowerBuilder.createDamage('Bala Improvisada', 2);
  bulletToss.flats.push(ModFactory.createQuirk(1, 'Requer objetos para jogar'));
  bulletToss.descriptors.push(PowerBuilder.createDescriptor('Balístico'));
  bulletToss.descriptionElement = <>
    <p>Você pode atirar objetos pequenos e duros como seixos ou moedas com velocidade suficiente para que eles atinjam como balas. O poder listado é para atirar um ou dois projéteis em um único alvo, se você puder usar um punhado deles, e espalhá-los por vários alvos, adicione o modificador Multi-ataque, aumentando o custo em +1 por graduação.</p>
    <p className="power_effects__description"><span>Efeito</span>: Dano à Distância (Balística), Peculiaridade (requer objetos para jogar, -1 ponto) • <span>1 ponto por 1 graduação, +2 pontos por graduações seguintes</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(bulletToss);

  /***********************************/
  // Rasgar o Piso: Aflição Área linha (Resistido por Esquiva e Superado por Fortitude; Tonto e Vulnerável, Caído e Atordoado), Condição Extra, Grau Limitado, Limitado a alvos em uma superfície apropriada
  /***********************************/
  let crackingTheWhip: Affliction = PowerBuilder.createAffliction('Rasgando o Piso', 1, 1, 'Esquiva', 'Fortitude', 'Tonto e Vulnerável', 'Atordoado e Caído');
  crackingTheWhip.extras.push(ModFactory.createArea(1, 'Linha'), ModFactory.createExtraCondition());
  crackingTheWhip.flaws.push(ModFactory.createLimited(1, 'Limitado a alvos em uma superfície apropriada'), ModFactory.createLimitedDegree());
  crackingTheWhip.descriptionElement = <>
    <p>Você pode rasgar o piso, o pavimento, ou até mesmo o chão e quebrá-lo como se fosse um tapete, criando uma onda que se abate sobre qualquer pessoa em seu caminho. A versão padrão é uma área de linha padrão: 1,5 metros de largura e 3 metros de comprimento.</p>
    <p className="power_effects__description"><span>Efeito</span>: Aflição Área linha (Resistido por Esquiva e Superado por Fortitude; Tonto e Vulnerável, Caído e Atordoado), Condição Extra, Grau Limitado, Limitado a alvos em uma superfície apropriada • <span>1 ponto por graduação, +1 ponto por 1 adicional em graduação de distância de área</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(crackingTheWhip);

  /***********************************/
  // Rasgar o Piso: Aflição Área Explosão (Resistido por Esquiva e Superado por Fortitude; Tonto e Vulnerável, Atordoado e Caído), Condição Extra, Grau Limitado, Limitado você e os alvos devem estar em contato com o solo
  /***********************************/
  let shockwave: Affliction = PowerBuilder.createAffliction('Onda de Choque', 1, 1, 'Esquiva', 'Fortitude', 'Tonto e Vulnerável', 'Atordoado e Caído');
  shockwave.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createExtraCondition());
  shockwave.flaws.push(ModFactory.createLimited(1, 'Limitado você e os alvos devem estar em contato com o solo'), ModFactory.createLimitedDegree());
  shockwave.descriptionElement = <>
    <p>Com um pisar ou bater no chão, você cria poderosas ondas de choque que se ondulam, derrubando todos num raio de 10 metros de seus pés.</p>
    <p className="power_effects__description"><span>Efeito</span>: Aflição Área Explosão (Resistido por Esquiva e Superado por Fortitude; Tonto e Vulnerável, Atordoado e Caído), Condição Extra, Grau Limitado, Limitado você e os alvos devem estar em contato com o solo • <span>1 ponto por graduação, +1 ponto por +1 adicional na graduação de distância de área</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(shockwave);

  /***********************************/
  // Palma Trovão: Aflição Área Explosão (Resistido por Fortitude e Superado por Fortitude; Tonto e Vulnerável, Indefeso e Atordoado), Condição Extra, Grau Limitado
  /***********************************/
  let thunderclap: Affliction = PowerBuilder.createAffliction('Palma Trovão', 1, 1, 'Fortitude', 'Fortitude', 'Tonto e Vulnerável', 'Atordoado e Indefeso');
  thunderclap.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createExtraCondition());
  thunderclap.flaws.push(ModFactory.createLimitedDegree());
  thunderclap.descriptionElement = <>
    <p>Basta bater palmas juntas para criar uma onda de choque forte capaz de atordoar a todos num raio de 10 metros ao seu redor.</p>
    <p>Se a Palma Trovão for suficientemente alto para alvos potencialmente ensurdecerem na área, aplique uma Condição Extra adicional Audição Prejudicada e Audição Desabilitada.</p>
    <p className="power_effects__description"><span>Efeito</span>: Aflição Área Explosão (Resistido por Fortitude e Superado por Fortitude; Tonto e Vulnerável, Indefeso e Atordoado), Condição Extra, Grau Limitado • <span>2 pontos por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(thunderclap);


  /***********************************/
  // Recuo Massivo: Mover Objetos, Distância Perto, Limitado a Alvo Jogado para Longe, Ligado a Dano de Força
  /***********************************/
  let massiveKnockback: Power = PowerBuilder.createMoveObjects('Recuo Massivo');
  massiveKnockback.extras.push(ModFactory.createLinked('Dano Desarmado'));
  massiveKnockback.flaws.push(ModFactory.createReducedRange(), ModFactory.createLimited(1, 'Limitado ao alvo ser jogado para longe'));
  modifiersTreatment(massiveKnockback, ...massiveKnockback.flaws);
  massiveKnockback.descriptionElement = <>
    <p>Você não só bate forte, mas também dá um impulso considerável com seus socos, o suficiente para enviar alvos voando. Se você acertar com sucesso, e o alvo falhar um teste de força em relação à sua graduação de efeito, eles são lançados para trás a uma distância igual à sua graduação de efeito menos a sua graduação de massa.</p>
    <p className="power_effects__description"><span>Efeito</span>: Mover Objetos, Distância Perto, Limitado a Alvo Jogado para Longe, Ligado a Dano de Força • <span>1 ponto por 2 graduações</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;  
  powerList.push(massiveKnockback);

  /***********************************/
  // Toque Poderoso: Sutil 1 aplicado ao valor de Força.
  /***********************************/
  let fingerFlick: StrengthEffect = PowerBuilder.createStrengthEffects('Toque Poderoso');
  fingerFlick.flats.push(ModFactory.createSubtle(1, 'Discreto'));
  fingerFlick.descriptionElement = <>
    <p>Tão grande é a sua força que o toque do seu dedo é suficiente para causar danos. Mesmo um inimigo empenhado em lutar contra você é pressionado a perceber este gesto casual como uma ameaça. A casualidade dele pode fazer um ataque surpresa eficaz, assim como um bônus potencial de circunstância para testes de Intimidação contra aqueles que o veem em ação!</p>
    <p className="power_effects__description"><span>Efeito</span>: Sutil 1 aplicado ao valor de Força • <span>1 ponto</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(fingerFlick);

  /***********************************/
  // Cabo de Guerra: Reação (quando agarrado) Aplicado a Força
  /***********************************/
  let tugOfWar: StrengthEffect = PowerBuilder.createStrengthEffects('Cabo de Guerra');
  tugOfWar.extras.push(ModFactory.createReaction('Quando agarrado'));
  tugOfWar.descriptionElement = <>
    <p>Você é forte o suficiente para simplesmente flexionar um oponente agarrando-o em um soco, cabeçada ou outro golpe, tornando a luta livre uma proposta muito mais difícil. Isto inclui puxões de agarrar a distância usando um efeito com um descritor que lhe permite exercer força sobre eles, tal como uma corda ou conexão similar.</p>
    <p className="power_effects__description"><span>Efeito</span>: Reação (quando agarrado) aplicada a Dano de Força • <span>3 por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(tugOfWar);
  
  /***********************************/
  // Cabo de Guerra: Imunidade 10 (Ser Movido), Sustentado
  /***********************************/
  let bracing: PowerOptions = PowerBuilder.createImmunity('Imóvel', OptionsFactory.immunityCommonDescriptor('Ser movido'));
  bracing.extras.push(ModFactory.createSustained());
  modifiersTreatment(bracing, ...bracing.extras);
  bracing.descriptionElement = <>
    <p>Quando você planta seus pés e se concentra, você é forte o suficiente para que nada possa movê-lo contra sua vontade.</p>
    <p className="power_effects__description"><span>Efeito</span>: Imunidade 10 (Ser Movido), Sustentado • <span>10 pontos</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;    
  powerList.push(bracing);

  /***********************************/
  // Parede de Pedra: Dano Reação (Quando Golpeado), Limitado: Limitado a graduações de Dano ou o efeito que é alvo, o que for menor
  /***********************************/
  let stoneWall: Damage = PowerBuilder.createDamage('Parede de Pedra');
  stoneWall.extras.push(ModFactory.createReaction('Quando golpeado corpo-a-corpo'));
  stoneWall.flats.push(ModFactory.createQuirk(1, 'Limitado a graduações de Dano ou o efeito que é alvo, o que for menor'));
  stoneWall.descriptionElement = <>
    <p>Os inimigos que o golpeiam com as mãos nuas são uma surpresa, já que socá-lo é literalmente como “bater numa parede de pedra” — é mais provável que os atacantes machuquem a si mesmos do que a você!</p>
    <p className="power_effects__description"><span>Efeito</span>: Dano Reação (Quando Golpeado), Peculiaridade: Limitado a graduações de Dano ou o efeito que é alvo, o que for menor • <span>3 ponto por 1 graduação, +4 pontos por graduações seguintes</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;  
  powerList.push(stoneWall);
  
  /***********************************/
  // Super-Durabilidade: Imunidade 10 (Suporte Vital), Peculiaridade (limitado a aproximadamente 30 minutos de tempo, –1 ponto)
  /***********************************/
  let superEndurance: PowerOptions = PowerBuilder.createImmunity('Super-Durabilidade', OptionsFactory.immunityLifeSupport());
  superEndurance.flats.push(ModFactory.createQuirk(1, 'Limitado a 30 minutos por vez'));
  superEndurance.descriptionElement = <>
    <p>Você pode não ser completamente imune a condições ambientais severas, mas pode ignorá-las por muito mais tempo do que as pessoas comuns, até mesmo perigos duradouros como o vácuo do espaço ou as profundezas do oceano por um tempo.</p>
    <p className="power_effects__description"><span>Efeito</span>: Imunidade (Suporte Vital) • <span>10 pontos</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;  
  powerList.push(superEndurance);

  /***********************************/
  // Super-Resistência: Proteção
  /***********************************/
  let superToughness: Power = PowerBuilder.createProtection('Super-Resistência');
  superToughness.descriptionElement = <>
    <p>Você é incrivelmente resistente. Seja músculo e osso como pedra, blindagem, couro ou alguma força misteriosa que permeia todo o seu ser, você encolhe os ombros para não causar danos que possam prejudicar seriamente a maioria das pessoas. Super-Resistência é muitas vezes Impenetrável, permitindo que você ignore completamente ataques menores. Se seus efeitos forem óbvios (ter uma pele rochosa ou blindada em escala, por exemplo), aplique o modificador Perceptível. Caso contrário, você se parece com qualquer outra pessoa — até que alguém o atinja.</p>
    <p className="power_effects__description"><span>Efeito</span>: Proteção • <span>1 ponto por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(superToughness);

  /***********************************/
  // Apoio Improvisado: Movimento 1 (Escalar Paredes), Limitado a superfícies com material menos Resistente que modificador de Força
  /***********************************/
  let makeshiftHandholds: PowerOptions = PowerBuilder.createMovement('Apoio Improvisado', OptionsFactory.movementWalkOnWalls());
  makeshiftHandholds.flaws.push(ModFactory.createLimited(1, 'Limitado a superfícies com material com Resistência menor que seu modificador de Força'));
  makeshiftHandholds.descriptionElement = <>
    <p>Você pode cavar suas mãos e pés em superfícies duras a fim de escalá-los mais facilmente. Ao escalar qualquer superfície com um material menos Resistente (veja o efeito <b>Dano</b>) que seu modificador de Força, você não precisa fazer testes de Perícia de Atletismo para escalar. Uma graduação permite que você suba em sua velocidade de solo menos 1 graduação; duas graduações permitem que você suba em sua velocidade máxima de solo, além de que você não é vulnerável enquanto estiver escalando.</p>
    <p className="power_effects__description"><span>Efeito</span>: Movimento 1 (Escalar Paredes), Limitado a superfícies com material menos Resistente que modificador de Força • <span>1 ponto por graduação, até 2 graduações</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(makeshiftHandholds);

  /***********************************/
  // Imparável: Escavação Penetrante
  /***********************************/
  let unstoppable: Power = PowerBuilder.createBurrowing('Imparável');
  unstoppable.flats.push(ModFactory.createPenetrating());
  unstoppable.descriptionElement = <>
    <p>Uma vez em movimento, nada se interpõe no seu caminho por muito tempo. Você simplesmente esmaga qualquer coisa na sua frente e continua se movendo a um ritmo constante, deixando um rastro de destruição em seu rastro.</p>
    <p className="power_effects__description"><span>Efeito</span>: Escavação Penetrante • <span>2 pontos por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>
  powerList.push(unstoppable);

  /***********************************/
  // Super-Salto: Salto
  /***********************************/
  let superLeaping: Power = PowerBuilder.createLeaping('Super Salto');
  superLeaping.descriptionElement = <>
    <p>Músculos das pernas super fortes podem mandar você se atirando pelo ar com saltos poderosos, talvez até mesmo carregando você por quilômetros!</p>
    <p className="power_effects__description"><span>Efeito</span>: Salto • <span>1 ponto por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(superLeaping);
  
  /***********************************/
  // Absorção de Reforço: Força Aumentada, Dissipação, Limitado ao menor entre o grau do Efeito ou grau de Absorção de Reforço
  /***********************************/
  let absorptionBoost: EnhancedTrait = PowerBuilder.createEnhancedTrait('Absorção de Reforço', new TraitEnhancement(1001, 'Força', 1));
  absorptionBoost.flaws.push(ModFactory.createFades(), ModFactory.createLimited(1, 'Valor eficaz igual ou menor entre o grau do Efeito ou grau de Absorção de Reforço'));
  absorptionBoost.descriptionElement = <>
    <p>Você aumenta sua força absorvendo energia externa e convertendo-a em pura força muscular. A energia pode ser eletricidade, calor, cinética ou qualquer outra fonte adequada. Note que a energia não concede nenhuma resistência à fonte de energia; aplique o efeito Imunidade apropriado para isso. Veja os perfis baseados em energia como Poderes Elétricos e Poderes Cinéticos para exemplos.</p>
    <p className="power_effects__description"><span>Efeito</span>: Força Aumentada, Dissipação, Peculiaridade (Limitado ao menor entre o grau do Efeito ou grau de Absorção de Reforço) • <span>1 ponto por 2 graduações, +1 ponto por graduações seguintes</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;  
  powerList.push(absorptionBoost);
  
  /***********************************/
  // Reforço de Força: Força Aumentada, Dissipação
  /***********************************/
  let strengthBoost: EnhancedTrait = PowerBuilder.createEnhancedTrait('Reforço de Força', new TraitEnhancement(1001, 'Força', 1));
  strengthBoost.flaws.push(ModFactory.createFades());
  strengthBoost.descriptionElement = <>
    <p>Você pode aumentar temporariamente seu grau de Força, passando da força normal para a sobre-humana ou de sobre-humana para verdadeiramente divina.</p>
    <p>O Reforço de Força padrão simplesmente requer um momento de concentração para ser ativado, e depois se dissipa a uma taxa de 1 graduação por rodada. Sua Força Aumentada deve permanecer dentro dos limites do nível de poder da série, portanto, alguns personagens têm Força normal abaixo do limite ou aplicam o modificador impreciso para compensar.</p>
    <p className="power_effects__description"><span>Efeito</span>: Força Aumentada, Dissipação • <span>1 ponto por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(strengthBoost);
  
  /***********************************/
  // Reforço de Força: Força Aumentada, Dissipação
  /***********************************/
  let ragingStrength: EnhancedTrait = PowerBuilder.createEnhancedTrait('Reforço de Força: Fúria', new TraitEnhancement(1001, 'Força', 1));
  ragingStrength.flaws.push(ModFactory.createLimited(1, 'Limitado a quando Furioso'));

  ragingStrength.descriptionElement = <>
    <p>Quanto mais bravo você fica, mais forte você fica. Sua maior Força é limitada a quando você está com raiva (veja a complicação Temperamento, a seguir); em seu temperamento normal, você não pode acessar sua Força Aumentada.</p>
    <p>O Reforço de Força padrão simplesmente requer um momento de concentração para ser ativado, e depois se dissipa a uma taxa de 1 graduação por rodada. Sua Força Aumentada deve permanecer dentro dos limites do nível de poder da série, portanto, alguns personagens têm Força normal abaixo do limite ou aplicam o modificador impreciso para compensar.</p>
    <p className="power_effects__description"><span>Efeito</span>: Força Aumentada, Limitado a quando Furioso • <span>1 ponto por graduação</span>.</p>
    <p><b>Material</b>: Perfis de Poder - Poderes Fortes.</p>
  </>;
  powerList.push(ragingStrength);
  
  return powerList;
}