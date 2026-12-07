import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerOptions, Summon, Variable } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";

export const _morphingPowerProfile: Power[] = morphingPowerProfile();

export function morphingPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Armas Naturais: Dano baseado em Força • 1 ponto por graduação
    let naturalWeapons: Damage = PowerBuilder.createDamage('Armas Naturais', 1, 1, true);
    naturalWeapons.descriptionElement = <>
        <p>Você transforma seus membros ou cabeça para adquirir armas naturais como unhas afiadas, garras, presas, pinças ou até mesmo mãos em forma de martelo ou lâmina. Especialmente as armas naturais afiadas ou duras também podem ter o modificador Penetrante.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(naturalWeapons);
    
    // Estilingue: Força Aumentada, Limitada a Arremessar • 1 ponto por graduação
    let slingshot: EnhancedTrait = PowerBuilder.createEnhancedTrait('Estilingue', new TraitEnhancement(1001, 'Força', 1));
    slingshot.flaws.push(ModFactory.createLimited(1, 'Limitado a Arremesso'));
    slingshot.descriptionElement = <>
        <p>Usando seu braço ou corpo elástico, você pode criar um estilingue para propelir um objeto (ou mesmo um colega de equipe) para atingir um alvo. Adicione a graduação do seu poder à sua Força para arremessar o objeto e determinar seu dano efetivo, mas não a graduação de levantamento de peso.</p>
        <p className="power_effects__description"><span>Efeito:</span> Força Aumentada, Limitada a Arremessar • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(slingshot);

    // Pseudopodes: Membros Extras, Sustentado • 1 ponto por graduação
    let pseudopods: Power = PowerBuilder.createExtraLimbs('Pseudopodes');
    pseudopods.extras.push(ModFactory.createSustained());
    pseudopods.descriptionElement = <>
        <p>Usando seu braço ou corpo elástico, você pode criar um estilingue para propelir um objeto (ou mesmo um colega de equipe) para atingir um alvo. Adicione a graduação do seu poder à sua Força para arremessar o objeto e determinar seu dano efetivo, mas não a graduação de levantamento de peso.</p>
        <p className="power_effects__description"><span>Efeito:</span> Membros Extras, Sustentado • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(pseudopods);

    // Transformação Inofensiva: Aflição Cumulativa à Distância (Resistida e Superado por Vontade; Impedido, Atordoado, Transformado) • 3 pontos por graduação
    let banefulTransformation: Affliction = PowerBuilder.createAffliction('Transformação Inofensiva', 2, 1, 'Vontade', 'Vontade', 'Impedido', 'Atordoado', 'Transformado');
    banefulTransformation.extras.push(ModFactory.createCumulative())
    banefulTransformation.descriptionElement = <>
        <p className="power_effects__description"><span>Efeito:</span> Aflição Cumulativa à Distância (Resistida e Superado por Vontade; Impedido, Atordoado, Transformado) • <span>3 pontos por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(banefulTransformation);
    

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    
    // Ataque Pela Culatra: Deflexão, Refletir, Distância Reduzida (Perto) • 1 ponto por graduação
    let bouncebackAttack: Power = PowerBuilder.createDeflection('Ataque pela Culatra');
    bouncebackAttack.extras.push(ModFactory.createDeflectionReflection());
    bouncebackAttack.flaws.push(ModFactory.createReducedRange());
    modifiersTreatment(bouncebackAttack, ...bouncebackAttack.flaws);
    bouncebackAttack.descriptionElement = <>
        <p>Com um momento de concentração, você pode fazer um ataque físico resvalar em sua forma maleável e atingir o atacante.</p>
        <p className="power_effects__description"><span>Efeito:</span> Deflexão, Refletir, Distância Reduzida (Perto) • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(bouncebackAttack);
    
    // Cura Metamórfica: Cura, Limitada a Si Mesmo • 1 ponto por graduação
    let metamorphicHealing: Power = PowerBuilder.createHealing('Cura Metamórfica');
    metamorphicHealing.flaws.push(ModFactory.createLimited(1, 'Limitado a Si mesmo'));
    metamorphicHealing.descriptionElement = <>
        <p>Com um momento de concentração, você pode controlar seu corpo para reparar danos causados a ele.</p>
        <p className="power_effects__description"><span>Efeito:</span> CONTEÚDO • <span>PONTOSSSS</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(metamorphicHealing);
    
    // Regeneração Metamórfica: Regeneração • 1 ponto por graduação
    let metamorphicRegeneration: Power = PowerBuilder.createRegeneration('Regeneração Metamórfica');
    metamorphicRegeneration.descriptionElement = <>
        <p>Com um momento de concentração, você pode controlar seu corpo para reparar danos causados a ele.</p>
        <p>Alguns podem ter habilidades de cura metamórficas amplamente inconscientes, que funcionam por vontade própria, mas mais lentamente do que curar todos os danos de uma só vez.</p>
        <p className="power_effects__description"><span>Efeito:</span> Regeneração • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(metamorphicRegeneration);
    
    // Forma Maleável: Intangibilidade 1 • 5 pontos
    let malleableForm: Power = PowerBuilder.createInsubstantial('Forma Maleável');
    malleableForm.descriptionElement = <>
        <p>Você torna seu corpo maleável e fluido, capaz de se espremer e fluir através de pequenas espaços e aberturas.</p>
        <p className="power_effects__description"><span>Efeito:</span> Intangibilidade • <span>5 pontos</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(malleableForm);

    // Forma Plana: Camuflagem 4 (visual), Limitada a uma Borda, Parcial; Insubstancial 1, Limitado pela largura • 6 pontos
    let flatFormConceal: PowerOptions = PowerBuilder.createConcealment('Camuflagem', OptionsFactory.concealAllVisual());
    flatFormConceal.flaws.push(ModFactory.createConcealmentPartial());
    let flatFormInsubst: Power = PowerBuilder.createInsubstantial();
    flatFormInsubst.flaws.push(ModFactory.createLimited(1, 'Limitado pela largura'));

    let flatForm: MultiplePowers = PowerBuilder.createLinkedEffects('Forma Plana', flatFormConceal, flatFormInsubst);
    flatForm.descriptionElement = <>
        <p>Você pode achatar seu corpo para se tornar quase bidimensional (como uma folha fina de papel). Você se torna virtualmente invisível quando visto de lado, capaz de esgueirar-se por frestas e aberturas estreitas e ficar rente a paredes — talvez até mesmo posando como parte de uma pintura ou mural.</p>
        <p className="power_effects__description"><span>Efeito:</span> Camuflagem 4 (visual), Limitada a uma Borda, Parcial; Insubstancial 1, Limitado pela largura • <span>6 pontos</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(flatForm);    
    
    // Resistência Transformada: Proteção • 1 ponto por graduação
    let transformedToughness: Power = PowerBuilder.createProtection('Resistência Transformada');
    transformedToughness.descriptionElement = <>
        <p>Você pode transformar seu corpo para torná-lo mais resistente, ganhando uma pele mais dura, órgãos menos vulneráveis, ou talvez uma forma elástica capaz de se esticar sob pressão e resistir a danos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(transformedToughness);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Asas: Voo, Asas • 1 ponto por graduação
    let wings: Power = PowerBuilder.createFlight('Asas');
    wings.flaws.push(ModFactory.createFlightWings());
    wings.descriptionElement = <>
        <p>Você se transforma para ganhar asas (possivelmente modificando seus braços), permitindo que você voe.</p>
        <p className="power_effects__description"><span>Efeito:</span> CONTEÚDO • <span>PONTOSSSS</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(wings);
    
    // Bola Saltitante: Salto • 1 ponto por graduação
    let bouncingBall: Power = PowerBuilder.createLeaping('Bola Saltitante');
    bouncingBall.descriptionElement = <>
        <p>Você enrola ou infla sua forma em uma bola elástica, ou talvez transforme suas pernas em uma mola, permitindo que salte distâncias consideráveis.</p>
        <p className="power_effects__description"><span>Efeito:</span> Salto • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(bouncingBall);
    
    // Braços de Balanço: Movimento 1 (Balançar-se) • 2 pontos
    let swingingArms: PowerOptions = PowerBuilder.createMovement('Braços de Balanço', OptionsFactory.movementSwinging());
    swingingArms.descriptionElement = <>
        <p>Você pode alongar os braços, permitindo que você os balance como se fossem correntes de balanço esticadas.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Balançar-se) • <span>2 pontos</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(swingingArms);

    // Passo Largo: Velocidade • 1 ponto por graduação
    let stretchingRide: Power = PowerBuilder.createSpeed('Passo Largo');
    stretchingRide.descriptionElement = <>
        <p>Você alonga as pernas como pernas de pau para cobrir grandes distâncias a cada passada. Geralmente, isso é limitado a não mais do que 3 ou 4 graduações.</p>
        <p className="power_effects__description"><span>Efeito:</span> Velocidade • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(stretchingRide);

    // Planador Vivo: Voo, Planar • 1 ponto por graduação
    let livingGlider: Power = PowerBuilder.createFlight('Planador Vivo');
    livingGlider.flaws.push(ModFactory.createFlightGliding());
    livingGlider.descriptionElement = <>
        <p>Você se estica e se achata para se tornar um planador ou paraquedas vivo, permitindo-lhe planar de uma grande altura, possivelmente carregando sua graduação de Força em peso pendurado abaixo de você. Se você estiver limitado apenas a uma forma semelhante a um paraquedas (caindo quase em linha reta, com pouco controle sobre sua direção), mude Voo para o efeito Movimento 1 (Queda Suave).</p>
        <p className="power_effects__description"><span>Efeito:</span> Voo, Planar • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(livingGlider);
    
    // Trampolim Vivo: Movimento 1 (Queda Segura), Afeta Outros • 3 pontos
    let livingTrampoline: PowerOptions = PowerBuilder.createMovement('Trampolim Vivo', OptionsFactory.movementSlowFall());
    livingTrampoline.descriptionElement = <>
        <p>Você se transforma e se estica em um trampolim vivo, capaz de evitar a queda de alguém. Observe que Intangibilidade 1 inclui uma versão dessa habilidade, permitindo que você subtraia sua Resistência do dano de queda do alvo, com você e o alvo resistindo a graduação de dano restante (se houver). Esta versão elimina qualquer chance de dano.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Queda Segura), Afeta Outros • <span>3 pontos</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(livingTrampoline);
    
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILITÁRIOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Alongamento: Alongamento • 1 ponto por graduação
    let stretching: Power = PowerBuilder.createElongation();
    stretching.descriptionElement = <>
        <p>Você pode alongar seu corpo e membros, esticando-os em um comprimento maior. Embora o Alongamento possa ser devido à elasticidade, não precisa sê-lo: seus membros podem ser mecanicamente telescópicos, por exemplo, ou você pode até mesmo ser capaz de deformar suas dimensões espaciais pessoais, alterando efetivamente sua topologia. Tal como acontece com outros poderes, os descritores podem afetar significativamente a forma como o poder funciona (embora ainda tenha o mesmo efeito em termos de jogo).</p>
        <p>Observe que, como você recebe +1 de bônus por graduação nos testes de agarrar, Alongamento permite que você execute o truque clássico de metamorfose de envolver um oponente em seu corpo ou membros.</p>
        <p>Este poder é geralmente combinado com Forma Maleável (anteriormente), permitindo que você faça coisas como esticar um braço através do rodapé de uma porta e então esticar para abrir a porta ou estender para alcançar algo além dela.</p>
        <p className="power_effects__description"><span>Efeito:</span> Alongamento • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(stretching);
    
    // Capangas Metamórficos: Invocar, Controlado, Horda, Capangas Múltiplos 3 (até oito capangas) • 10 pontos por graduação
    let metamorphicMinions: Summon = PowerBuilder.createSummon('Capangas Metamórficos');
    metamorphicMinions.extras.push(ModFactory.createSummonControlled(), ModFactory.createSummonHorde(), ModFactory.createSummonMultipleMinions(3));
    metamorphicMinions.descriptionElement = <>
        <p>Você transforma espectadores em capangas para servi-lo. Este é quase universalmente um poder vilão, visto como usurpa o livre arbítrio dos alvos e os coloca em perigo. Dado isso, a transformação de espectadores é um descritor para o efeito de Invocação em vez de focar na transformação em si. O principal efeito do poder é a convocação de capangas, enquanto a necessidade de transformação dos espectadores é amplamente equilibrada pelas complicações potenciais que isso representa para os heróis. Se desejar, aplique um modificador Limite ao poder para refletir sua necessidade de “matérias-primas”.</p>
        <p className="power_effects__description"><span>Efeito:</span> Invocar, Controlado, Horda, Capangas Múltiplos 3 (até oito capangas) • <span>10 pontos por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(metamorphicMinions);

    // Dedos de Chave: Característica (+10 de bônus de circunstância para testes de Tecnologia para abrir fechaduras mecânicas) • 1 ponto por graduação
    let fingertipLockpick: Power = PowerBuilder.createFeature('Dedos de Chave', 1, '+10 de bônus de circunstância para testes de Tecnologia para abrir fechaduras mecânicas');
    fingertipLockpick.descriptionElement = <>
        <p>Você estende um dedo em uma fechadura mecânica e o transforma para combinar com o interior do mecanismo, formando uma chave para abri-lo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Característica (+10 de bônus de circunstância para testes de Tecnologia para abrir fechaduras mecânicas) • <span>1 ponto por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(fingertipLockpick);
    
    // Metamorfosear: Variável (assumir formas, alocar 5 pontos de poder por graduação) • 7 pontos por graduação
    let shapeshift: Variable = PowerBuilder.createVariable('Metamorfosear', 1, 'Assumir Formas');
    shapeshift.descriptionElement = <>
        <p>Você pode transformar seu corpo físico de várias maneiras, ganhando (ou perdendo) características diferentes. O poder fornece um conjunto de pontos que você pode alocar nas características físicas de uma nova forma, realizando a ação necessária para usar seu poder de Metamorfosear.</p>
        <p>Cada mudança na forma requer que você reative seu poder, então se você mudar de forma como uma ação padrão, cada mudança na forma requer uma ação padrão para ser concluída.</p>
        <p>Você também pode redistribuir os pontos de poder gastos em suas características físicas como parte de uma mudança de forma, diminuindo sua Força para colocar esses pontos de poder em outro lugar, por exemplo.</p>
        <p>A limitação da metamorfose a traços físicos para as formas assumidas é parte do(s) descritor(es) de limitação exigidos do efeito Variável e não altera o custo do poder. Veja Variável na página 126 do Manual Mutantes & Malfeitores para detalhes.</p>
        <p>Observe que Metamorfosear pode incluir a maioria dos outros poderes de metamorfose, simplesmente realocando pontos de poder de rodada a rodada para refletir diferentes aspectos da forma maleável ou metamórfica de um personagem. Então os poderes nesta seção podem ser alocações de pontos “prontas” para metamorfos.</p>
        <h4>MODIFICADORES DE METAMORFOSEAR</h4>
        <hr />
        <p>Alguns dos seguintes modificadores podem ser aplicados ao poder básico Metamorfosear:</p>
        <ul>
            <li><b>Ação:</b> A metamorfose básica é executada em uma ação padrão, o que significa que você só pode se mover durante uma rodada em que mudar de forma. Muitos metamorfos têm o modificador de Ação, permitindo que mudem de forma mais rápido: +1 de custo por graduação se você puder mudar de forma como uma ação de movimento, +2 de custo por graduação se puder fazer isso como uma ação livre.</li>
            <li><b>Lento:</b> O oposto do extra Ação, esta falha significa que o personagem só muda de forma fora do tempo de ação, normalmente entre as cenas. Isso pode refletir um tipo de “mudança de forma” envolvendo a reconfiguração de componentes de uma máquina, por exemplo, ou um “reajuste” semelhante que deve ocorrer em uma oficina ou laboratório.</li>
            <li><b>Limitada:</b> A Mudança de Forma básica permite que os personagens assumam qualquer forma física. A maioria dos metamorfos são mais limitados, com uma falha restringindo-os a formas animais, formas humanóides, formas de máquina ou algum subconjunto semelhante. Para personagens limitados a formas menos poderosas, simplesmente aplique graduações baixas de Mudança de Forma, restringindo os pontos de poder disponíveis; eles podem se transformar em virtualmente qualquer coisa, mas não podem assumir muitas características adicionais.</li>
            <li><b>Peculiaridade:</b> Uma Peculiaridade comum para Metamorfos é uma “dica”, alguma qualidade do personagem que permanece consistente de forma para forma. Por exemplo, o personagem pode manter o mesmo esquema de cores, ou todas as formas podem mostrar uma variação do rosto do personagem, ambos limitando as opções de disfarce do poder. Geralmente é uma Peculiaridade de 1 ponto.</li>
        </ul>
        <p className="power_effects__description"><span>Efeito:</span> Variável (assumir formas, alocar 5 pontos de poder por graduação) • <span>7 pontos por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(shapeshift);

    // Olhos Estendidos: Sentido Remoto (Visual) • 2 pontos por graduação
    let extendedEyes: Power = PowerBuilder.createRemoteSensing('Olhos Estendidos', 1, 2, 'Visão');
    extendedEyes.descriptionElement = <>
        <p>Você estende os olhos para espiar pelos cantos ou sobre obstáculos enquanto o resto do corpo permanece escondido. Este poder raramente é superior a 2–3 graduações, alcance suficiente para se estender por mais de 30 metros. Você também pode estender suas orelhas de maneira semelhante (adicionando 1 ponto de custo por graduação).</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentido Remoto (Visual) • <span>2 pontos por graduação</span></p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Metamorfose.</p>
    </>;
    powerList.push(extendedEyes);

    return powerList;
}