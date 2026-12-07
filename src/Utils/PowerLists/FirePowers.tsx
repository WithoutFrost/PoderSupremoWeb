import * as Powerbuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as CharacterBuilder from "../Builders-Factories/CharacterBuilder";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, Summon, Variable } from "../../Types/CharactersTraits/Power";
import Character from "../../Types/Character";
import { CharacterManager } from "../Builders-Factories/CharacterManager";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";

export const _firePowersProfile: Power[] = firePowersProfile();

export function firePowersProfile(): Power[] {
    let powerList: Power[] = [];

    // Asfixia: Aflição à Distância Progressiva (Tonto, Atordoado, Incapacitado) • Resistido por Fortitude (CD 10 + graduação), superado por Fortitude • 4 pontos por graduação
    let suffocation: Affliction = Powerbuilder.createAffliction('Asfixia', 2, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    suffocation.extras.push(ModFactory.createProgression());
    suffocation.descriptionElement = <>
        <p>Você queima todo o oxigênio em torno de um alvo, fazendo com que ele sufoque. Se você queimar todo o oxigênio em uma área ou criar uma nuvem de fumaça sufocante, aplique o modificador Área ao poder, normalmente Explosão ou Nuvem.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição à Distância Progressiva (Tonto, Atordoado, Incapacitado) • Resistido por Fortitude (CD 10 + graduação), superado por Fortitude • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(suffocation);

    // Aura da Fogo: Dano de Fogo, Reação (quando tocado) • 4 pontos por graduação
    let flameAura: Damage = Powerbuilder.createDamage('Aura de Fogo');
    flameAura.extras.push(ModFactory.createReaction('Quando tocado'));
    flameAura.descriptionElement = <>
        <p>Você envolve seu corpo em uma aura de chamas, danificando qualquer coisa que o toque. Uma vez que o dano é uma reação ao toque, nenhum teste de ataque é necessário.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano de Fogo, Reação (quando tocado) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(flameAura);

    // Baforada de Fogo: Dano de Fogo, Área em Cone • Comprimento e largura de 18m, teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • 2 pontos por graduação + 1 ponto por graduação por +1 grau de distância em comprimento e largura (18m, 36m, etc.)
    let fieryBreath: Damage = Powerbuilder.createDamage('Baforada de Fogo');
    fieryBreath.extras.push(ModFactory.createArea(1, 'Cone'));
    fieryBreath.descriptionElement = <>
        <p>Você respira (ou simplesmente projeta de suas mãos ou de outro lugar) uma rajada de fogo em forma de cone, como a respiração de um dragão.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano de Fogo, Área em Cone • Comprimento e largura de 18m, teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • <span>2 pontos por graduação + 1 ponto por graduação por +1 grau de distância em comprimento e largura (18m, 36m, etc.)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fieryBreath);

    // Bola de Fogo: Dano de Fogo à distância, Área Explosão • Raio de 9m, teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • 3 pontos por graduação (+1 ponto por graduação por +1 grau de distância em área)
    let fireball: Damage = Powerbuilder.createDamage('Bola de Fogo', 2);
    fireball.extras.push(ModFactory.createArea(1, 'Explosão'));
    fireball.descriptionElement = <>
        <p>Você atira uma bola do tamanho de um punho ou uma flâmula de fogo que explode em contato com um alvo, desabrochando em uma bola de fogo larga engolindo vários alvos.</p>
        <p className="power_effects__description"><span>Efeito:</span>Dano de Fogo à distância, Área Explosão • Raio de 9m, teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • <span>3 pontos por graduação (+1 ponto por graduação por +1 grau de distância em área)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireball);

    // Derreter: Drenar Resistência à Distância, Afeta apenas Objetos • Graduações de Resistência perdidas devido ao efeito não são recuperados e devem ser reparadas • 2 pontos por graduações
    let melt: Power = Powerbuilder.createWeaken('Derreter', 2, 1, 'Resistência');
    melt.resistedBy = 'Fortitude';
    melt.extras.push(ModFactory.createAffectsOnlyObjects());
    melt.descriptionElement = <>
        <p>Você gera calor intenso o suficiente para amolecer e derreter materiais de gelo à plástico, pedra ou mesmo metal. Consulte a tabela de Resistência de Materiais na página 104 do Módulo Básico para obter regras sobre os níveis necessários para derreter completamente vários materiais.</p>
        <p className="power_effects__description"><span>Efeito:</span> Drenar Resistência à Distância, Afeta apenas Objetos • Graduações de Resistência perdidas devido ao efeito não são recuperados e devem ser reparadas • <span>2 pontos por graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(melt);

    // Explosão Nova: Dano de Fogo, Área Explosão, Área 3, Adicional 1 (Esforço Extraordinário para +2 graduações de efeito), Cansativo • Raio de 36m, teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • 1 ponto + 3 pontos por graduação (+1 ponto por graduação por +1 distância em área)
    let novaBurst: Damage = Powerbuilder.createDamage('Explosão Nova');
    novaBurst.flats.push(ModFactory.createFeature(1, 'Esforço Extraordinário para +2 graduações de efeito'));
    novaBurst.extras.push(ModFactory.createArea(3, 'Explosão'));
    novaBurst.flaws.push(ModFactory.createFades());
    novaBurst.descriptionElement = <>
        <p>Você emite uma enorme explosão de fogo em todas as direções ao seu redor, cobrindo uma ampla área, mas o cansando pelo esforço.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano de Fogo, Área Explosão, Área 3, Adicional 1 (Esforço Extraordinário para +2 graduações de efeito), Cansativo • Raio de 36m, teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • <span>1 ponto + 3 pontos por graduação (+1 ponto por graduação por +1 distância em área)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(novaBurst);

    // Flash de Fogo: Aflição por Percepção, Cumulativa por Área (visão prejudicada, desabilitada, inconsciente), limitado a um sentido • Resistido por Esquivar (CD 10 + graduação), superado por Fortitude (CD 10 + graduação) • 3 pontos por graduação
    let fireflash: Affliction = Powerbuilder.createAffliction('Flash de Fogo', 3, 1, 'Esquiva', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
    fireflash.descriptionElement = <>
        <p>Assustadoramente o fogo brilha nas mãos, como um arco, potencialmente ofuscando inimigos que olham em sua direção.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa em Área Percepção Visual (Visão Prejudicada, Visão Desabilitada, Visão Desatenta), Limitado a um sentido • Resistido por Esquiva (CD 10 + graduação), superado por Fortitude (CD 10 + graduação) • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireflash);

    // Imolar: Dano por Fogo à Distância, Duração por concentração • 4 pontos por graduação
    let immolate: Damage = Powerbuilder.createDamage('Imolar', 3, 1);
    immolate.extras.push(ModFactory.createIncreasedDuration());
    immolate.descriptionElement = <>
        <p>Você envolve um alvo em chamas, que continuam a queimar, enquanto você se concentrar em mantê-las.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano por Fogo à Distância, Duração por concentração • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immolate);

    // Insolação: Aflição à Distância por Percepção Cumulativa (Fatigado, Exausto, Incapacitado) • Resistido por Fortitude (CD 10 + graduação), Superado por Fortitude (CD + 10 graduação) • 4 pontos por graduação
    let heatstroke: Affliction = Powerbuilder.createAffliction('Insolação', 3, 1, 'Fortitude', 'Fortitude', 'Fadigado', 'Exausto', 'Incapacitado');
    heatstroke.extras.push(ModFactory.createCumulative());
    heatstroke.descriptionElement = <>
        <p>Em vez de atacar com fogo, você eleva a temperatura corporal do alvo, causando uma possível insolação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição à Distância por Percepção Cumulativa (Fatigado, Exausto, Incapacitado) • Resistido por Fortitude (CD 10 + graduação), Superado por Fortitude (CD + 10 graduação) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(heatstroke);

    // Lança-chamas: Dano de Fogo, Área em Linha • 1,5m de largura, 3m de comprimento, teste de resistência Esquiva (CD 10 + graduação) para metade do efeito • 2 pontos por graduação (+1 ponto por graduação por +1 grau de distância em comprimento).
    let flamethrower: Damage = Powerbuilder.createDamage('Lança-Chamas');
    flamethrower.extras.push(ModFactory.createArea(1, 'Linha'));
    flamethrower.descriptionElement = <>
        <p>Você lança um fluxo de fogo que queima tudo ao longo de seu caminho.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano de Fogo, Área em Linha • 1,5m de largura, 3m de comprimento, teste de resistência Esquiva (CD 10 + graduação) para metade do efeito • <span>2 pontos por graduação (+1 ponto por graduação por +1 grau de distância em comprimento)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(flamethrower);

    // Nuvem de Fogo: Dano de Fogo à distância, Área Nuvem • 4,5m de raio, teste de resistência Esquiva (CD 10 + graduação) para metade do efeito • 3 pontos por graduação (+1 ponto por graduação por +1 grau de distância em área)
    let fieryCloud: Damage = Powerbuilder.createDamage('Nuvem de Fogo', 2);
    fieryCloud.extras.push(ModFactory.createArea(1, 'Nuvem'));
    fieryCloud.descriptionElement = <>
        <p>Você engolfa alvos em uma nuvem de chamas, que queima por alguns momentos antes de sumir em um flash.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano de Fogo à distância, Área Nuvem • 4,5m de raio, teste de Esquiva (CD 10 + graduação) para metade do efeito • <span>3 pontos por graduação (+1 ponto por graduação por +1 grau de distância em área)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fieryCloud);

    // Nuvem de Fumaça: Ataque de Camuflagem Visual à Distância, Área Nuvem • 4,5m de raio • 8 pontos (+4 pontos por +1 grau de distância no raio)
    let smokeCloud: PowerOptions = Powerbuilder.createConcealment('Nuvem de Fumaça', OptionsFactory.concealOneVisual('Visão Normal'));
    smokeCloud.extras.push(ModFactory.createAttack('Esquiva'), ModFactory.createIncreasedRange(), ModFactory.createArea(1, 'Nuvem'));
    modifiersTreatment(smokeCloud, ...smokeCloud.extras);
    smokeCloud.descriptionElement = <>
        <p>Uma fumaça espessa enche o ar, tornando difícil que qualquer um na área enxergue.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ataque de Camuflagem Visual à Distância, Área Nuvem • 4,5m de raio • <span>8 pontos (+4 pontos por +1 grau de distância no raio)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(smokeCloud);

    // Rajada de Fogo: Dano de Fogo à distância • 2 pontos por graduação
    let fireBlast: Damage = Powerbuilder.createDamage('Rajada de Fogo', 2);
    fireBlast.descriptionElement = <>
        <p>Você atinge um alvo com uma explosão, fluxo ou pequena bola de fogo, causando danos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano de Fogo à distância • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireBlast);

    // Absorção de Calor: Característica Melhorada (Dissipação, Reação: ao absorver o calor), Imunidade 10 (Efeitos de Calor) • 10 pontos + pontos em Característica Melhorada
    let heatAbsorptionImmunity: PowerOptions = Powerbuilder.createImmunity('Imunidade a Calor', OptionsFactory.immunityCommonDescriptor('Efeitos de Calor'));
    let heatAbsorptionTrait: EnhancedTrait = Powerbuilder.createEnhancedTrait('Aprimoramentos com Calor');
    heatAbsorptionTrait.extras.push(ModFactory.createReaction('Ao contato com calor', 1));
    heatAbsorptionTrait.flaws.push(ModFactory.createFades());

    let heatAbsoption: MultiplePowers = Powerbuilder.createMultiplePowers('Absorção de Calor', heatAbsorptionTrait, heatAbsorptionImmunity);
    heatAbsoption.descriptionElement = <>
        <p>Você absorve a energia do calor e ataques de fogo para alimentar seus próprios poderes. Você pode aprimorar uma característica escolhido até o número de pontos que você investiu em Característica Melhorada, ou à graduação do ataque, o que for menor, com um máximo de seus pontos de Característica Melhorada. A melhoria ocorre automaticamente como uma reação, então dissipa em 1 ponto de poder por turno até que termine.</p>
        <p className="power_effects__description"><span>Efeito:</span> Característica Melhorada (Dissipação, Reação: ao absorver o calor), Imunidade 10 (Efeitos de Calor) • <span>10 pontos + pontos em Característica Melhorada</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(heatAbsoption);

    // Escudo de Fogo: Proteção, Impenetrável, Limitado à Armas Inflamáveis, Sustentado • 1 ponto por graduação
    let fireShield: Power = Powerbuilder.createProtection('Escudo de Fogo');
    fireShield.extras.push(ModFactory.createSustained(), ModFactory.createImpervious());
    fireShield.flaws.push(ModFactory.createLimited(1, 'Apenas armas Inflamáveis'));
    modifiersTreatment(fireShield, ...fireShield.extras);
    fireShield.descriptionElement = <>
        <p>Seu corpo emite calor e chamas poderosos o suficiente para desviar ou queimar alguns ataques antes que eles possam chegar até você. Se você também não tiver uma aura de fogo (anteriormente) suponha que atacantes desarmados tendam a vacilar ou “recuar”seus ataques por causa do extremo calor, mas não são eles próprios danificados por ele. Se você tiver aura de fogo, então os atacantes desarmados realmente hesitam porque estão sofrendo dano! Seu escudo de fogo também protege contra coisas como o frio ou outros ataques de fogo, mas não de energia como eletricidade ou força cinética pura (sem alguma arma inflamável afligindo-o).</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção, Impenetrável, Limitado à Armas Inflamáveis, Sustentado • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireShield);

    // Forma de Fogo: Intangibilidade 3 (Forma de Energia) • 15 pontos
    let fireForm: Power = Powerbuilder.createInsubstantial('Forma de Fogo', 3);
    fireForm.descriptionElement = <>
        <p>Você se transforma em um ser de fogo vivo. Sua forma de fogo é na maior parte imune à dano físico, mas ainda é afetado por energia. Embora pareça um fogo comum, é inofensivo ao toque, a menos que você também adicione o poder aura de fogo (anteriormente). Sua forma de fogo também pode conceder outros poderes, tais como imunidade ao frio ou ao calor, ou míssil (adiante).</p>
        <p className="power_effects__description"><span>Efeito:</span> Intangibilidade 3 (Forma de Energia) • <span>15 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireForm);

    // Imunidade ao Calor: Imunidade 1 (calor ambiente), Imunidade 5 (dano por calor) ou imunidade 10 (efeitos de calor) • 1, 5 ou 10 pontos
    let immunityEnviromentHeat: PowerOptions = Powerbuilder.createImmunity('Imunidade ao Calor: Ambiental', OptionsFactory.immunityEnvironment('Calor'));
    immunityEnviromentHeat.descriptionElement = <>
        <p>Seu controle sobre fogo protege você de calor externo ou chamas.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 1 (Calor Ambiental) • <span>1 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immunityEnviromentHeat);
    let immunityDamageHeat: PowerOptions = Powerbuilder.createImmunity('Imunidade ao Calor: Dano', OptionsFactory.immunityDamageType('Dano de Calor'));
    immunityDamageHeat.descriptionElement = <>
        <p>Seu controle sobre fogo protege você de calor externo ou chamas.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 5 (Dano de Calor) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immunityDamageHeat);
    let immunityHeat: PowerOptions = Powerbuilder.createImmunity('Imunidade ao Calor: Total', OptionsFactory.immunityCommonDescriptor('Calor'));
    immunityHeat.descriptionElement = <>
        <p>Seu controle sobre fogo protege você de calor externo ou chamas.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 10 (Efeitos de Calor) • <span>10 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immunityHeat);

    // Imunidade ao Frio: Imunidade 1 (frio ambiente), Imunidade 5 (dano por frio) ou imunidade 10 (efeitos de frio) • 1, 5 ou 10 pontos
    let immunityEnviromentCold: PowerOptions = Powerbuilder.createImmunity('Imunidade ao frio: Ambiental', OptionsFactory.immunityEnvironment('frio'));
    immunityEnviromentCold.descriptionElement = <>
        <p>Seu calor interno torna você imune ao frio.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 1 (frio Ambiental) • <span>1 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immunityEnviromentCold);
    let immunityDamageCold: PowerOptions = Powerbuilder.createImmunity('Imunidade ao frio: Dano', OptionsFactory.immunityDamageType('Dano de frio'));
    immunityDamageCold.descriptionElement = <>
        <p>Seu calor interno torna você imune ao frio.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 5 (Dano de frio) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immunityDamageCold);
    let immunityCold: PowerOptions = Powerbuilder.createImmunity('Imunidade ao frio: Total', OptionsFactory.immunityCommonDescriptor('frio'));
    immunityCold.descriptionElement = <>
        <p>Seu calor interno torna você imune ao frio.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 10 (Efeitos de frio) • <span>10 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(immunityCold);

    // Míssil: Voo • 2 pontos por graduação
    let missile: Power = Powerbuilder.createFlight('Míssil');
    missile.descriptionElement = <>
        <p>Ao projetar um fluxo de fogo para trás, você pode voar como se estivesse impulsionado por uma explosão de foguete.</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(missile);

    // Portal de Fogo: Teleporte, Estendido, Meio: Fogo • 2 pontos por graduação
    let fireport: Power = Powerbuilder.createTeleport('Portal de Fogo');
    fireport.extras.push(ModFactory.createTeleportExtended());
    fireport.flaws.push(ModFactory.createTeleportMedium('Fogo'));
    fireport.descriptionElement = <>
        <p>Você tem o poder de “pular” de uma chama para outra sem ter que atravessar o espaço entre elas. Você desaparece em um fogo e emerge de outro a uma certa distância.</p>
        <p className="power_effects__description"><span>Efeito:</span> Teleporte, Estendido, Meio: Fogo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireport);

    // Túnel: Escavação • 1 ponto por graduação
    let tunnel: Power = Powerbuilder.createBurrowing('Túnel');
    tunnel.descriptionElement = <>
        <p>Você derrete e queima seu caminho através de obstáculos, perfurando um túnel, mesmo através de rocha sólida. Esses túneis são geralmente fundidos como vidro liso e relativamente permanentes, mas você ainda tem a opção de moderar suas chamas para criar um túnel instável que entrará em colapso atrás de você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Escavação • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(tunnel);

    // Aquecer: Ambiente (Calor) • 1 ponto por graduação, 2 pontos por graduação para calor extremo
    let warm: PowerOptions = Powerbuilder.createEnvironment('Aquecer', OptionsFactory.enviromentHeat());
    warm.descriptionElement = <>
        <p>Você aquece o ar ao seu redor sem chamas, criando um calor reconfortante que afasta o frio ou torna uma área já temperada ou quente em intensamente quente.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ambiente (Calor) • <span>1 ponto por graduação, 2 pontos por graduação para calor extremo</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(warm);

    // Criaturas de Fogo: Invocar Criatura de Fogo 8 • Capanga de 120 pontos (veja o modelo a seguir) • 16 pontos
    let fireCreatures: Summon = Powerbuilder.createSummon('Criaturas de Fogo', 8);
    fireCreatures.descriptionElement = <>
        <p>Você pode invocar ou criar criaturas semi-independentes formadas por “fogo vivo” que obedecem aos seus comandos. As criaturas que você invoca não estão verdadeiramente vivas, apenas uma massa animada de energia ardente. Podem parecer virtualmente qualquer coisa, de humanoides (frequentemente demoníacas) a uma fênix ou um dragão. Você pode aplicar vários modificadores para o efeito Invocar para obter criaturas de fogo adicionais ou para torna-las mais ativas ou capazes.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar Criatura de Fogo 8 • Capanga de 120 pontos (veja o modelo a seguir) • <span>16 pontos</span>.</p>
    </>;

    let creature: Character = fireCreatures.summons[0];
    creature.name = creature.personalInfo.heroicName = 'Elemental de Fogo'
    let fireCreatureManager: CharacterManager = new CharacterManager(creature);
    fireCreatureManager.setAbilities([2, -5, 0, 0, 0, -5, 0, -5]);
    fireCreatureManager.setNull('VIG', true);
    fireCreatureManager.setNull('INT', true);
    fireCreatureManager.setNull('PRE', true);
    fireCreatureManager.setDefenses([8, 8, 0, 8]);
    fireCreatureManager.addExtraSkill(CharacterBuilder.createCloseCombat(8, [0], 'Desarmado'));

    /*
    * FOR 2, VIG -, AGI 0, DES 0, LUT 0, INT -, PRO 0, PRE -
    * Combate Corpo-a-corpo Desarmado 8
    * Esquiva 8, Aparar 8, Fortitude Imune, Resistência 8, Vontade 8
    * Aura de Fogo (Dano 8 Reação Quando Tocado), Forma de Fogo (Intangibilidade 3, proteção 8, inato), sem vida (Imunidade fortitude), caminha no ar (voo 1)
    */
   let summon_fireAura: Damage = Powerbuilder.createDamage('Aura de Fogo');
    summon_fireAura.extras.push(ModFactory.createReaction('Ao ser tocado'));
    
    let insubstantialEnergy: Power = Powerbuilder.createInsubstantial('Forma de Energia', 3);
    let summon_fireForm: MultiplePowers = Powerbuilder.createMultiplePowers('Forma de Fogo', insubstantialEnergy, Powerbuilder.createFeature('Característica Inato', 1, 'Inato, como um modelo racial'), Powerbuilder.createProtection('Proteção', 8));
    
    fireCreatureManager.addPowers(
        summon_fireAura, 
        summon_fireForm, 
        Powerbuilder.createImmunity('Sem Vida', OptionsFactory.immunityFortitude()), 
        Powerbuilder.createFlight('Caminhada no Ar')
    );
    
    powerList.push(fireCreatures);

    // Formas Flamejantes: Dano por Fogo à distância, Área Moldável, Duração Concentração, Seletivo • 9m cúbicos (5 graus de volume), teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • 5 pontos por graduação (+1 ponto por graduação por +1 grau de volume)
    let fireShaping: Damage = Powerbuilder.createDamage('Formas Flamejantes', 2, 1);
    fireShaping.extras.push(ModFactory.createArea(1, 'Moldável'), ModFactory.createIncreasedDuration(), ModFactory.createSelective());
    modifiersTreatment(fireShaping, ...fireShaping.extras);
    fireShaping.descriptionElement = <>
        <p>Você forma massas de fogo em diferentes formas, de paredes a gaiolas flamejantes. Como o efeito Dano é Seletivo, você pode escolher se um alvo é afetado pelo fogo de sua forma ou não (deixando um espaço aberto dentro de um anel ou gaiola de fogo, por exemplo). A forma dura enquanto você se concentrar. Quando você para, ela se dissipa. Se você está limitado a moldar chamas existentes ao invés de gerá-las conforme você as molda, aplique o modificador Limitado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano por Fogo à distância, Área Moldável, Duração Concentração, Seletivo • 9m cúbicos (5 graus de volume), teste de resistência Esquivar (CD 10 + graduação) para metade do efeito • <span>5 pontos por graduação (+1 ponto por graduação por +1 grau de volume)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(fireShaping);

    // Luz de Fogo: Ambiente (luz) • 1 ponto por graduação
    let firelight: PowerOptions = Powerbuilder.createEnvironment('Luz de Fogo', OptionsFactory.enviromentLight());
    firelight.descriptionElement = <>
        <p>Você pode criar um ponto de incandescência brilhante o suficiente para lançar luz sobre uma ampla área.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ambiente (Luz) • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(firelight);

    // Infravisão: Sentidos 1 (Infravisão) • 1 ponto
    let infravision: PowerOptions = Powerbuilder.createSenses('Infravisão', OptionsFactory.sensesInfravision());
    infravision.descriptionElement = <>
        <p>Você pode literalmente ver padrões de calor e gradações de temperatura em torno de você.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Infravisão) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(infravision);

    // Pirocinesia: Dano por Fogo à Distância por Percepção, Área Moldável, Limitado à fogo existente • 9m cúbicos (grau 5 de volume) • 3 pontos por graduação (+1 ponto por graduação por +1 grau de volume)
    let pyrokinesis: Damage = Powerbuilder.createDamage('Pirocinese', 3, 1);
    pyrokinesis.extras.push(ModFactory.createArea(1, 'Moldável'));
    pyrokinesis.flaws.push(ModFactory.createLimited(1, 'Limitado a fogo existente'));
    pyrokinesis.descriptionElement = <>
        <p>Você pode controlar mentalmente e direcionar as chamas, movê-las ou contê-las como desejar. Você pode afetar o fogo com uma graduação de Dano até sua graduação do efeito em uma área igual à área máxima de seu efeito. As chamas se movem com a graduação de velocidade de sua graduação do efeito menos sua graduação de dano, com um mínimo de 0 (9m por rodada). Chamas sem superfície disponível para queimar no final da rodada extinguem-se, então você pode move-las de um objeto para o ar para dissipá-las.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano por Fogo à Distância por Percepção, Área Moldável, Limitado à fogo existente • <span>9m cúbicos (grau 5 de volume) • 3 pontos por graduação (+1 ponto por graduação por +1 grau de volume)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Flamejantes.</p>
    </>;
    powerList.push(pyrokinesis);


    return powerList;
}
