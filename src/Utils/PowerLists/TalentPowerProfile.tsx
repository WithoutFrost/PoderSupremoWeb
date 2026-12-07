import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";
import { Affliction, Damage, EnhancedExtra, Morph, MultiplePowers, Power, PowerOptions } from "../../Types/CharactersTraits/Power";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";

export const _talentPowerProfile: Power[] = talentPowerProfile();

export function talentPowerProfile(): Power[] {
    let powerList: Power[] = [];
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // OFENSIVO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Golpe Poderoso: Dano baseado em Força • 1 ponto por graduação ◙ STRIKING POWER
    let strikingPower: Damage = PowerBuilder.createDamage('Golpe Poderoso', 1, 1, true);
    strikingPower.descriptionElement = <>
        <p>Você treinou para endurecer e fortalecer suas mãos e concentrar o poder de seus golpes, aumentando seu poder de ataque puro. O mestre pode limitar este poder a apenas algumas graduações (digamos 2–3) ou ao máximo que você pode aumentar seu dano total de Força, como 6 graduações.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(strikingPower);
    
    // Pontos de Pressão: Aflição (Tonto, Atordoado, Incapacitado), Resistido e Superado por Fortitude • 1 ponto por graduação ◙ PRESSURE POINTS
    let pressurePoints: Affliction = PowerBuilder.createAffliction('Pontos de Pressão', 1, 1, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    pressurePoints.descriptionElement = <>
        <p>Você é treinado para aplicar pressão com precisão em certos pontos do corpo para causar desorientação, dor e até mesmo inconsciência. Geralmente, essa habilidade é adquirida como um Efeito Alternativo de seu Dano de Força com uma graduação igual a sua graduação de Força, também tornando-o uma façanha de poder útil. Você pode até adquirir várias versões deste ataque, representando diferentes tipos de golpes ou manipulação de nervos, com diferentes condições impostas pela Aflição. A verdadeira maestria de Pontos de Pressão pode aplicar o modificador de Condição Variável à Aflição.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição (Tonto, Atordoado, Incapacitado), Resistido e Superado por Fortitude • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(pressurePoints);

    // Presença Amedrontadora: Aflição em Área de Percepção (Visual) (Resistido e Superado por Vontade; Prejudicado, Desabilitado, Paralisado), Seletivo, Sutil, Exige Teste (Intimidação, CD 11) • 3 pontos por graduação ◙ FEARSOME PRESENCE
    let fearsomePresence: Affliction = PowerBuilder.createAffliction('Presença Amedrontadora', 1, 1, 'Vontade', 'Vontade', 'Prejudicado', 'Desabilitado', 'Paralisado');
    fearsomePresence.flats.push(ModFactory.createCheckRequired('Intimidação'));
    fearsomePresence.extras.push(ModFactory.createArea(1, 'Percepção'));
    fearsomePresence.descriptionElement = <>
        <p>Sua presença pode causar terror nos corações de seus inimigos, permitindo que você vença algumas batalhas sem ter que fazer nada além de aparecer!</p>
        <p>Presença Amedrontadora também é um modelo eficaz para outros talentos de interação com influência extraordinária sobre as pessoas, como uma Mentira Estonteante com base em um teste de Enganação e infligir as condições Em Transe, Atordoado e Desatento, por exemplo.</p>
        <p><b>Observação:</b> O efeito original tinha "Sutil", qual não fazia sentido nenhum com o descritor.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição em Área de Percepção (Visual) (Resistido e Superado por Vontade; Prejudicado, Desabilitado, Paralisado), Seletivo, Exige Teste (Intimidação, CD 11) • <span>2 pontos pela primeira graduação, 3 pontos por graduações adicionais</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(fearsomePresence)

    // Quebrar Qualquer Coisa: Penetrante, Descritor Variável (qualquer Efeito de Dano que você usar) • 1 ponto +1 ponto por graduação ◙
    let hurtAnything: EnhancedExtra = PowerBuilder.createEnhancedExtra('Quebrar Qualquer Coisa');
    hurtAnything.flats.push(ModFactory.createVariableDescriptor(1, 'Qualquer efeito de Dano que possa usar'), ModFactory.createPenetrating());
    hurtAnything.descriptionElement = <>
        <p>Tudo tem um ponto fraco, pelo menos no que diz respeito a você. Qualquer dano que você faça é Penetrante, até a graduação que escolher, permitindo potencialmente que afete alvos que outros com o mesmo ataque não poderiam.</p>
        <p className="power_effects__description"><span>Efeito:</span> Penetrante, Descritor Variável (qualquer Efeito de Dano que você usar) • <span>1 ponto + 1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(hurtAnything);

    // Turbilhão: Multiataque, Descritor Variável 2 (qualquer efeito de ataque que você exerça, apenas até a graduação do poder) • 2 pontos +1 ponto por graduação ◙ FLURRY
    let flurry: EnhancedExtra = PowerBuilder.createEnhancedExtra('Turbilhão');
    flurry.extras.push(ModFactory.createMultiattack());
    flurry.flats.push(ModFactory.createVariableDescriptor(2, 'Qualquer efeito de que possa usar, até graduação do poder'));
    flurry.descriptionElement = <>
        <p>Você pode desferir um “redemoinho” de ataques contra seus inimigos, aplicando o modificador de Multiataque ao seu ataque, até a graduação do modificador ou do ataque, o que for mais baixo. Portanto, com 3 graduações em Turbilhão, você pode fazer um Multiataque com uma pistola leve (Dano 3), embora normalmente não seja capaz de fazê-lo disparando. Se você apenas fizer um turbilhão com apenas um subconjunto de ataques, como revólveres ou armas brancas, reduza o modificador do Descritor Variável para 1 graduação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Multiataque, Descritor Variável 2 (qualquer efeito de ataque que você exerça, apenas até a graduação do poder) • <span>2 pontos + 1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(flurry);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // DEFENSIVOS
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Defesa Perfeita: Imunidade 40 (ataques visando Esquiva ou Aparar), Concentração • 20 pontos (40 para ambos) ◙ PERFECT DEFENSE
    let perfectDefense: PowerOptions = PowerBuilder.createImmunity('Defesa Perfeita', OptionsFactory.immunityCustom(40, 'Esquiva ou Aparar'));
    perfectDefense.extras.push(ModFactory.createSustained());
    perfectDefense.flaws.push(ModFactory.createConcentrationFlaw());
    modifiersTreatment(perfectDefense, ...perfectDefense.extras);
    modifiersTreatment(perfectDefense, ...perfectDefense.flaws);
    perfectDefense.descriptionElement = <>
        <p>Seu domínio da técnica de combate é tão grande que, quando você escolhe ir para a defensiva, é virtualmente intocável. Você tanto pode aparar quando escapar de ataques corpo a corpo, ou esquivar agilmente e evitar ataques à distância. Fazer isso exige praticamente toda a sua concentração, entretanto; você está limitado a movimentos e ações livres enquanto usa sua Defesa Perfeita. Ela não o protege de ataques que não o visam nas formas que você foi treinado para evitar, então coisas como ataques de área e alcance da percepção ainda o afetam normalmente. Você também deve ser capaz de se defender: se estiver vulnerável ou indefeso, sua Defesa Perfeita também não funciona.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 40 (ataques visando Esquiva ou Aparar), Concentração • <span>20 pontos (ou 40 pontos para ambos)</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(perfectDefense);

    // Durão: Proteção • 1 ponto por graduação ◙ TOUGH
    let tough: Power = PowerBuilder.createProtection('Durão');
    tough.descriptionElement = <>
        <p>Você é mais resistente do que parece, talvez muito mais. Você tem graduações de Proteção, aumentando sua defesa de Resistência, atribuídas à habilidade natural ou treinamento. Como outros poderes de talento, o mestre pode limitá-lo a não mais do que 2–3 graduações.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(tough);

    // Imunidade Adquirida: Imunidade 2 (doenças e venenos), Limitado a meio efeito • 1 ponto ◙ ACQUIRED IMMUNITY
    let acquiredImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade Adquirida', OptionsFactory.immunityDiseases(), OptionsFactory.immunityPoison());
    acquiredImmunity.flaws.push(ModFactory.createImmunityHalfEffect());
    acquiredImmunity.descriptionElement = <>
        <p>Por meio do talento natural ou da construção cuidadosa, você tem imunidade a toxinas e patógenos, que permite resistir mais facilmente a seus efeitos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 2 (doenças e venenos), Limitado a meio efeito • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(acquiredImmunity);

    // Inabalável: Imunidade 5 (Perícias de interação) • 5 pontos ◙ UNFAZEABLE
    let unfazeable: PowerOptions = PowerBuilder.createImmunity('Inabalável', OptionsFactory.immunityInteractionSkills());
    unfazeable.descriptionElement = <>
        <p>Nada parece abalar sua compostura perfeita, seja devido à sua frieza, uma atitude despreocupada ou apenas uma teimosia estoica. Alguém pode muito bem estar tentando influenciar uma força da natureza.</p>
        <p className="power_effects__description"><span>Efeito:</span> Imunidade 5 (Perícias de interação) • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(unfazeable);
    
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // MOVIMENTO
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Equilíbrio Perfeito: Movimento 2 (Escalar Paredes 2), Limitado ao movimento na vertical • 2 pontos ◙ PERFECT BALANCE
    let perfectBalance: PowerOptions = PowerBuilder.createMovement('Equilíbrio Perfeito', OptionsFactory.movementWalkOnWalls(2));
    perfectBalance.flaws.push(ModFactory.createLimited(1, 'Limitado a movimento na vertical'));
    perfectBalance.descriptionElement = <>
        <p>Você tem um equilíbrio tão excepcional que pode se mover através dos caminhos mais estreitos sem diminuir a velocidade ou cair. Move-se em sua velocidade normal, mesmo ao longo de uma corda bamba ou corda alta, e nunca precisa fazer um teste para evitar cair nessas circunstâncias.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 2 (Escalar Paredes 2), Limitado ao movimento na vertical • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(perfectBalance);

    
    // Escalada Rápida: Movimento 1 (Escalar Paredes 1), Exige Teste (Atletismo, CD 11) • 1 ponto ◙ SPEED-CLIMBING
    let speedClimbing: PowerOptions = PowerBuilder.createMovement('Escalada Rápida', OptionsFactory.movementWalkOnWalls());
    speedClimbing.flats.push(ModFactory.createCheckRequired('Atletismo'));
    speedClimbing.descriptionElement = <>
        <p>Você pode escalar com rapidez e facilidade, como uma “aranha humana”. Com o modificador Exige Teste, você ainda sofre os resultados normais de falhar em um teste de Atletismo durante a escalada (Manual Mutantes & Malfeitores, página 64), mas você se move duas vezes mais rápido (velocidade -1 em vez de velocidade -2). Com 2 graduações de Movimento, você escala muito rapidamente, sua velocidade normal de solo. Sem a falha, você também escala infalivelmente: nunca cai ou deixa de escalar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 2 (Escalar Paredes 2), Limitado ao movimento na vertical • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(speedClimbing);

    // Extra-articulado: Encolhimento 4, Inato, Concentração, Exige Teste (Prestidigitação ou Acrobacia, CD 12) • 3 pontos ◙ TRIPLE-JOINTED
    let tripleJointed: Power = PowerBuilder.createShrinking('Extra-Articulado', 4);
    tripleJointed.flats.push(ModFactory.createInnate(), ModFactory.createCheckRequired('Acrobacia ou Prestidigitação', 2));
    tripleJointed.flaws.push(ModFactory.createConcentrationFlaw());
    tripleJointed.descriptionElement = <>
        <p>Você pode se dobrar e contorcer para caber em espaços e áreas surpreendentemente pequenos, metade do tamanho humano normal.</p>
        <p className="power_effects__description"><span>Efeito:</span> Encolhimento 4, Inato, Concentração, Exige Teste (Prestidigitação ou Acrobacia, CD 12) • <span>3 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(tripleJointed);

    // Natação Rápida: Natação 1 • 1 ponto ◙ SPEED-SWIMMING
    let speedSwimming: Power = PowerBuilder.createSwimming('Natação Rápida');
    speedSwimming.descriptionElement = <>
        <p>Você é um nadador poderoso, nadando com graduação de velocidade -1, ao invés de -2 como a maioria dos nadadores. Observe que esse talento não o isenta dos testes de Atletismo para nadar ou permite que respire debaixo d’água.</p>
        <p className="power_effects__description"><span>Efeito:</span> Natação • <span>1 ponto por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(speedSwimming);

    // Parkour: Movimento 5 (Adaptação Ambiental (Urbano), Queda Segura, Estabilidade 2, Escalar Paredes 1), Limitado a Movimento em Ambientes Urbanos (4 graduações) • 6 pontos ◙ PARKOUR
    let urbanEnviroment: PowerOptions = PowerBuilder.createMovement('Adatapação Ambiental', OptionsFactory.movementAdaptation('Urbano'));
    let specialMovement: PowerOptions = PowerBuilder.createMovement('Movimento', OptionsFactory.movementSlowFall(), OptionsFactory.movementSureFooted(2), OptionsFactory.movementWalkOnWalls());
    specialMovement.flaws.push(ModFactory.createLimited(1, 'Limitado a ambientes urbanos'))
    let parkour: MultiplePowers = PowerBuilder.createLinkedEffects('Parkout', urbanEnviroment, specialMovement);
    parkour.descriptionElement = <>
        <p>Você é um mestre do parkour, um estilo de mover-se rapidamente em ambientes urbanos. Essencialmente, você não sofre nenhuma penalidade de movimento de qualquer tipo em um ambiente urbano:pode saltar e escalar rapidamente sem sofrer nenhum efeito de escorregões ou quedas, desde que esteja perto de um apoio ou outro meio de se segurar. As penalidades de circunstâncias para o ambiente ainda podem ser aplicadas, mas as de movimento não.</p>
        <p className="power_effects__description"><span>Efeito:</span> Movimento 4 (Queda Segura, Estabilidade 2, Escalar Paredes 1), Limitado a Movimento em Ambientes Urbanos, Movimento 1 (Adaptação Ambiental [Urbano]) • <span>6 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(parkour);

    // Salto em Distância: Saltar 2, Exige Teste (Acrobacia, CD 11) • 1 ponto ◙ VAULTING
    let vaulting: Power = PowerBuilder.createLeaping('Salto em Distância');
    vaulting.flats.push(ModFactory.createCheckRequired('Acrobacia'));
    vaulting.descriptionElement = <>
        <p>Você é capaz de saltos notáveis, medindo até 8 metros, pouco mais do que o recorde mundial para salto em distância com corrida. Sem o modificador Exige Teste, você pode fazer isso sem esforço.</p>
        <p className="power_effects__description"><span>Efeito:</span> Saltar 2, Exige Teste (Acrobacia, CD 11) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(vaulting);

    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // UTILIDADES
    // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    // Ambidestro: Característica 1 (sem penalidades circunstanciais para uso da mão inábil) • 1 ponto ◙ AMBIDEXTEROUS
    let ambidexterous: Power = PowerBuilder.createFeature('Ambidestro', 1, 'Sem penalidades circunstanciais para uso da mão inábil');
    ambidexterous.descriptionElement = <>
        <p>Você é verdadeiramente ambidestro, capaz de usar qualquer uma das mãos, ou todas as mãos, se tiver mais de duas, igualmente bem. Você não sofre penalidades circunstanciais devido qual mão usa para realizar uma tarefa.</p>
        <p className="power_effects__description"><span>Efeito:</span> Característica 1 (sem penalidades circunstanciais para uso da mão inábil) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(ambidexterous);

    // Audacioso: Controle de Sorte • 3 pontos por graduação ◙ DAREDEVIL
    let daredevil: PowerOptions = PowerBuilder.createLuckControl('Audacioso');
    daredevil.descriptionElement = <>
        <p>Dizem que “a sorte favorece os ousados” certamente essa sempre foi a sua experiência. Você perdeu a conta das vezes em que as fichas foram postas na mesa e o destino lhe concedeu um golpe de sorte.</p>
        <p className="power_effects__description"><span>Efeito:</span> Controle de Sorte • <span>3 pontos por graduação</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(daredevil);

    // Dedução Brilhante: Sentidos 4 (Pós-cognição), Exige Teste (Investigação, CD 12) • 2 pontos ◙ BRILLIANT DEDUCTION
    let brilliantDeduction: PowerOptions = PowerBuilder.createSenses('Dedução Brilhante', OptionsFactory.sensesPoscognition());
    brilliantDeduction.flats.push(ModFactory.createCheckRequired('Investigação', 2));
    brilliantDeduction.descriptionElement = <>
        <p>Quer sejam alguns arranhões na terra ou alguns fios de cabelo soltos no colarinho de alguém, você pode reconstruir eventos passados inteiros com incrível precisão apenas examinando as evidências disponíveis. Você pode substituir um teste de Investigação pelo teste de Percepção normalmente necessário para Pós-cognição, se seu exame das evidências for bem-sucedido.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 4 (Pós-cognição), Exige Teste (Investigação, CD 12) • <span>2 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(brilliantDeduction);

    // Devorador de Números: Rapidez, Limitado a cálculos matemáticos • 1 ponto por 3 graduações ◙ NUMBER CRUNCHER
    let numberCruncher: Power = PowerBuilder.createQuickness('Devorador de Números');
    numberCruncher.flaws.push(ModFactory.createQuicknessLimitedOneTask('Cálculos matemáticos'));
    numberCruncher.descriptionElement = <>
        <p>Você pode realizar cálculos matemáticos rapidamente em sua cabeça. O talento básico subtrai 3 graduações do valor do tempo para realizar um cálculo; cada ponto de poder adicional adiciona mais 3 graduações. Um limite realista é provavelmente entre 3 e 4 pontos, para um total de 9 a 12 graduações.</p>
        <p className="power_effects__description"><span>Efeito:</span> Rapidez, Limitado a cálculos matemáticos • <span>1 ponto por 3 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>
    powerList.push(numberCruncher);

    // Leitura Dinâmica: Rapidez, Limitado à leitura • 1 ponto por 3 graduações ◙ SPEED READER
    let speedReader: Power = PowerBuilder.createQuickness('Leitura Dinâmica');
    speedReader.flaws.push(ModFactory.createQuicknessLimitedOneTask('Leitura'));
    speedReader.descriptionElement = <>
        <p>Esse talento é como o Devorador de Números (anteriormente), exceto que se aplica à leitura de texto em vez de  realizar cálculos. Cada ponto de poder investido subtrai 3 do valor de tempo necessário para ler um documento.</p>
        <p className="power_effects__description"><span>Efeito:</span> Rapidez, Limitado à leitura • <span>1 ponto por 3 graduações</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(speedReader);

    // Mestre do Disfarce: Morfar 2 (Outras Pessoas), Contínuo, Exige Teste (Enganação, CD 12), Removível (-1 ponto), Ação Padrão • 5 pontos ◙ MASTER OF DESGUISE
    let masterOfDesguise: Morph = PowerBuilder.createMorph('Mestre do Disfarce', 2);
    masterOfDesguise.extras.push(ModFactory.createIncreasedDuration());
    masterOfDesguise.flats.push(ModFactory.createCheckRequired('Enganação', 2), ModFactory.createRemovable());
    masterOfDesguise.flaws.push(ModFactory.createIncreasedAction(2));
    masterOfDesguise.descriptionElement = <>
        <p>Você pode mudar rapidamente sua aparência de maneiras surpreendentes, tornando-se praticamente indistinguível de seu alvo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Morfar 2 (Outras Pessoas), Contínuo, Exige Teste (Enganação, CD 12), Removível (-1 ponto), Ação Padrão • <span>5 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(masterOfDesguise);

    // Mestre Escapista: Intangibilidade 1, Limitado a Escapar • 4 pontos ◙ MASTER ESCAPE ARTIST
    let masterEscapeArtist: Power = PowerBuilder.createInsubstantial('Mestre Escapista');
    masterEscapeArtist.flaws.push(ModFactory.createLimited(1, 'Limitado a Escapar'));
    masterEscapeArtist.descriptionElement = <>
        <p>Você pode escapar de virtualmente qualquer amarra ou contenção, desde que seja capaz de agir. Embora esse talento permita que você facilmente se livre de cordas, algemas, camisas de força e outras amarras, e escape da maioria das celas e similares, ele pode ser ineficaz contra algumas armadilhas (a critério do mestre). Muitas vezes está associado a graduações na perícia de Prestidigitação e possivelmente a vantagem Esforço Supremo (Prestidigitação).</p>
        <p className="power_effects__description"><span>Efeito:</span> Intangibilidade 1, Limitado a Escapar • <span>4 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(masterEscapeArtist);

    // Mestre Linguista: Compreender 2 (Idiomas: Falar e Compreender), Peculiaridade (leva pelo menos uma cena para aprender um novo idioma) • 3 pontos ◙ MASTER LINGUIST
    let masterLinguist: PowerOptions = PowerBuilder.createComprehend('Mestre Linguista', OptionsFactory.comprehendLanguages(2));
    masterLinguist.flats.push(ModFactory.createQuirk(1, 'Leva pelo menos uma cena para aprender um novo idioma'));
    masterLinguist.descriptionElement = <>
        <p>Você tem tamanho talento para idiomas que fala praticamente todos eles e pode descobrir rapidamente um novo idioma se ficar exposto a ele por um tempo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Compreender 2 (Idiomas: Falar e Compreender), Peculiaridade (leva pelo menos uma cena para aprender um novo idioma) • <span>3 pontos</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(masterLinguist);

    // Olhos de Águia: Sentidos 1 (Visão Estendida) • 1 ponto ◙ EAGLE-EYED
    let eagleEyed: PowerOptions = PowerBuilder.createSenses('Olhos de Águia', OptionsFactory.sensesExtended('Visão Normal'));
    eagleEyed.descriptionElement = <>
        <p>Você tem olhos argutos em distâncias muito maiores do que a maioria das pessoas.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Visão Estendida) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(eagleEyed);

    // Prontidão Situacional: Sentidos 1 (Sentido do Perigo, visual) • 1 ponto ◙ SITUATIONAL AWARENESS
    let situationalAwareness: PowerOptions = PowerBuilder.createSenses('Prontidão Situacional', OptionsFactory.sensesDangerSense('Visual'));
    situationalAwareness.descriptionElement = <>
        <p>Você está hiper consciente do que está ao seu redor, o que o torna particularmente sensível a ameaças potenciais. Tem uma boa chance de evitar surpresas e emboscadas nas quais outras pessoas possam cair.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Sentido do Perigo, visual) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(situationalAwareness);

    // Ouvido Absoluto: Sentidos 1 (Audição Analítica) • 1 ponto ◙ PERFECT PITCH
    let perfectPitch: PowerOptions = PowerBuilder.createSenses('Ouvido Absoluto', OptionsFactory.sensesAnalytic('Audição'));
    perfectPitch.descriptionElement = <>
        <p>Você tem um grau de refinamento sensorial que a maioria das pessoas não tem. Embora a visão e a audição sejam normalmente aguçadas, aqueles com esse talento têm sentidos aguçados adicionais. Você pode, por exemplo, distinguir facilmente entre diferentes safras de vinho pelo gosto com o Paladar Refinado, escolher notas específicas com <b>Ouvido Absoluto</b> ou reconhecer uma marca específica de perfume com Olfato Sensível.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Audição Analítica) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(perfectPitch);

    // Paladar Refinado: Sentidos 1 (Paladar Aguçado) • 1 ponto ◙ REFINED PALATE
    let refinedPlate: PowerOptions = PowerBuilder.createSenses('Paladar Refinado', OptionsFactory.sensesAcute('Paladar'));
    refinedPlate.descriptionElement = <>
        <p>Você tem um grau de refinamento sensorial que a maioria das pessoas não tem. Embora a visão e a audição sejam normalmente aguçadas, aqueles com esse talento têm sentidos aguçados adicionais. Você pode, por exemplo, distinguir facilmente entre diferentes safras de vinho pelo gosto com o <b>Paladar Refinado</b>, escolher notas específicas com Ouvido Absoluto ou reconhecer uma marca específica de perfume com Olfato Sensível.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Paladar Aguçado) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(refinedPlate);

    // Olfato Sensível: Sentidos 1 (Olfato Aguçado) • 1 ponto ◙ SENSITIVE SMELL
    let sensitiveSmell: PowerOptions = PowerBuilder.createSenses('Olfato Sensível', OptionsFactory.sensesAcute('Olfato'));
    sensitiveSmell.descriptionElement = <>
        <p>Você tem um grau de refinamento sensorial que a maioria das pessoas não tem. Embora a visão e a audição sejam normalmente aguçadas, aqueles com esse talento têm sentidos aguçados adicionais. Você pode, por exemplo, distinguir facilmente entre diferentes safras de vinho pelo gosto com o Paladar Refinado, escolher notas específicas com Ouvido Absoluto ou reconhecer uma marca específica de perfume com <b>Olfato Sensível</b>.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Olfato Aguçado) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(sensitiveSmell);

    // Sono Leve: Característica 1 (ignore as penalidades auditivas por estar dormindo) • 1 ponto ◙ LIGHT SLEEPER
    let lightSleeper: Power = PowerBuilder.createFeature('Sono Leve', 1, 'Ignore as penalidades auditivas por estar dormindo');
    lightSleeper.descriptionElement = <>
        <p>Você não é afetado pelas penalidades das circunstâncias em seus testes de Percepção para ouvir coisas devido ao fato de estar dormindo (normalmente +10 CD, Manual Mutantes & Malfeitores, página 71). Assim, é mais provável que você ouça, e seja acordado por qualquer som.</p>
        <p className="power_effects__description"><span>Efeito:</span> Característica 1 (ignore as penalidades auditivas por estar dormindo) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(lightSleeper);

    // Vigilante: Sentidos 1 (Visão rápida) • 1 ponto ◙ AT A GLANCE
    let atAGlance: PowerOptions = PowerBuilder.createSenses('Vigilante', OptionsFactory.sensesRapid('Visão'));
    atAGlance.descriptionElement = <>
        <p>Você capta as coisas rapidamente, avaliando uma cena instantaneamente com um único olhar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Sentidos 1 (Visão rápida) • <span>1 ponto</span>.</p>
        <p><b>Material:</b> Perfis de Poder - Poderes de Talentos.</p>
    </>;
    powerList.push(atAGlance);

    return powerList;
}
