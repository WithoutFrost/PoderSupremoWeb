import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, StrengthEffect, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _armorPowerProfile: Power[] = armorPowerProfile();

export function armorPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Arma de Captura: Aflição à Distância (Resistido e Sobrepujado por Fortitude; Prejudicado, Desabilitado, Incapacitado) • 2 pontos por graduação ◙ CAPTURE WEAPON
    let captureWeapon: Affliction = PowerBuilder.createAffliction('Arma de Captura', 2, 1, 'Fortitude', 'Fortitude', 'Prejudicado', 'Desabilitado', 'Incapacitado');
    captureWeapon.descriptionElement = <>
        <p>Uma arma não-letal de longo alcance designada para desabilitar e incapacitar os oponentes sem feri-los. Uma arma de captura pode ser de dardos tranquilizantes, gás atordoante, um teaser, uma rede ou uma arma similar. Veja como amostra os poderes Armadilha, Pasmar e Sono no Capítulo 6 do Manual Mutantes & Malfeitores para exemplos adicionais.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição à Distância (Resistido e Sobrepujado por Fortitude; Prejudicado, Desabilitado, Incapacitado) • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(captureWeapon);

    // Aumento de Força: Força Aumentada • 2 pontos por graduação ◙ STRENGTH ENHANCEMENT
    let strengthEnhancement: EnhancedTrait = PowerBuilder.createEnhancedTrait('Aumento de Força', new TraitEnhancement(1001, 'Força', 1));
    strengthEnhancement.descriptionElement = <>
        <p>Sua armadura tem um exoesqueleto, campo de energia ou algum sistema similar que aumenta sua força física, ampliando magnificamente sua força normal. Geralmente, esse Aumento de Força afeta todos os aspectos da sua graduação de Força, embora algumas armaduras tenham suas graduações limitadas a aplicações de Força lentas e sustentadas, essencialmente Limitadas ao modificador de Capacidade de Carga (veja poder Levantamento de Carga). Uma armadura massivamente grande pode prover as graduações de Crescimento, Permanente e Inata, ao invés de (ou além da) adição a Aumento de Força.</p>
        <p className="power_effects__description"><span>Efeito:</span> Força Aumentada • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(strengthEnhancement);

    // Disparo: Dano à Distância • 2 pontos por graduação ◙ BLASTER
    let blaster: Damage = PowerBuilder.createDamage('Disparo', 2);
    blaster.descriptionElement = <>
        <p>O tipo mais básico de arma para armadura: um ataque direto de longo alcance. O ataque pode se originar das manoplas ou braçadeiras da armadura, células de energia nos ombros, até mesmo da placa peitoral ou capacete, dependendo dos descritores. Por exemplo, um “disparo” pode ser de diferentes tipos de energia ou mesmo ter projéteis físicos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano À Distância • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(blaster);

    // Metralhadora: Dano à Distância, Multiataque • 3 pontos por graduação ◙ MACHINE-GUN
    let machineGun: Damage = PowerBuilder.createDamage('Metralhadora', 2);
    machineGun.extras.push(ModFactory.createMultiattack());
    machineGun.descriptionElement = <>
        <p>Essa arma é um repetidor automático do ataque de disparo (veja Disparo): pode ser uma metralhadora convencional ou canhão automático atirando projéteis sólidos (ou balas de borracha), ou uma arma de pulsos energéticos, dependendo dos descritores.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano à Distância, Multiataque • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(machineGun);

    // Micromísseis: Dano à Distância, Área (Explosão) • 3 pontos por graduação ◙ MICRO-MISSILES
    let microMissiles: Damage = PowerBuilder.createDamage('Micromísseis', 2);
    microMissiles.extras.push(ModFactory.createArea(1, 'Explosão'));
    microMissiles.descriptionElement = <>
        <p>Sua armadura pode disparar micromísseis explosivos de um lançador montado em um de seus braços, ombros ou peito. Apesar do efeito padrão desta arma ser Dano, veja a seção Granadas e Explosivos no Capítulo 7 do Manual Mutantes & Malfeitores para alguns Efeitos Alternativos potenciais.</p>
        <p>Um micromíssil deve ter graduações parciais em Área de Explosão para três “camadas” de Dano: Dano total ao alvo de um teste de ataque bem sucedido, Dano de Área de Explosão para alvos próximos do raio de explosão, e metade do Dano de Área de Explosão para alvos no raio de explosão que obtiveram um teste bem sucedido de Esquiva.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano à Distância, Área Explosão • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(microMissiles);

    // Míssil Teleguiado: Dano à Distância, Teleguiado 2 Ligado aos Sentidos 1 (Infravisão) • 3 pontos + 2 pontos por graduação ◙ HOMING MISSILES
    let homingMissilesDamage: Damage = PowerBuilder.createDamage('Míssil', 2);
    homingMissilesDamage.flats.push(ModFactory.createHoming(2));
    let homingMissileSensor: PowerOptions = PowerBuilder.createSenses('Infravisão', OptionsFactory.sensesInfravision());

    let homingMissile: MultiplePowers = PowerBuilder.createMultiplePowers('Míssil Teleguiado', homingMissileSensor, homingMissilesDamage);
    homingMissile.descriptionElement = <>
        <p>Você lança um micromíssil com um sistema direcional abordo, permitindo-o travar em um alvo e rastreá-lo. Por definição padrão o míssil teleguiado é termo ativado, rastreando seu alvo por suas emissões de calor, mas você pode substituí-lo por outro Efeito Sensorial que valha um ponto (ou gaste pontos adicionais para um efeito sensorial de maior graduação).</p>
        <p><b>Observação:</b> O poder estava incorreto ao colocar, em sua definição original, Dano Ligado À Sentidos, uma vez que os dois não tem o mesmo alcance. Foi reestruturado para estarem apenas juntos com "Múltiplos Poderes".</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano à Distância, Teleguiado 2, e Sentidos 1 (Infravisão) • <span>5 pontos + 2 pontos por graduação em Dano</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(homingMissile);

    // Choque de Superfície: Aflição (Resistido e Sobrepujado por Fortitude; Tonto, Atordoado, Incapacitado), Reação (quando tocado) • 4 pontos por graduação ◙ SURFACE SHOCK
    let surfaceChockStun: Affliction = PowerBuilder.createAffliction('Choque de Superfície • Atordoante', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    surfaceChockStun.extras.push(ModFactory.createReaction('Ao ser tocado'));
    modifiersTreatment(surfaceChockStun, ...surfaceChockStun.extras);
    surfaceChockStun.descriptionElement = <>
        <p>Você eletrifica a superfície exterior da sua armadura de tal forma que qualquer um que a tocar leva um terrível choque, bom para fugir de agarrões e gangues de capangas.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Resistido e Sobrepujado por Fortitude; Tonto, Atordoado, Incapacitado), Reação (quando tocado) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(surfaceChockStun);

    // Superfície Eletrificada: Dano, Reação (quando tocada) • 4 pontos por graduação ◙ SURFACE SHOKE
    let surfaceChockDMG: Damage = PowerBuilder.createDamage('Choque de Superfície • Letal');
    surfaceChockDMG.extras.push(ModFactory.createReaction('Ao ser tocado'));
    modifiersTreatment(surfaceChockDMG, ...surfaceChockDMG.extras);
    surfaceChockDMG.descriptionElement = <>
        <p>Você eletrifica a superfície exterior da sua armadura de tal forma que qualquer um que a tocar leva um terrível choque, bom para fugir de agarrões e gangues de capangas.</p>
        <p>Efeitos Alternativos desse poder podem incluir voltagem o suficiente para dar Dano ou uma versão usando outro meio, tal como superaquecer ou congelar a superfície da armadura.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano, Reação (quando tocado) • <span>4 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(surfaceChockDMG);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Armadura: Proteção • 1 ponto por graduação ◙ ARMOR
    let armor: Power = PowerBuilder.createProtection('Armadura');
    armor.descriptionElement = <>
        <p>O poder mais básico de armadura é tal qual seu nome diz: proteção contra fontes externas de dano e ferimentos. Alguns trajes de batalha são reforçados, ignorando completamente ataques menores, representados por graduações no modificador Impenetrável.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(armor);

    // Campo de Força: Proteção • 1 ponto por graduação ◙ FORCE FIELD
    let forceField: Power = PowerBuilder.createProtection('Campo de Força');
    forceField.descriptionElement = <>
        <p>Ao invés de uma placa de armadura ou outros materiais protetivos similares, trajes de batalha podem proteger o usuário gerando um poderoso campo de força. Descritores variam entre eletromagnético, mágico ou mesmo cósmico.</p>
        <p>Para alguns trajes o campo de força tem duração efetiva permanente: enquanto a armadura for usada e operacional, suas defesas estão “de pé”. Outras podem ter campos de força com duração contínua ou sustentada de mutabilidade maior (façanhas utilizáveis), mas também estão sujeitas a serem desligadas sob circunstâncias em que os efeitos não podem ser mantidos. Note que um campo de força permanente pode ter o modificador Perceptível (se o campo brilhar intensamente, por exemplo), enquanto os campos não-permanentes são perceptíveis como padrão.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(forceField);

    // Escudo Mental: Vontade Aumentada, Impenetrável, Limitada a Efeito Mental • 1 ponto por graduação ◙ MIND SHIELD
    let mindShield: EnhancedTrait = PowerBuilder.createEnhancedTrait('Escudo Mental', new TraitEnhancement(2005, 'Vontade', 1));
    mindShield.extras.push(ModFactory.createImpervious());
    mindShield.flaws.push(ModFactory.createLimited(1, 'Limitado a Efeitos Mentais'));
    mindShield.descriptionElement = <>
        <p>Sua armadura é sintonizada para ajudá-lo a resistir a ataques mentais (geralmente efeitos resistidos de Vontade com um descritor mental, psiônico ou psíquico; veja a seção de Poderes Mentais).</p>
        <p className="power_effects__description"><span>Efeito:</span> Vontade Aumentada, Impenetrável, Limitada a Efeito Mental • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(mindShield);

    // Escudo Mental: Imunidade 5 (um poder mental, como controle mental psíquico) ou Imunidade 10 (todos os poderes mentais ou psíquicos) • 5 ou 10 pontos ◙ MIND SHIELD
    let mindShieldImmunityPartial: PowerOptions = PowerBuilder.createImmunity('Escudo Mental • Um Poder', OptionsFactory.immunityCustom(5, 'Descreva um poder mental...'));
    mindShieldImmunityPartial.descriptionElement = <>
        <p>Alternativamente, os sistemas da armadura podem bloquear algum efeito mental específico, ou influências mentais em geral. Se sua armadura só filtrar parcialmente tais efeitos, Limite a Imunidade a metade do efeito.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 5 (Um poder Mental, como controle mental psíquico) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(mindShieldImmunityPartial);

    let mindShieldImmunityTotal: PowerOptions = PowerBuilder.createImmunity('Escudo Mental • Total', OptionsFactory.immunityCommonDescriptor('Poderes Mentais/Psíquicos'));
    mindShieldImmunityTotal.descriptionElement = <>
        <p>Alternativamente, os sistemas da armadura podem bloquear algum efeito mental específico, ou influências mentais em geral. Se sua armadura só filtrar parcialmente tais efeitos, Limite a Imunidade a metade do efeito.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 10 (Todos feitos mentais/psíquicos) • <span>10 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(mindShieldImmunityTotal);

    // Escudo Sensorial: Imunidade 5 (Efeitos de Aflição Sensorial) • 5 pontos por graduação ◙ SENSORY SHIELD
    let sensoryShield: PowerOptions = PowerBuilder.createImmunity('Escudo Sensorial', OptionsFactory.immunitySensorialEffects());
    sensoryShield.descriptionElement = <>
        <p>Filtros e abafadores em sua armadura, particularmente no capacete ou placa de rosto, são feitos para proteger seus sentidos da sobrecarga devido a estímulos externos. Isso permite que você ignore coisas como luz cegante, ruídos ensurdecedores, odores nauseantes e assim por diante.</p>
        <p>Se a sua armadura só filtra parcialmente esses efeitos, Limite a Imunidade a metade do efeito (mudando o custo para 3 pontos).</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 5 (Efeitos de Aflição Sensorial) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(sensoryShield);

    // Sistema de Suporte de Vida: Imunidade 10 (Suporte Vital) • 10 pontos ◙ LIFE SUPPORT SYSTEM
    let lifeSupportSystem: PowerOptions = PowerBuilder.createImmunity('Sistema de Suporte de Vida', OptionsFactory.immunityLifeSupport());
    lifeSupportSystem.descriptionElement = <>
        <p>O poder defensivo mais comum para armaduras além de proteção física é algum tipo de sistema de suporte vital ou isolamento hermético, permitindo que o usuário da armadura a opere em, virtualmente, qualquer ambiente hostil. Alguns trajes de batalha são customizados para ambientes particulares como, aquático, ártico, ou espaço profundo, com graduações menores de Imunidade.</p>
        <p>O mestre pode requerer uma graduação menor de Imunidade, ou permitir uma Peculiaridade (faltando algumas Imunidades, -1 para cada ponto) para o Sistema de Suporte de Vida que não cubra certas coisas como, o usuário da armadura ainda precisar descansar ou não resistir à doenças e venenos que consigam penetrar no escudo exterior da armadura.</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 10 (Suporte Vital) • <span>10 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(lifeSupportSystem);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Escavar: Escavação • 1 ponto por graduação ◙ TUNNELING
    let tunneling: Power = PowerBuilder.createBurrowing('Escavar');
    tunneling.descriptionElement = <>
        <p>A armadura é feita para a exploração subterrânea e deve ter a habilidade de escavar um túnel através do solo e do leito de rochas, usando brocas embutidas, lasers de escavação ou dispositivos similares. Talvez o traje inteiro se torne uma “máquina de escavação” do tipo que “voa” através da terra e rocha sólida!</p>
        <p className='power_effects__description'><span>Efeito:</span> Imunidade 10 (Suporte Vital) • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(tunneling);

    // Extensor de Membros: Alongamento • 1 ponto por graduação ◙ LIMB EXTENDERS
    let limbExtenders: Power = PowerBuilder.createElongation('Extensor de Membros');
    limbExtenders.descriptionElement = <>
        <p>Os braços e pernas da sua armadura podem esticar-se, estendendo em muitas vezes seu comprimento normal, de forma controlada remotamente por você. Isso permite que você se eleve como se estivesse com pernas de pau ou use a extensão dos braços para agarrar algo ou atacar.</p>
        <p className='power_effects__description'><span>Efeito:</span> Alongamento • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(limbExtenders);

    // Patins: Velocidade • 1 ponto por graduação ◙ SKATES
    let skates: Power = PowerBuilder.createSpeed('Patins');
    skates.descriptionElement = <>
        <p>Rodinhas de patins (ou patins in line) saem das botas da sua armadura ao seu comando, permitindo que você deslize pelo chão. Seus patins podem até mesmo conter foguetes, permitindo que você se mova realmente rápido! Patins não-motorizados devem ser limitados a Velocidade por volta de 3, enquanto os patins movidos a foguetes ou magnéticos podem ter até graduação 7 ou 8!</p>
        <p className='power_effects__description'><span>Efeito:</span> Velocidade • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(skates);

    // Pernas Hidráulicas: Saltar • 1 ponto por graduação ◙ LEG HYDRAULICS
    let legHydraulics: Power = PowerBuilder.createLeaping('Pernas Hidráulicas');
    legHydraulics.descriptionElement = <>
        <p>Poderosos dispositivos hidráulicos ou um outro sistema que fortalece a parte de baixo da sua armadura aumentam bastante sua habilidade de salto, permitindo-lhe saltar grandes distâncias.</p>
        <p className='power_effects__description'><span>Efeito:</span> Salto • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(legHydraulics);

    // Propulsores: Voo • 2 pontos por graduação ◙ THRUSTERS
    let thrusters: Power = PowerBuilder.createFlight('Propulsores');
    thrusters.descriptionElement = <>
        <p>O efeito de movimento mais comum de trajes de batalha envolve foguetes ou outros propulsores, permitindo ao usuário voar. Alguns tipos de armadura podem até mesmo ter sistema antigravidade mais sofisticados ou capacidades de voo mágicas. Essas devem ter uma graduação no modificador Sutil, sendo praticamente silenciosas quando em uso.</p>
        <p className='power_effects__description'><span>Efeito:</span> Voo • <span>2 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(thrusters);

    // Turbinas Aquáticas: Natação • 1 ponto por graduação ◙ AQUATIC TURBINES
    let aquaticTurbines: Power = PowerBuilder.createSwimming('Turbinas Aquáticas');
    aquaticTurbines.descriptionElement = <>
        <p>Turbinas poderosas se projetam de sua armadura para propeli-lo sob a água.</p>
        <p className='power_effects__description'><span>Efeito:</span> Natação • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(aquaticTurbines);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILIDADES
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Computador de Combate: Vantagens Aumentadas (escolha entre Avaliação, Ataque corpo a corpo, Inimigo Favorito (previamente avaliado), Iniciativa Aprimorada, Ataque à Distância e Esquiva Fabulosa) além de Defesa Aumentada (Esquiva e Aparar) • 1 ponto por graduação de Vantagens Aumentadas + 1 ponto por cada graduação em Esquiva e Aparar Aumentados ◙ COMBAT COMPUTER
    let combatComputer: EnhancedTrait = PowerBuilder.createEnhancedTrait('Computador de Combate', new TraitEnhancement(2001, 'Esquiva', 1), new TraitEnhancement(2002, 'Aparar', 1));
    combatComputer.enhancedAdvantages.push(
        AdvFactory.createAssessement(),
        AdvFactory.createRangedAttack(),
        AdvFactory.createCloseCombat(), 
        AdvFactory.createImprovedInitiative(),
        AdvFactory.createUncannyDodge()
    );
    combatComputer.descriptionElement = <>
        <p>O sistema de computador na sua armadura analisa as situações de combate e as ameaças potenciais, oferecendo uma variedade de opções, até mesmo exercendo uma influência sutil sobre seus movimentos e ações para lidar com situações inesperadas mais rápido do que o normal.</p>
        <p className='power_effects__description'><span>Efeito:</span> Vantagens Aumentadas (escolha entre Avaliação, Ataque corpo a corpo, Inimigo Favorito (previamente avaliado), Iniciativa Aprimorada, Ataque à Distância e Esquiva Fabulosa) além de Defesa Aumentada (Esquiva e Aparar) • <span>1 ponto por graduação de Vantagens Aumentadas + 1 ponto por cada graduação em Esquiva e Aparar Aumentados</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(combatComputer);

    // Sensores: Sentidos • 1 ponto por graduação ◙ SENSORS
    let sensors: PowerOptions = PowerBuilder.createSenses('Sensores');
    sensors.descriptionElement = <>
        <p>Trajes de batalha muitas vezes dispositivos sensores que alimentam telas no visor da armadura ou capacete. Visores para pouca luz e visão-noturna são particularmente comuns, mas virtualmente quaisquer efeitos sensoriais com o descritor adequado podem ser incluídos no pacote de sensores do traje de batalha.</p>
        <p className='power_effects__description'><span>Efeito:</span> Sensores • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;
    powerList.push(sensors);

    // Sistema de Comunicação: Comunicação por Rádio • 5 pontos por graduação ◙ COMMUNICATION SYSTEM    
    let communicationSystem: Power = PowerBuilder.createCommunication('Sistema de Comunicação', 1, 'Rádio');
    communicationSystem.descriptionElement = <>
        <p>Sua armadura possui um sistema de comunicação, permitindo que se comunique, geralmente por um link de rádio ou celular, com o alcance máximo e efeito determinado por sua graduação. Para Sistemas de Comunicação ocultada ou criptografada aplica-se o modificador Sutil. Esse sistema é poderoso e autocontido;para ter a habilidade simples de acessar comunicações de rádio ou celular, adicione a Característica apropriada (celular ou rádio).</p>
        <p className='power_effects__description'><span>Efeito:</span> Comunicação por Rádio • <span>5 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes Blindados.</p>
    </>;

    return powerList;
}