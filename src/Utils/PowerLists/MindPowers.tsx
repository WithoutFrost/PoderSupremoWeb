import * as Powerbuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";

export const _mindPowersProfile: Power[] = mindPowersProfile();

export function mindPowersProfile(): Power[] {
    let powerList: Power[] = [];

    // Alucinação: Ilusão (Todos os Sentidos), Seletivo, Limitado a mente, Resistido por Vontade • 4 pontos por graduação 
    let hallucination: Power = Powerbuilder.createIllusion('Alucinação', 1, 5);
    hallucination.extras.push(ModFactory.createIllusionSelective());
    hallucination.flaws.push(ModFactory.createIllusionOneTarget(), ModFactory.createIllusionResistible('Vontade'));
    hallucination.descriptionElement = <>
        <p>Você toma o controle das percepções do seu alvo, criando alucinações incrivelmente realistas. Como as ilusões existem apenas na mente do seu alvo, você pode escolher quem pode e não pode percebê-las. Este poder afeta todos os sentidos de um sujeito por padrão, mas pode ser limitado a apenas alguns sentidos, abaixando o custo por graduação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ilusão (Todos os Sentidos), Seletivo, Limitado a mente, Resistido por Vontade • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(hallucination);

    // Arma Psíquica: Dano, Resistência Alternativa (Vontade) • 2 pontos por graduação
    let psychiWeapon: Damage = Powerbuilder.createDamage('Arma Psíquica');
    psychiWeapon.extras.push(ModFactory.createAlternateResistance(1, 'Vontade'));
    psychiWeapon.descriptionElement = <>
        <p>Você forma uma arma de combate próximo a partir de energia psíquica visível. Ela ataca a mente ou o espírito do alvo em vez do corpo, ignorando a proteção física, mas também não tem nenhum efeito sobre os objetos físicos. Use o seu modificador de combate para atacar com a sua Arma Psíquica contra uma dificuldade baseada na defesa de Aparar do seu alvo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano, Resistência Alternativa (Vontade) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(psychiWeapon);

    // Controlar Emoção: Aflição (prejudicado, desabilitado, Incapacitado) Cumulativa Distância aumentada: Percepção, resistido por Vontade, Sutil, descritor variável (emoções) • 4 pontos por graduação + 2 pontos
    let emotionControl: Affliction = Powerbuilder.createAffliction('Controlar Emoções', 3, 1, 'Vontade', 'Vontade', 'Prejudicado', 'Desabilitado', 'Incapacitado');
    emotionControl.extras.push(ModFactory.createCumulative());
    emotionControl.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'), ModFactory.createVariableDescriptor(1, 'Emoções'));
    emotionControl.descriptionElement = <>
        <p>Você pode manipular as emoções dos outros, distraí-las ou incapacitá-las com raiva, tristeza ou mesmo paz ou alegria. As emoções específicas são em grande parte descritas, mas o Mestre pode permitir efeitos ligeiramente diferentes, principalmente na aplicação dos modificadores com prejudicado e desabilitado e no terceiro grau onde, em vez de ser incapacitado, o alvo pode se comportar como controlado, agindo fortemente sobre essa emoção (como raiva ou amor).</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Prejudicado, Desabilitado, Incapacitado) Cumulativa em Distância Percepção, Resistido e Superado por Vontade, Sutil, Descritor Variável (Emoções) • <span>2 pontos + 4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(emotionControl);

    // Controle Mental: Aflição (Tonto, Compelido, Controlado) Cumulativo Distância Aumentada: Percepção, Resistido por Vontade, Sutil • 4 pontos por graduação + 1 ponto
    let mindControl: Affliction = Powerbuilder.createAffliction('Controle Mental', 3, 1, 'Vontade', 'Vontade', 'Tonto', 'Compelido', 'Controlado');
    mindControl.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'));
    mindControl.descriptionElement = <>
        <p>Você pode impor a sua vontade a outras mentes, forçandoas a pensar e agir como você desejar. A condição inicial tonto se adequará a formas de controle da mente “força bruta”; abordagens mais sutis podem substituir a condição transe e também são frequentemente Traiçoeiro (Módulo Básico, página 138) deixando a vítima sem nem uma consciência de que sua mente está gradualmente falhando saindo fora de controle.</p>
        <p>Para “implante de comandos” ou “sugestões pós-hipnóticas” aplique o modificador Engatilhado (possivelmente com um Efeito Alternativo ou Façanha de Poder).</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Tonto, Compelido, Controlado) Cumulativo em Distância Percepção, Resistido por Vontade, Sutil • <span>1 ponto + 4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mindControl);

    // Possessão: Aflição (Tonto, Compelido, Controlado) Distância Aumentada: Percepção Cumulativo, Resistido por Vontade, Extra: Funde-se ao Alvo, Sutil • 5 pontos por graduação + 1 ponto
    let possession: Affliction = Powerbuilder.createAffliction('Possessão', 3, 1, 'Vontade', 'Vontade', 'Tonto', 'Compelido', 'Controlado');
    possession.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'));
    possession.extras.push(ModFactory.createCustomExtraPerRank(1, 'Funde-se com o alvo'));
    possession.descriptionElement = <>
        <p>Similar ao Controle Mental, exceto que seu corpo físico desaparece, fundindo-se com o sujeito, enquanto sua mente controla o corpo deles. O dano físico ao sujeito não tem efeito sobre você — embora você não possa mais controlar um sujeito incapacitado. Ataques mentais afetam mais a sua mente do que a do sujeito. A possessão limitada ao tocar o sujeito tem um modificador de –2, enquanto que exige contato visual é um modificador de –1.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Tonto, Compelido, Controlado) Cumulativa em Distância Percepção, Resistido por Vontade, Extra Personalizado: Funde-se ao Alvo, Sutil • <span>1 ponto + 5 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(possession);

    // Rajada Mental: Dano Distância Aumentada: Percepção, Resistência alternativa (Vontade), Sutil • 4 pontos por graduação + 1 ponto

    let mentalBlast: Damage = Powerbuilder.createDamage('Rajada Mental', 3);
    mentalBlast.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'));
    mentalBlast.extras.push(ModFactory.createAlternateResistance(1, 'Vontade'));
    mentalBlast.descriptionElement = <>
        <p>Você pode atingir a mente de um alvo com uma rajada de força mental, causando dor ou perda da consciência. Como outros poderes mentais, sua rajada mental só afeta alvos com mentes.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano em Distância Percepção, Resistência alternativa (Vontade), Sutil • <span>1 ponto + 4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mentalBlast);

    // Troca Mental: Aflição (Transformado) Distância Aumentada: Percepção, Cumulativa, Resistido Por Vontade, Traiçoeiro, Sutil, Grau Limitado (Terceiro Apenas), Efeito Colateral (A mente do alvo controla o seu corpo) • 2 pontos por graduação + 2 pontos
    let mindSwitch: Affliction = Powerbuilder.createAffliction('Troca Mental', 3, 1, 'Vontade', 'Vontade', '', '', 'Transformado');
    mindSwitch.flats.push(ModFactory.createInsidious());
    mindSwitch.flaws.push(ModFactory.createThirdDegreeOnly(), ModFactory.createSideEffect(1, 'A mente do alvo controla o seu corpo'));
    mindSwitch.descriptionElement = <>
        <p>Você “troca” mentes com o alvo, colocando sua mente (e traços mentais) no corpo do alvo e a mente do alvo no seu próprio corpo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Transformado) Cumulativa em Distância Percepção, Resistido Por Vontade, Traiçoeiro, Sutil, Limitado a Terceiro Grau, Efeito Colateral (A mente do alvo controla o seu corpo) • <span>2 pontos + 2 pontos por graduação</span>.</p>
    </>
    powerList.push(mindSwitch);

    // Vampirismo Psíquico: Aflição (Fadigado, Exausto, Incapacitado) Distância Aumentada: Percepção Cumulativo, Resistido por Vontade, Sutil, Ligado Cura, Energizante, Sutil, Limitado (Apenas Energizante), Limitado (Si Mesmo) • 5 pontos por graduação + 2 pontos.
    let psychicVampirism: MultiplePowers = Powerbuilder.createMultiplePowers('Vampirismo Psíquico');
    let vampirismDrain: Affliction = Powerbuilder.createAffliction('Dreno Vampírico', 3, 1, 'Vontade', 'Vontade', 'Fadigado', 'Exausto', 'Incapacitado');
    vampirismDrain.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'));
    vampirismDrain.extras.push(ModFactory.createCumulative());
    let vampirismHeal: Power = Powerbuilder.createHealing('Cura Vampírica');
    vampirismHeal.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'));
    vampirismHeal.extras.push(ModFactory.createHealingEnergizing(), ModFactory.createReaction('Ao ter sucesso na Aflição de Dreno Vampírico'));
    vampirismHeal.flaws.push(ModFactory.createLimited(1, 'Apenas Energizante'), ModFactory.createLimited(1, 'Apenas Pessoal'));
    psychicVampirism.powers.push(vampirismDrain, vampirismHeal);
    psychicVampirism.descriptionElement = <>
        <p>Você drena mentalmente a vitalidade do alvo para repor a sua própria vitalidade. Algum Vampirismo Psíquico são também Traiçoeiros; o alvo não sente ou percebe seus efeitos até ser incapacitado por eles. Se a série apresentar danos letais, então a drenagem de alvos irá além de incapacitado deixa eles moribundo. O Vampirismo psíquico é capaz de curar as condições de dano, bem como a fadiga tem um modificador +1 (removendo o Limitado a Cura). O Vampirismo Psíquico que requer que você toque o alvo tem um modificador de –2.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Fadigado, Exausto, Incapacitado) Cumulativa em Distância Percepção, Resistido por Vontade, Sutil e Cura, Energizante, Reação (Ao ter sucesso na Aflição), Sutil, Limitado (Apenas Energizante), Limitado (Si Mesmo) • <span>2 pontos + 4 pontos por graduação para Aflição e 4 pontos por graduação para Cura</span>.</p>
        <p className="power_effects__description"><span>Observação:</span> A configuração inicial tinha os poderes ligados, mas não compartilhavam do mesmo alcance, o que impediria os mesmos de serem ligados.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(psychicVampirism);

    // Armadilha Mental: Dano em Distância Percepção, Resistência Alternativa (Vontade), Reação (Quando você faz um teste de resistência de Vontade contra um Poder Mental), Sutil, Limitado a fonte de poderes mental • 6 pontos por graduação + 1 ponto
    let mentalTrap: Damage = Powerbuilder.createDamage('Armadilha Mental', 3);
    mentalTrap.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'));
    mentalTrap.extras.push(ModFactory.createAlternateResistance(1, 'Vontade'), ModFactory.createReaction('Quando o personagem fazer um teste de defesa de Vontade contra um poder Mental'));
    mentalTrap.flaws.push(ModFactory.createLimited(1, 'Limitado a poderes de fonte mental'));
    mentalTrap.descriptionElement = <>
        <p>Qualquer um que se intrometa em sua mente está prestes a sofrer um choque desagradável! Você instintivamente reage com uma Rajada Mental contra qualquer pessoa que entre em contato com sua mente contra sua vontade. Como a reação do poder está fazendo um teste da vontade, porque a reação do poder é fazer um teste de vontade, os poderes mentais usados em você voluntariamente (onde você escolhe renunciar a seu teste de resistência) não acionam a armadilha mental. Algumas armadilhas mentais reagem com outros ataques além da rajada mental, substituindo o poder mental ofensivo apropriado para o efeito de Dano no poder Armadilha Mental.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano em Distância Percepção, Resistência Alternativa (Vontade), Reação (Quando você faz um teste de resistência de Vontade contra um Poder Mental), Sutil, Limitado a poderes de fonte mental • <span>1 ponto + 6 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mentalTrap);

    // Defesa preditiva: Defensas Aumentadas (Esquivar e Aparar), Peculiaridade (não contra adversários imunes a poderes mentais, –2 pontos) • 2 pontos por graduação adicional, +2 pontos para as 2 primeiras graduações.
    let predictiveDefense: EnhancedTrait = Powerbuilder.createEnhancedTrait('Defesa Preditiva', Powerbuilder.createEnhancedDodge(2), Powerbuilder.createEnhancedParry(2));
    predictiveDefense.flats.push(ModFactory.createQuirk(2, 'Não funciona contra adversários imunes a poderes mentais'));
    predictiveDefense.descriptionElement = <>
        <p>Você pode telepaticamente “ler” oponentes o suficiente para antecipar e evitar seus ataques, lhe concedendo um bônus para suas defesas ativas. O valor da Peculiaridade é baseado em oponentes imunes aos poderes mentais sendo relativamente raros. Se forem particularmente comuns, a Peculiaridade pode se qualificar como Limitado. Se são menos comuns, trate-o como uma complicação ocasional de perda de poder.</p>
        <p className="power_effects__description"><span>Efeito:</span> Defensas Aumentadas (Esquivar e Aparar), Peculiaridade (Não funciona contra adversários imunes a poderes mentais, –2 pontos) • <span>2 pontos inicias + 2 pontos por graduações adicionais</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(predictiveDefense);

    // Escudo Mental: Defesa Aumentada (Vontade), impenetrável, limitado a Poderes Mentais, Sustentado • 1 ponto por graduação
    let mindShield: EnhancedTrait = Powerbuilder.createEnhancedTrait('Escudo Mental', Powerbuilder.createEnhancedWill(1));
    mindShield.extras.push(ModFactory.createImpervious());
    mindShield.flaws.push(ModFactory.createLimited(1, 'Limitado a Poderes Mentais'));
    mindShield.descriptionElement = <> 
        <p>Você possui um “escudo” mental protegendo sua mente de influências externas. Por ser sustentado, você pode realizar uma façanha de poder com o seu escudo mental, incluindo a colocação de uma Armadilha Mental (acima) ou “estendendo” seu escudo, um Efeito Alternativo aplicando Área e Afeta Outros, concedendo um Bônus de Vontade menor aos outros sobre uma área.</p>
        <p className="power_effects__description"><span>Efeito:</span> Vontade Aumentada, Impenetrável, Limitado a Poderes Mentais • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mindShield);

    // Invisibilidade Mental: Camuflagem 10 (Todos os Sentidos), Limitado a Mentes, Resistido Por Vontade (DC 20) • 5 Pontos + 1 ponto por + 1 na DC de Vontade
    let mentalInvisibility: PowerOptions = Powerbuilder.createConcealment('Invisibilidade Mental', ...OptionsFactory.concealAllSenses());
    mentalInvisibility.flaws.push(ModFactory.createLimited(1, 'Limitado a Mentes'), ModFactory.createResistible('Vontade'));
    mentalInvisibility.descriptionElement = <>
        <p>Você obscurece as mentes dos outros, tornando-os incapazes de percebê-lo, embora a vontade particularmente forte possa superar o efeito. Algumas formas de Invisibilidade Mental fornecem menos camuflagem que a total; reduzindo o grau do efeito para refletir os sentidos não afetados.</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem 10 (Todos os Sentidos), Limitado a Mentes, Resistido Por Vontade (DC 20) • <span>5 pontos + 1 ponto por +1 na CD de Vontade</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;

    // Projeção Astral: Sentido Remoto (Visual, Aura e Mental), Efeito Colateral (corpo físico está indefeso e imóvel, –2) • 2 pontos por graduação
    let astralProjection: Power = Powerbuilder.createRemoteSensing('Projeção Astral', 1, 4, 'Audição, Mental e Visual');
    astralProjection.flaws.push(ModFactory.createSideEffect(2, 'Corpo físico fica imóvel e indefeso'));
    astralProjection.descriptionElement = <>
        <p>Você pode separar seu corpo astral — um recipiente para sua mente e espírito — do seu corpo físico. Sua forma astral é amplamente indetectável: os alvos que você observa podem sentir uma “presença” com um teste Intuição (CD 10 + sua graduação do efeito). É livre de barreiras físicas e pode se mover em qualquer lugar dentro do seu alcance como uma ação de movimento instantânea. Você pode usar efeitos de percepção à distância enquanto estiver em sua forma astral e ser afetado por efeitos sensoriais visuais, auditivos e mentais.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentido Remoto (Audição, Mental e Visual), Efeito Colateral (corpo físico está indefeso e imóvel, –2) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(astralProjection);

    // Clarividência: Sentido Remoto (Visual) • 2 pontos por graduação
    let clairvoyance: Power = Powerbuilder.createRemoteSensing('Clarividência', 1, 2, 'Visual');
    clairvoyance.descriptionElement = <>
        <p>Você pode afastar seus sentidos do seu corpo físico, percebendo locais distantes como se estivesse lá. A clarividência é o deslocamento dos sentidos visuais, clariaudiência o deslocamento dos sentidos auditivos e a clarissenciência o deslocamento geral de todos os seus sentidos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentido Remoto (Visual) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(clairvoyance);

    // Clariaudiência: Sentido Remoto (Auditivo) • 1 ponto por graduação
    let clairaudience: Power = Powerbuilder.createRemoteSensing('Clariaudiência', 1, 1, 'Audição');
    clairaudience.descriptionElement = <>
        <p>Você pode afastar seus sentidos do seu corpo físico, percebendo locais distantes como se estivesse lá. A clarividência é o deslocamento dos sentidos visuais, clariaudiência o deslocamento dos sentidos auditivos e a clarissenciência o deslocamento geral de todos os seus sentidos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentido Remoto (Audição) • <span>1 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(clairaudience);

    // Clarissenciência: Sentido Remoto (Todos os sentidos) • 5 pontos por graduaçã
    let clairsentience: Power = Powerbuilder.createRemoteSensing('Clarissenciência', 1, 5, 'Todos os Sentidos');
    clairsentience.descriptionElement = <>
        <p>Você pode afastar seus sentidos do seu corpo físico, percebendo locais distantes como se estivesse lá. A clarividência é o deslocamento dos sentidos visuais, clariaudiência o deslocamento dos sentidos auditivos e a clarissenciência o deslocamento geral de todos os seus sentidos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentido Remoto (Todos os sentidos) • <span>5 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(clairsentience);

    // Comunicação Mental: Comunicação (mental) • 5 pontos por graduação.
    let mentalCommunication: Power = Powerbuilder.createCommunication('Comunicação Mental', 5, 'Mental-Sem informações');
    mentalCommunication.descriptionElement = <>
        <p>Você pode se comunicar diretamente, mente a mente, com qualquer pessoa ao seu alcance. O “receptor” para sua comunicação deve possuir uma mente (veja Descritores Mentais). Os sujeitos sem mente e aqueles imunes aos poderes mentais não podem receber sua comunicação. Ao contrário da Leitura Mental (a seguir), a Comunicação Mental é dependente do idioma; você deve compartilhar um idioma em comum com o seu assunto a fim de comunicar, a menos que você também tenha um poder como Tradução Telepática. Uma vez que a Comunicação é uma ação livre para usar e manter, você pode criar uma “rede” de comunicação mental com múltiplas mentes em uma única rodada, desde que todas elas sejam dentro do seu alcance, funcionando como um “quadro de distribuição mental” para comunicação telepática de grupo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Comunicação (Mental) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mentalCommunication);

    // Detecção Mental: Sentidos 5 (Detectar Mentes, Aguçado, A Distância, Acurado) • 5 pontos
    let mentalDetection: PowerOptions = Powerbuilder.createSenses('Detecção Mental', OptionsFactory.sensesDetection('Mentes', 2), OptionsFactory.sensesAcute('Detecção Mental'), OptionsFactory.sensesAccurate('Detecção Mental'));
    mentalDetection.descriptionElement = <>
        <p>Você pode detectar a presença de outras mentes, se você puder percebê-las com seus sentidos físicos ou não. Com efeito aguçado você pode distinguir e identificar indivíduos e, com o efeito acurado, você pode aumentar o bônus de percepção do efeito nas mentes de alvos que você detecta. Os seus testes de Percepção para Detecção Mental ainda têm o normal –1 a cada 3 metros de distância entre você e o alvo, a menos que o sentido também seja Estendido.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 5 (Detectar Mentes À Distância, Acurado e Aguçado) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mentalDetection);

    // Empatia: Sentidos 3 (Detectar Emoção, Aguçado, Distância Aumentada) • 3 pontos por graduação
    let empathy: PowerOptions = Powerbuilder.createSenses('Empatia', OptionsFactory.sensesDetection('Emoções', 2), OptionsFactory.sensesAcute('Detectar Emoções'));
    empathy.descriptionElement = <>
        <p>Você pode sentir as emoções (mas não os pensamentos) de outras mentes. Use a Perícia de Intuição no lugar da Percepção com este efeito sensorial. Como uma leitura de aura, um uso bem-sucedido de Empatia pode lhe conceder um bônus de circunstância em outra perícia de interação, incluindo outros usos de Intuição. Empatas mais capazes podem ter o efeito analítico também, dando-lhes ainda mais informações. Em situações onde o sujeito tenta esconder seus verdadeiros sentimentos, o Mestre pode exigir um Teste de Intuição, dando ao empata um bônus de circunstância de sucesso no teste de intuição.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 3 (Detectar Emoções À Distância, Aguçado) • <span>3 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(empathy);

    // Leitura da Aura: Sentidos 3 (Detectar Emoção e Estado Físico, à distância), visual e mental • 4 pontos
    let auraReading: PowerOptions = Powerbuilder.createSenses('Leitura de Aura', OptionsFactory.sensesDetection('Emoções', 2), OptionsFactory.sensesDetection('Estado Físico', 2));
    auraReading.descriptionElement = <>
        <p>Você pode perceber as auras psíquicas de outras mentes, visíveis como fracos halos de luz colorida em torno de suas formas físicas. A aura de um sujeito lhe dá uma ideia geral quanto ao estado emocional e à saúde física. Os leitores de aura mais capazes podem ter efeitos Acurados ou Analíticos para ganhar muito mais detalhes. A critério do Mestre, ler com sucesso a aura de um alvo concede um modificador de circunstância para testes de perícias de interação, particularmente Intuição.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 4 (Detectar Emoções e Estado Físico, À Distância cada) • <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(auraReading);

    // Leitura Mental: Leitura Mental • 2 pontos por graduação.
    let mindReading: Power = Powerbuilder.createMindReading();
    mindReading.descriptionElement = <>
        <p>Você pode ler os pensamentos de um alvo e sondar memórias ou mesmo sondar o seu subconsciente para obter informações. Note que ler a mente de um sujeito ao nível dos pensamentos superficiais permite-lhes comunicar mentalmente consigo (independentemente da língua) simplesmente “pensando” em você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Leitura Mental • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mindReading);

    // Ligação Sensorial: Sentido Remoto (Todos os Sentidos), Limitado a Alvos de Comunicação Mental ou Leitura Mental, Depende de Sentidos • 3 pontos por graduação
    let sensoryLink: Power = Powerbuilder.createRemoteSensing('Ligação Sensorial', 1, 5, 'Todos os Sentidos');
    sensoryLink.flaws.push(ModFactory.createLimited(1, 'Limitado a alvos de Comunicação Mental ou Leitura Mental'), ModFactory.createSenseDependent('Sentido Mental'));
    sensoryLink.descriptionElement = <>
        <p>Você percebe o que quer que seja um sujeito com o qual você está em contato mental, ao mesmo tempo em que ele percebe. A falha Dependente de Sentidos, neste caso, significa que o efeito depende dos sentidos do seu sujeito; tudo o que os afeta limita a sua capacidade de sentir através deles.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentido Remoto (Todos os Sentidos) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(sensoryLink);

    // Percepção Mental: Sentidos 1 (Consciência, Mental) • 1 ponto
    let mentalAwareness: PowerOptions = Powerbuilder.createSenses('Percepção Mental', OptionsFactory.sensesAwareness('Mental'));
    mentalAwareness.descriptionElement = <>
        <p>Você está ciente dos efeitos sensoriais mentais usados em sua presença, desde que não sejam sutis. Aqueles sem percepção mental não notam efeitos sensoriais mentais, a não ser que eles sejam alvos. Aplique outros efeitos de Sentidos para ampliar as capacidades da sua Percepção Mental.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Percepção Mental) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(mentalAwareness);

    // Tradução Telepática: Compreender 3 (Línguas), Afeta Outros, Área: Percepção (Auditiva) • 12 pontos
    let telepathicTranslation: PowerOptions = Powerbuilder.createComprehend('Tradução Telepática', OptionsFactory.comprehendLanguages(3));
    telepathicTranslation.extras.push(ModFactory.createAffectsOthers(), ModFactory.createArea(1, 'Percepção'));
    telepathicTranslation.description = 'Percepção Audição';
    telepathicTranslation.descriptionElement = <>
        <p>Você cria um campo telepático ao seu redor, permitindo que todos na área capazes de ouvi-lo entendam qualquer comunicação linguística na sua própria língua.</p>
        <p className="power_effects__description"><span>Efeito:</span> Compreender 3 (Idiomas), Afeta Outros, Área Percepção (Audição) • <span>12 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(telepathicTranslation);

    // Transplante de Conhecimento: Variável (Perícias Aumentadas Perícias e Línguas), Afeta Outros, Ação Livre, Limitado a Perícias de Intelecto, Limitado as Graduações de Perícias do sujeito, Distância Aumentada: Percepção, Depende de Sentidos (Contato Mental com o Sujeito) • 9 pontos por graduação
    let knowledgeTransplant: Variable = Powerbuilder.createVariable('Transplante de Conhecimento', 1, 'Perícias e Idiomas Aumentados');
    knowledgeTransplant.extras.push(
        ModFactory.createAffectsOthers(), 
        ModFactory.createIncreasedRange(2),
        ModFactory.createVariableAction(2)
    );
    knowledgeTransplant.flaws.push(
        ModFactory.createLimited(1, 'Limitado a Perícias de Intelecto'),
        ModFactory.createLimited(1, 'Limitado a graduações de perícia do alvo'),
        ModFactory.createSenseDependent('Necessita contato mental com os alvos')
    );
    modifiersTreatment(knowledgeTransplant, ...knowledgeTransplant.extras);
    knowledgeTransplant.descriptionElement = <>
        <p>Você pode “emprestar” uma perícia da mente de outra pessoa, usando-a temporariamente como sua ou concedendo a outra pessoa. A perícia “emprestada” dura enquanto você mantém a conexão mental. Duas graduações são suficientes para conceder até 20 graduações em qualquer perícia, ou temporariamente “ensinar” a toda uma equipe uma nova linguagem, por exemplo. Este poder faz uma manobra de poder útil também para telepatas.</p>
        <p className="power_effects__description"><span>Efeito:</span> Variável (Perícias e Idiomas Aumentados), Afeta Outros, Ação Livre, Limitado a Perícias de Intelecto, Limitado as Graduações de Perícias do alvo, em Distância Percepção, Depende de Sentidos (Contato Mental com o alvo) • <span>9 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Mentais.</p>
    </>;
    powerList.push(knowledgeTransplant);

    return powerList;
}