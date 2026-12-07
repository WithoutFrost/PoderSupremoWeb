import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, StrengthEffect, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _speedPowerProfile: Power[] = speedPowerProfile();

export function speedPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVA
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Ataque Furação: Dano baseado em Força Área Explosão, Seletivo • 2 pontos por graduação até a graduação de Força, 3 pontos por graduação Adicional
    let whirlwindAttack: Damage = PowerBuilder.createDamage('Ataque Furacão', 1, 1, true);
    whirlwindAttack.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createSelective());
    whirlwindAttack.descriptionElement = <>
    <p>Você está em toda parte no campo de batalha ao mesmo tempo, atacando à vontade contra vários oponentes, enfrentando grupos inteiros por si mesmo.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força Área Explosão, Seletivo • <span>2 pontos por graduação até a graduação de Força, 3 pontos por graduação Adicional</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(whirlwindAttack);
    
    // Ataque Rápido: Dano Baseado em Força Multi-Ataque • 1 ponto por graduação até a graduação de Força, 2 pontos por graduação adicional
    let rapidStrike: Damage = PowerBuilder.createDamage('Ataque Rápido', 1, 1, true);
    rapidStrike.extras.push(ModFactory.createMultiattack());
    rapidStrike.descriptionElement = <>
    <p>Você pode lançar múltiplos ataques em um tempo que a maioria das pessoas leva para fazer um.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano Baseado em Força Multi-Ataque • <span>1 ponto por graduação até graduação de Força, 2 pontos por graduação adicional</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    
    // Bomba Sônica: Aflição (Resistido e Superado por Fortitude; Tonto, Atordoado, Incapacitado) • 1 ponto por graduação
    let sonicBoom: Affliction = PowerBuilder.createAffliction('Bomba Sônica', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    sonicBoom.descriptionElement = <>
    <p>Um ataque enganosamente simples: você estala seus dedos a uma velocidade supersônica, criando um micro boom sônico capaz de atordoar momentaneamente ou mesmo incapacitar um alvo a curta distância.</p>
    <p>Um velocista com este poder e a vantagem Ação em Movimento também pode criar um boom sônico ao passar por um alvo em alta velocidade, talvez até mesmo adicionando o modificador de área de explosão ao poder.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição (Resistido e Superado por Fortitude; Tonto, Atordoado, Incapacitado) • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(sonicBoom);
    
    // Desarme Relâmpago: Desarme Baseado em Força em Área Explosão, Seletivo • 2 pontos por graduação (graduação máxima igual a Força).
    let lightingDisarm: StrengthEffect = PowerBuilder.createStrengthEffects('Desarme Relâmpago');
    lightingDisarm.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createSelective());
    lightingDisarm.descriptionElement = <>
    <p>Num momento você está cercado por pessoas com armas, no outro, você está cercado por adversários assustados, se perguntando como todas as armas deles acabaram em uma pilha a seus pés!</p>
    <p className="power_effects__description"><span>Efeito:</span> Desarme em Área Explosão, Seletivo • <span>2 pontos por graduação (até graduação máxima igual a Força)</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(lightingDisarm);
    
    // Impacto: Aflição Área Linha Reação (quando movendo-se em alta velocidade) (Resistido por Esquiva; Tonto, Caído), Recuperação Instantânea, Grau Limitado • 3 ponto por graduação
    let flatteningWake: Affliction = PowerBuilder.createAffliction('Impacto', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Caído');
    flatteningWake.extras.push(ModFactory.createReaction('Quando movendo-se em alta velocidade'), ModFactory.createArea(1, 'Linha'));
    flatteningWake.flaws.push(ModFactory.createInstantRecovery(), ModFactory.createLimitedDegree());
    flatteningWake.descriptionElement = <>
    <p>Ao dar investida em uma área em alta velocidade, você pode derrubar as pessoas como pinos de boliche, tornando muito mais fácil para você ou seus aliados varrê-los.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição Área Linha Reação (quando movendo-se em alta velocidade) (Resistido por Esquiva; Tonto, Caído), Recuperação Instantânea, Grau Limitado • <span>3 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(flatteningWake);
    
    // Super Soco Sônico: Dano Baseado em Força (Impulso) • 1 ponto por graduação
    let superSonicPunch: Damage = PowerBuilder.createDamage('Soco Super Sônico', 1, 1, true);
    superSonicPunch.descriptionElement = <>
    <p>Você coloca muita força em seu murro, permitindo que você acerte um adversário como um trem de carga!</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força (Impulso) • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(superSonicPunch);
    
    // Vácuo: Aflição Área Explosão (Resistido e Superado por Fortitude; Fadigado, Exausto, Incapacitado), Concentração, Cumulativa • 4 pontos por graduação
    let vacuum: Affliction = PowerBuilder.createAffliction('Vácuo', 1, 1, 'Fortitude', 'Fortitude', 'Fadigado', 'Exausto', 'Incapacitado');
    vacuum.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createIncreasedDuration(), ModFactory.createCumulative());
    vacuum.descriptionElement = <>
    <p>Movendo-se em supervelocidade, você provoca um redemoinho que tira todo o ar de uma área, fazendo com que os alvos sufoquem.</p>
    <p className="power_effects__description"><span>Efeito:</span> Aflição Área Explosão (Resistido e Superado por Fortitude; Fadigado, Exausto, Incapacitado), Concentração, Cumulativa • <span>4 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(vacuum);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Defesa Rápida: Esquiva Aumentada, Aparar Aumentado • 1 ponto por graduação de Defesa Aumentada, 2 pontos por graduação de ambos
    let fastDefense: EnhancedTrait = PowerBuilder.createEnhancedTrait('Defesa Rápida', new TraitEnhancement(2001, 'Esquiva', 1), new TraitEnhancement(2002, 'Aparar', 1));
    fastDefense.descriptionElement = <>
    <p>Seu poder aumenta seu tempo de reação, permitindo que você se desvie e escape mais facilmente dos ataques.</p>
    <p className="power_effects__description"><span>Efeito:</span> Esquiva Aumentada, Aparar Aumentado • <span>2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(fastDefense);
    
    // Fases Vibracionais • Incorpóreo: Intangível 4 (Incorpóreo) • 20 pontos
    let vibrationalPhasingInsubstantial: Power = PowerBuilder.createInsubstantial('Fases Vibracionais • Incorpóreo', 4);
    vibrationalPhasingInsubstantial.descriptionElement = <>
    <p>Ao vibrar suas moléculas, você pode sair de fase com a matéria comum, passando por ela como um fantasma. Isto é especialmente útil para os velocistas capazes de correr a velocidades onde uma colisão com um objeto sólido seria devastadora, e permite que você tome caminhos retos através de obstáculos em vez de ter que contorná-los.</p>
    <p className="power_effects__description"><span>Efeito:</span> Intangibilidade 4 (Incorpóreo) • <span>20 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(vibrationalPhasingInsubstantial);
    
    // Fases Vibracionais • Permear: Movimento 3 (Permear 3) • 6 pontos
    let vibrationalPhasingPermeate: PowerOptions = PowerBuilder.createMovement('Fases Vibracionais • Permear', OptionsFactory.movementPermeate(3));
    vibrationalPhasingPermeate.descriptionElement = <>
    <p>Ao vibrar suas moléculas, você pode sair de fase com a matéria comum, passando por ela como um fantasma. Isto é especialmente útil para os velocistas capazes de correr a velocidades onde uma colisão com um objeto sólido seria devastadora, e permite que você tome caminhos retos através de obstáculos em vez de ter que contorná-los.</p>
    <p>Se você só for capaz de vibrar para passar por obstáculos enquanto se move em alta velocidade, em vez de se tornar incorpóreo à vontade para evitar ataques e tal, use a seguinte versão (mais barata):</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 3 (Permear 3) • <span>6 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(vibrationalPhasingPermeate);
    
    // Ignorar o Atrito: Imunidade 5 (efeitos de agarrar e aprisionar) • 5 pontos
    let frictionless: PowerOptions = PowerBuilder.createImmunity('Ignorar Atrito', OptionsFactory.immunityEntanglement());
    frictionless.descriptionElement = <>
    <p>Ainda mais do que apenas a imunidade básica aos efeitos de atrito de se mover em altas velocidades (veja Características), você é imune a todos os efeitos que dependem do atrito, incluindo agarrar e vários tipos de amarrações; você escorrega deles facilmente, desde que haja algum meio de fazer isso.</p>
    <p className="power_effects__description"><span>Efeito:</span> Imunidade 5 (Efeitos de aprisionamento) • <span>5 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(frictionless);
    
    // ************************************************************
    // Intocável: Imunidade 80 (Ataques baseados em Esquiva e Aparar), Concentração, Limitado (não contra ataques surpresa ou efeitos de área suficientemente grandes; Reação (quando alvo de um ataque) na Velocidade 1 • 30 pontos + 3 pontos por graduação adicional de Reação em Velocidade
    let attackImmunity: PowerOptions = PowerBuilder.createImmunity('Intocável', OptionsFactory.immunityCustom(80, 'Ataques baseados em Esquiva e Aparar'));
    attackImmunity.extras.push(ModFactory.createSustained());
    attackImmunity.flaws.push(ModFactory.createConcentrationFlaw(), ModFactory.createLimited(1, 'Não contra ataques surpresa ou efeitos em área suficientemente grandes'));
    
    let reactionSpeed: Power = PowerBuilder.createTeleport("Corrida de Fuga");
    reactionSpeed.flats.push(ModFactory.createTrigger(1, 'Quando alvo de um ataque'));
    reactionSpeed.flaws.push(ModFactory.createLimited(1, 'Limitado a lugares que pode alcançar fisicamente'));
    
    let untouchable: MultiplePowers = PowerBuilder.createMultiplePowers('Intocável', attackImmunity, reactionSpeed);
    untouchable.descriptionElement = <>
    <p>Você reage tão rápido que, quando vai na defensiva (tomando sua ação padrão a cada rodada para “se concentrar”), você é praticamente intocável: quando percebe um ataque, você pode se mover instantaneamente para outro lugar. Somente os ataques que o pegam de surpresa, ou que não podem ser evitados por Esquiva ou Aparar, têm uma chance de afetar você. Um efeito de área suficientemente grande também pode fazer isso, se sua Velocidade é insuficiente para tirá-lo completamente da área de destino (Difícil, exceto para efeitos de grandes áreas).</p>
    <p><b>Observação:</b> O poder original utilizava "Velocidade com Reação", mas essa configuração não é possível dado que Velocidade não movimenta o personagem, apenas permite que o personagem, ao se deslocar, vá mais rápido.</p>
    <p className="power_effects__description"><span>Efeito:</span> Imunidade 80 (Ataques baseados em Esquiva e Aparar), Concentração, Limitado (não contra ataques surpresa ou efeitos de área suficientemente grandes; Teleporte 1 (Gatilho [quando atacado], Limitado a Locais que pode alcançar fisicamente) • <span>27 pontos + 3 pontos pela primeira graduação de Teleporte, +1 ponto por graduação adicional de Teleporte</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(untouchable);
    // ************************************************************
    
    // Rebater: Deflexão, Redirecionar, Limitado a Projéteis • 1 ponto por graduação
    let throwback: Power = PowerBuilder.createDeflection('Rebater');
    throwback.extras.push(ModFactory.createDeflectionReflection());
    throwback.flaws.push(ModFactory.createLimited(1, 'Limitado a Projéteis'));
    throwback.descriptionElement = <>
    <p>Quando você defende, pode reagir com rapidez suficiente para pegar um projétil que chega — mesmo uma bala — e lançá-lo de volta ao atacante na mesma velocidade. O alcance da força permite interceptar ataques contra outros dentro de seu alcance. Se você puder lançar o ataque em qualquer alvo, em vez de apenas voltar ao atacante, aplique o modificador Redirecionar, aumentando o custo em 1 ponto por graduação.</p>
    <p className="power_effects__description"><span>Efeito:</span> Deflexão, Redirecionar, Limitado a Projéteis • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(throwback);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Correr Sobre a Água: Movimento 1 (Andar na Água), Limitado a enquanto se movendo • 1 ponto
    let runOnWater: PowerOptions = PowerBuilder.createMovement('Correr Sobre a Água', OptionsFactory.movementWalkOnWater());
    runOnWater.flaws.push(ModFactory.createLimited(1, 'Limitado enquanto em movimento'));
    runOnWater.descriptionElement = <>
    <p>Você se move rápido o suficiente para que seus pés sejam como pedras saltando pela superfície de um lago, permitindo que você corra através da superfície da água sem quebrar a tensão superficial o suficiente para afundar.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Andar na Água), Limitado a enquanto se movendo • <span>1 ponto</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(runOnWater);
    
    // Correr Subindo Paredes: Movimento 1 (Escalar Paredes), Limitado a quando se movimento • 1 ponto
    let runUpWalls: PowerOptions = PowerBuilder.createMovement('Correr Subindo Paredes', OptionsFactory.movementWalkOnWalls());
    runUpWalls.flaws.push(ModFactory.createLimited(1, 'Limitado enquanto em movimento'));
    runUpWalls.descriptionElement = <>
    <p>Você pode correr rápido o suficiente para desafiar a gravidade em curtas distâncias, permitindo que você corra pelos lados das superfícies, mal diminuindo a velocidade.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Escalar Paredes), Limitado a enquanto se movendo • <span>1 ponto</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(runUpWalls);
    
    // Corrida Veloz: Velocidade • 1 ponto por graduação
    let runningSpeed: Power = PowerBuilder.createSpeed('Corrida Veloz');
    runningSpeed.descriptionElement = <>
    <p>Um dos principais poderes velozes, você tem uma velocidade de corrida considerável. Em graduações baixas, você é tão rápido quanto um animal terrestre rápido (como um cavalo ou uma chita), enquanto em graduações altas, você é mais rápido que até mesmo a aeronave mais rápida!</p>
    <p>Note que este poder é estritamente a velocidade de movimento linear, a fim de realizar tarefas (que não se movam de um lugar para outro) mais rapidamente, veja o poder de ação rápida. A combinação dos dois permite fazer coisas como procurar um edifício inteiro: mover-se a grande velocidade e também abrir, fechar e procurar rapidamente por esconderijos.</p>
    <p className="power_effects__description"><span>Efeito:</span> Velocidade • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(runningSpeed);
    
    // Voo Veloz: Voo • 2 pontos por graduação
    let flightSpeed: Power = PowerBuilder.createFlight();
    flightSpeed.descriptionElement = <>
    <p>Um dos principais poderes velozes, você tem uma velocidade de corrida considerável. Em graduações baixas, você é tão rápido quanto um animal terrestre rápido (como um cavalo ou uma chita), enquanto em graduações altas, você é mais rápido que até mesmo a aeronave mais rápida!</p>
    <p>Note que este poder é estritamente a velocidade de movimento linear, a fim de realizar tarefas (que não se movam de um lugar para outro) mais rapidamente, veja o poder de ação rápida. A combinação dos dois permite fazer coisas como procurar um edifício inteiro: mover-se a grande velocidade e também abrir, fechar e procurar rapidamente por esconderijos.</p>
    <p>Alguns velocistas têm alta velocidade de voo em vez de velocidade de solo, substituindo Voo por Velocidade.</p>
    <p className="power_effects__description"><span>Efeito:</span> Voo • <span>2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(flightSpeed);
    
    // Freio Aéreo: Movimento 1 (Queda Segura) • 2 pontos
    let airBreaks: PowerOptions = PowerBuilder.createMovement('Freio Aéreo', OptionsFactory.movementSlowFall()); // Renomear SlowFall para SafeFall.
    airBreaks.descriptionElement = <>
    <p>Agitar o ar com as mãos em super velocidade eleva uma corrente de ar suficientemente forte para fornecer uma “almofada” de ar para retardar sua queda e permitir que você pouse com segurança.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Queda Segura) • <span>2 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(airBreaks);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILITÁRIOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Almofada de Ar: Movimento 1 (Queda Segura), Afeta Outros, Área Explosão • 3 pontos
    let airCushion: PowerOptions = PowerBuilder.createMovement('Almofada de Ar', OptionsFactory.movementSlowFall());
    airCushion.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createAffectsOthersOnly());
    modifiersTreatment(airCushion, ...airCushion.extras);
    airCushion.descriptionElement = <>
    <p>Muitos velocistas também desenvolvem a capacidade de preparar almofadas de ar para outras pessoas, pegando-as em uma poderosa corrente de ar como uma “rede” de ar comprimido.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Queda Segura), Afeta Apenas Outros, Área Explosão • <span>3 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(airCushion);
    
    // Perfuração Giratória: Escavação • 1 ponto por graduação
    let spinningDrill: Power = PowerBuilder.createBurrowing();
    spinningDrill.descriptionElement = <>
    <p>Ao girar rapidamente no lugar, você se torna como uma broca humana, capaz de perfurar a terra ou mesmo através de materiais mais duros (usando sua velocidade e taxa vibratória como uma broca real). Você pode até mesmo mudar de direção à medida que perfura para baixo, movendo-se através da terra como uma perfuratriz.</p>
    <p className="power_effects__description"><span>Efeito:</span> Escavação • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    
    // Salto em Corrida: Salto, Peculiaridade (Requer uma largada de corrida, –1 ponto) • 1 ponto por 2 graduações, que +1 ponto por graduação
    let runningJump: Power = PowerBuilder.createLeaping();
    runningJump.flats.push(ModFactory.createQuirk(1, 'Requer uma largada de corrida'));
    runningJump.descriptionElement = <>
    <p>Você aproveita o impulso considerável de seu movimento para se atirar pelo ar como uma catapulta.</p>
    <p className="power_effects__description"><span>Efeito:</span> Salto, Peculiaridade (Requer uma largada de corrida) • <span>1 ponto por 2 graduações, 1 ponto por graduações depois da primeira</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(runningJump);
    
    // Velocidade Compartilhada: Velocidade com Afeta Outros • 1 ponto por graduação
    let sharedSpeed: Power = PowerBuilder.createSpeed('Velocidade Compartilhada');
    sharedSpeed.extras.push(ModFactory.createAffectsOthersOnly());
    modifiersTreatment(sharedSpeed, ...sharedSpeed.extras);
    sharedSpeed.descriptionElement = <>
    <p>Você permite que outros se movimentem tão rápido quanto você. Alguns velocistas podem ter este modificador para poderes como Ação Rápida e Reflexos Relâmpago, bem como Velocidade de Corrida. Se você puder compartilhar a velocidade à distância, adicione o modificador Distância.</p>
    <p className="power_effects__description"><span>Efeito:</span> Velocidade, Afeta Apenas Outros • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(sharedSpeed);
    
    // Velocidade Super Temporal: Movimento 3 (Viagem Temporal) • 6 pontos
    let superTemporalSpeed: PowerOptions = PowerBuilder.createMovement('Velocidade Super Temporal', OptionsFactory.movementTimeTravel(3));
    superTemporalSpeed.descriptionElement = <>
    <p>Uma combinação de velocidade tremenda (embora possa não precisar ser mais de 88 milhas por hora...) e controle vibracional permite quebrar a “barreira do tempo” e viajar através do tempo. Como a Vibração Dimensional (anteriormente) os velocistas frequentemente descobrem este poder por acidente depois de serem empurrados aos seus limites em outras circunstâncias, tendo que replicá-lo como uma manobra de poder para retornar ao seu próprio tempo (depois de ter uma aventura ou duas em outros períodos de tempo).</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 3 (Viagem Temporal) • <span>6 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(superTemporalSpeed);
    
    // Vibração Dimensional: Movimento 2 (Viagem Dimensional, universos paralelos) • 4 pontos
    let dimensionalVibration: PowerOptions = PowerBuilder.createMovement('Vibração Dimensional', OptionsFactory.movementDimensional(2, 'Universos Paralelos'));
    dimensionalVibration.descriptionElement = <>
    <p>Combinando altas velocidades e mudanças em sua frequência vibratória molecular, você pode sair gradualmente desta dimensão completamente e entrar em outras. Muitos velocistas encontram este efeito como uma complicação de seus poderes em vez de uma habilidade que eles controlam, embora possam desenvolvê-lo como uma manobra regular de poder para voltar para casa.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 2 (Viagem Dimensional: Universos Paralelos) • <span>4 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(dimensionalVibration);
    
    // Ação Rápida: Rapidez • 1 ponto por graduação
    let fastAction: Power = PowerBuilder.createQuickness("Ação Rápida");
    fastAction.descriptionElement = <>
    <p>Em vez de pura velocidade linear, você age rápido, capaz de fazer as coisas mais rápido do que as pessoas comuns, talvez tão rápido que você possa realizar tarefas num piscar de olhos. Este é o segundo componente comum da super velocidade, e permite realizar uma variedade de truques, desde desmontar um carro de fuga sob um grupo de bandidos até reconstruir uma casa destruída em segundos.</p>
    <p>Note que a rapidez não aumenta a velocidade de movimento ao longo da distância, portanto, este poder é limitada a acompanhar a velocidade. Por exemplo, não se pode vasculhar uma cidade inteira com apenas graduações de Rapidez suficientes para cobrir o tempo, a menos que você também tenha a Velocidade para cobrir a distância. O mesmo com a busca em cada volume em uma vasta biblioteca. Por outro lado, você pode ler um livro surpreendentemente rápido, ou tenta todos os códigos possíveis de combinações em uma fechadura, ou montar (ou desmontar) uma máquina, e assim por diante.</p>
    <p className="power_effects__description"><span>Efeito:</span> Rapidez 1 • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(fastAction);
    
    // Aprendizado Veloz: Vantagem Aprimorada 1 (Sorte de Principiante) • 1 ponto por graduação
    let speedLearning: EnhancedTrait = PowerBuilder.createEnhancedTrait('Aprendizado Veloz');
    speedLearning.enhancedAdvantages.push(AdvFactory.createBegginersLuck());
    speedLearning.descriptionElement = <>
    <p>Você pode “decorar” em super velocidade, aprendendo instantaneamente como fazer algo. Entretanto, o conhecimento não “gruda”, de modo que você não retém a informação para mais de um uso da perícia.</p>
    <p className="power_effects__description"><span>Efeito:</span> Vantagem Aprimorada 1 (Sorte de Principiante) • <span>1 ponto</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(speedLearning);
    
    // Ciclone: Mover Objetos Área Explosão, Concentração, Efeito Colateral (movimento fino limitado e ventos fortes) • 1 por graduação
    let cyclone: Power = PowerBuilder.createMoveObjects('Ciclone');
    cyclone.extras.push(ModFactory.createArea(1, 'Explosão'));
    cyclone.flaws.push(ModFactory.createCustomFlawPerRank(1, 'Limitado a movimentação dos ventos com precisão e ventos fortes'), ModFactory.createConcentrationFlaw());
    cyclone.descriptionElement = <>
    <p>Agitando o ar em super velocidade, você cria um poderoso ciclone capaz de pegar e mover objetos para onde você os direciona. O efeito é relativamente bruto, capaz de mover coisas, mas nada bom para trabalhos delicados ou muito mais do que mover algo em algum lugar e depois colocá-lo para baixo com uma rajada final. Os ventos criados pelo ciclone também podem agitar a poeira e pequenos objetos soltos.</p>
    <p className="power_effects__description"><span>Efeito:</span> Mover Objetos Área Explosão, Concentração, Efeito Colateral, Falha Personalizada: Limitado a movimentação dos ventos com precisão e ventos fortes • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(cyclone);
    
    // Cura Acelerada: Regeneração • 1 ponto por graduação
    let fastHealing: Power = PowerBuilder.createRegeneration('Cura Acelerada');
    fastHealing.descriptionElement = <>
    <p>Seu metabolismo é tão rápido que você pode curar em apenas uma fração do tempo usual.</p>
    <p className="power_effects__description"><span>Efeito:</span> Regeneração • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(fastHealing);
    
    // Mais Rápido que o Olho: Camuflagem 4 (Visual), Limitado a enquanto se movendo • 4 pontos por graduação
    let quickerThanTheEye: PowerOptions = PowerBuilder.createConcealment('Mais Rápido do que os olhos', OptionsFactory.concealAllVisual());
    quickerThanTheEye.flaws.push(ModFactory.createLimited(1, 'Limitado enquanto em movimento'));
    quickerThanTheEye.descriptionElement = <>
    <p>Você se move em um borrão de movimento, quase impossível de se ver (apesar de outros com Rapidez ou Visão Rápida poderem ser capazes de contra-atacar este poder).</p>
    <p className="power_effects__description"><span>Efeito:</span> Camuflagem 4 (Visual), Limitado enquanto em movimento • <span>4 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(quickerThanTheEye);
    
    // Reflexo Relâmpago: Vantagem Aumentada (Iniciativa Aprimorada) • 1 ponto por graduação
    let lightingReflexes: EnhancedTrait = PowerBuilder.createEnhancedTrait('Reflexo Relâmpago');
    lightingReflexes.enhancedAdvantages.push(AdvFactory.createImprovedInitiative());
    lightingReflexes.descriptionElement = <>
    <p>Junto com o movimento e a ação rápida, o terceiro componente principal da super velocidade está reagindo rapidamente. Este poder melhora seu modificador de iniciativa, muitas vezes de tal forma que somente outros velocistas têm qualquer chance de lhe bater quando se trata de agir primeiro na ordem da iniciativa.</p>
    <p className="power_effects__description"><span>Efeito:</span> Vantagem Aumentada (Iniciativa Aprimorada) • <span>1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Velozes.</p>
    </>;
    powerList.push(lightingReflexes);
    
    return powerList;
}