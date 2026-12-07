import { Damage, Power, PowerOptions } from "../../Types/CharactersTraits/Power";
import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as OptionsFactory from "../Builders-Factories/EffectOptionsFactory";

export const _gravitionalPowers: Power[] = gravitationalPowersProfile();

export function gravitationalPowersProfile(): Power[] {
  let powerList: Power[] = [];

  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // OFENSIVOS
  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // Avalanche  
  let avalanche: Damage = PowerBuilder.createDamage('Avalanche', 2, 1);  
  avalanche.extras.push(ModFactory.createArea(1, 'Nuvem'));
  avalanche.descriptionElement = <>
    <p>Mudando a direção da gravidade, você faz com que detritos e objetos soltos “caiam” para o lado ou para cima e colidam com seus alvos. A chuva de destroços causa danos em duas rodadas consecutivas. Adicione mais modificadores de Área para criar cascatas de detritos ainda maiores.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano à Distância, Área Nuvem  <span>• 3 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(avalanche);

  // Campo Gravitacional.
  let gravitationalField: Power = PowerBuilder.createMoveObjects('Campo Gravitacional');
  gravitationalField.extras.push(ModFactory.createArea(1, 'Explosão'));
  gravitationalField.flaws.push(ModFactory.createLimited(1, 'Puxar para baixo'));
  gravitationalField.descriptionElement = <>
    <p>Esse poder intensifica a atração da gravidade ao seu redor, ao mesmo tempo que não o afeta. Sujeitos no campo são efetivamente agarrados (Módulo Básico, página 187). Se o teste de resistência de Força do alvo contra a graduação de campo falhar por um grau, o alvo está caído e restrito (imóvel e vulnerável). Se falhar em dois ou mais graus, o alvo está amarrado (indefeso, imóvel e prejudicado). Como um agarrar, você pode fazer testes de efeito em rodadas sucessivas para aumentar o grau de um agarrar existente, e outros graus de sucesso são cumulativos.</p>
    <p className="power_effects__description"><span>Efeito:</span> Mover Objetos, Área Explosão, Limitado a Puxar para Baixo <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalField);

  // Campo Gravitacional Esmagador.
  let destructiveGravitationalField: Power = PowerBuilder.createMoveObjects('Campo Gravitacional Destruidor');
  destructiveGravitationalField.extras.push(ModFactory.createArea(1, 'Explosão'), ModFactory.createMoveObjectsDamage());
  destructiveGravitationalField.flaws.push(ModFactory.createLimited(1, 'Puxar para baixo'));
  destructiveGravitationalField.descriptionElement = <>
    <p>Esse poder intensifica a atração da gravidade ao seu redor, ao mesmo tempo que não o afeta. Sujeitos no campo são efetivamente agarrados (Módulo Básico, página 187). Se o teste de resistência de Força do alvo contra a graduação de campo falhar por um grau, o alvo está caído e restrito (imóvel e vulnerável). Se falhar em dois ou mais graus, o alvo está amarrado (indefeso, imóvel e prejudicado). Como um agarrar, você pode fazer testes de efeito em rodadas sucessivas para aumentar o grau de um agarrar existente, e outros graus de sucesso são cumulativos.</p>
    <p>Por padrão, o Campo Gravitacional não causa danos, simplesmente restringindo ou prendendo os alvos. Para um Campo Gravitacional Esmagador, adicione o modificador de Danos para que a gravidade aumentada também tenha o efeito de esmagar os alvos sob seu peso aumentado, o mesmo que infligir Dano de Força em um alvo agarrado.</p>
    <p className="power_effects__description"><span>Efeito:</span> Mover Objetos, Área Explosão, Dano, Limitado a Puxar para Baixo <span>• 3 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;  
  powerList.push(destructiveGravitationalField);

  // Campo de Gravidade Zero.
  let zeroGravityField: Power = PowerBuilder.createMoveObjects('Campo de Gravidade Zero');
  zeroGravityField.extras.push(ModFactory.createArea(1, 'Explosão'));
  zeroGravityField.flaws.push(ModFactory.createLimited(1, 'Empurrar para cima'));
  zeroGravityField.descriptionElement = <>
    <p>O reverso do poder do Campo Gravitacional (anteriormente), em um Campo Gravidade-Zero, se a graduação de efeito for igual ou superior à graduação de peso de um sujeito, o sujeito flutua, sem peso, dentro do campo. Isso deixa os sujeitos sem outras capacidades de movimento efetivamente imobilizados.</p>
    <p className="power_effects__description"><span>Efeito:</span> Mover Objetos, Área Explosão, Limitado a Empurrar para Cima <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(zeroGravityField);

  // Explosão Gravitacional
  let gravitationalExplosion: Damage = PowerBuilder.createDamage('Explosão Gravitacional');
  gravitationalExplosion.extras.push(ModFactory.createArea(1, 'Explosão'));
  gravitationalExplosion.descriptionElement = <>
    <p>Você libera uma explosão de força gravitacional em todas as direções ao seu redor. Se você pode produzir uma explosão de força gravitacional à distância, em vez de irradiar para fora de você, aplique o modificador de Distância ao poder.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano, Área Explosão <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;  
  powerList.push(gravitationalExplosion);

  // Onda Gravitacional
  let gravitationalWave: Damage = PowerBuilder.createDamage('Onda Gravitacional');
  gravitationalWave.extras.push(ModFactory.createArea(1, 'Cone'));
  gravitationalWave.descriptionElement = <>
    <p>Você envia uma onda crescente de força gravitacional que atinge os alvos em seu caminho antes de se dissipar.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano, Área Cone <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>
  powerList.push(gravitationalWave);

  // Rajada Gravitacional
  let gravitationalBlast: Damage = PowerBuilder.createDamage('Rajada Gravitacional', 2);
  gravitationalBlast.descriptionElement = <>
    <p>Você envia uma onda crescente de força gravitacional que atinge os alvos em seu caminho antes de se dissipar.</p>
    <p className="power_effects__description"><span>Efeito:</span> Dano À Distância <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalBlast);

  // Singularidade
  let singularity: Power = PowerBuilder.createMoveObjects('Singularidade');
  singularity.extras.push(ModFactory.createArea(2, 'Explosão'), ModFactory.createMoveObjectsDamage());
  singularity.flaws.push(ModFactory.createLimited(1, 'Puxar em direção ao centro da área'));
  singularity.descriptionElement = <>
    <p>Um ataque perigoso e mortal, esse poder cria uma microsingularidade — essencialmente um minúsculo buraco negro — que atrai a matéria próxima para ser dilacerada e aniquilada. Qualquer alvo capturado na área de efeito da Singularidade é atraído para ele e sofre Dano ao entrar em contato até ser destruído, após o que o alvo desaparece na singularidade. É necessária uma ação padrão a cada rodada para manter a singularidade, reutilizando efetivamente o efeito de dano do poder a cada rodada.</p>
    <p className="power_effects__description"><span>Efeito:</span> Mover Objetos, Dano, Área Explosão 2, Limitado a Puxar em Direção do Centro da Área <span>• 4 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(singularity);

  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // DEFENSIVOS
  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // Contenção Gravitacional
  let gravitationalContention: Power = PowerBuilder.createNullify('Contenção Gravitacional', 1, 'Explosões');
  gravitationalContention.extras.push(ModFactory.createReaction('Ao ocorrer uma explosão'));
  gravitationalContention.descriptionElement = <>
    <p>Criando reflexivamente um ponto de intensa gravidade no coração de uma explosão, você evita que a força explosiva e o material atinjam a velocidade de escape, contendo a explosão em uma área não maior que sua fonte e anulando a explosão. Este poder tem o modificador Reação, permitindo que ele neutralize imediatamente outros efeitos, mas também faz um efeito de poder de ação útil usando esforço extra e um ponto de heroico para neutralizar instantaneamente (Módulo Básico, página 21) com qualquer poder de gravidade.</p>
    <p className="power_effects__description"><span>Efeito:</span> Nulificar Explosões, Reação <span>• 4 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalContention);

  // Deflexão Gravitacional
  let gravitationalDeflection: Power = PowerBuilder.createDeflection('Deflexão Gravitacional');
  gravitationalDeflection.descriptionElement = <>
    <p>As ondas gravitacionais desviam os ataques que se aproximam, aumentando o peso dos projéteis para que eles simplesmente caiam do ar e desviando os feixes de energia e ataques semelhantes em torno de seus alvos. Por padrão, este poder protege um único alvo, mas você pode aplicar o modificador de Área para permitir que você exerça a Deflexão Gravitacional sobre uma área maior e proteja vários alvos de uma vez.</p>
    <p className="power_effects__description"><span>Efeito:</span> Deflexão <span>• 1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalDeflection);

  // Escudo Gravitacional
  let gravitationalShield: Power = PowerBuilder.createProtection('Escudo Gravitacional');
  gravitationalShield.extras.push(ModFactory.createSustained(), ModFactory.createImpervious());
  gravitationalShield.descriptionElement = <>
    <p>Um escudo de força gravitacional endurecido e condensado o protege de ataques. Um Escudo Gravitacional pode ser Sutil, invisível para todos, exceto Sentido Gravitacionais e efeitos semelhantes.</p>
    <p className="power_effects__description"><span>Efeito:</span> Proteção Impenetrável, Sustentado <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalShield);

  // Imunidade Gravitacional
  let gravitationalImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade Gravitacional', OptionsFactory.immunityUncommonDescriptor('Efeitos Gravitacionais'));
  gravitationalImmunity.descriptionElement = <>
    <p>Seu controle sobre a gravidade é tal que você fica imune aos seus efeitos, podendo compensá-los instantaneamente.</p>
    <p className="power_effects__description"><span>Efeito:</span> Imunidade 2 (Efeitos Gravitacionais) <span>• 2 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalImmunity);

  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // MOVIMENTO
  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // Adaptação de Alta Gravidade
  let highGravityAdaptation: PowerOptions = PowerBuilder.createMovement('Adaptação de Alta Gravidade', OptionsFactory.movementAdaptation('Ambiente de Alta Gravidade'));
  highGravityAdaptation.descriptionElement = <>
    <p>Seus poderes permitem que você ignore os efeitos de uma gravidade maior do que o normal da Terra. Você opera normalmente em condições de alta gravidade, como se ainda estivesse abaixo de 1G.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Adaptação ao Ambiente - Alta Gravidade) <span>• 2 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(highGravityAdaptation);

  // Anti-Gravidade
  let antiGravityFlight: Power = PowerBuilder.createFlight('Anti-Gravidade');
  antiGravityFlight.flats.push(ModFactory.createSubtle(1, 'Energia Invisível'));
  antiGravityFlight.descriptionElement = <>
    <p>A manipulação fina da gravidade permite que você suba e desça pelo ar sem qualquer outro meio de propulsão. O voo antigravidade pode ser extremamente furtivo, qualificando-se pelo menos para a primeira graduação do modificador Sutil.</p>
    <p className="power_effects__description"><span>Efeito:</span> Voo, Sutil <span>• 3 pontos pela primeira graduação + 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(antiGravityFlight);

  // Distorção Gravitacional
  let gravitationalDistortion: Power = PowerBuilder.createTeleport('Distorção Gravitacional');
  gravitationalDistortion.descriptionElement = <>
    <p>Usando a gravidade para dobrar o espaço, você abre uma deformação momentânea entre dois pontos distantes, permitindo que você viaje entre eles instantaneamente. Sua Distorção Gravitacional pode ser um poder pessoal, durando apenas o tempo suficiente para envolvê-lo, ou pode ter o modificador de Portal (Módulo Básico, página 125), permitindo que outros passem por ele também. Outros modificadores de teleporte também podem ser aplicados ao poder.</p>
    <p>Para uma versão interplanetária ou interestelar de Distorção Gravitacional, adicione a opção Viagem Espacial do efeito Movimento (Módulo Básico, página 117). Algumas Distorções Gravitacionais podem produzir viagens no tempo e nas dimensões também.</p>
    <p className="power_effects__description"><span>Efeito:</span> Teleporte <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalDistortion);

  // Queda Livre
  let freeFall: PowerOptions = PowerBuilder.createMovement('Queda Livre', OptionsFactory.movementSlowFall());
  freeFall.descriptionElement = <>
    <p>Com o poder da gravidade, você pode diminuir a velocidade de uma queda para aterrissar com a leveza e a suavidade de uma pena.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Queda Segura) <span>• 2 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(freeFall);

  // Adaptação de Gravidade Zero
  let zeroGravityAdaptation: PowerOptions = PowerBuilder.createMovement('Adaptação de Alta Gravidade', OptionsFactory.movementAdaptation('Ambiente de Gravidade Zero'));
  zeroGravityAdaptation.descriptionElement = <>
    <p>Seu sistema está adaptado para operar em condições de gravidade quase zero ou queda livre. Você não sofre penalidades circunstanciais em ambientes de queda livre, incluindo aqueles de sua própria criação.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 1 (Adaptação ao Ambiente - Gravidade Zero) <span>• 2 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(zeroGravityAdaptation);

  // Salto de Baixa-Gravidade
  let lowGravityLeap: Power = PowerBuilder.createLeaping('Salto de Baixa Gravidade');
  lowGravityLeap.descriptionElement = <>
    <p>Em vez de libertá-lo inteiramente do controle da gravidade (consulte Anti-Gravidade), você reduz seus efeitos o suficiente para pular grandes distâncias com sua Força normal. Se você pode conceder esse benefício a outras pessoas, aplique o modificador Afeta Outros também.</p>
    <p className="power_effects__description"><span>Efeito:</span> Salto <span>• 1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(lowGravityLeap);

  // Tração Direcional
  let directionalTraction: PowerOptions = PowerBuilder.createMovement('Tração Direcional', OptionsFactory.movementWalkOnWalls(2));
  directionalTraction.descriptionElement = <>
    <p>Você pode alterar a direção que a gravidade atrai para você, mudando efetivamente a direção que está “para baixo”. Isso permite que você faça coisas como andar em paredes ou tetos como se fossem o chão ou o solo.</p>
    <p className="power_effects__description"><span>Efeito:</span> Movimento 2 (Escalar Parede) <span>• 2 pontos por graduação</span> (até 3 graduações).</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(directionalTraction);

  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // UTILIDADES
  // ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
  // Comunicação Gravitacional
  let gravitationalCommunication: Power = PowerBuilder.createCommunication('Comunicação Gravitacional', 5);
  gravitationalCommunication.extras.push(ModFactory.createSubtle(1, 'Energia Invisível'), ModFactory.createCommunicationArea());
  gravitationalCommunication.descriptionElement = <>
    <p>Você pode modular ondas gravitacionais ou partículas para transportar sinais de comunicação através de distâncias interplanetárias dentro de um sistema solar. Você pode se comunicar por bandas de frequência de rádio em um nível onde apenas detectores de gráviton especializados (ou receptores com Sentido Gravitacional, a seguir) podem captar sua comunicação.</p>
    <p>Para controladores de gravidade que não têm esse poder, é uma façanha de poder potencialmente útil para comunicações de última hora.</p>
    <p className="power_effects__description"><span>Efeito:</span> Comunicação 5, Área, Sutil 1 <span>• 26 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalCommunication);

  // Gravidade Artificial
  let artificialGravity: Power = PowerBuilder.createFeature('Gravidade Artificial: Nega ;Movimento Impedido devido à gravidade');
  artificialGravity.name = "Gravidade Artificial: Nega Movimento Impedido devido à gravidade";
  artificialGravity.affectedTrait = `Nega Movimento Impedido devido à gravidade.`;
  artificialGravity.descriptionElement = <>
    <p>Você pode criar uma área de gravidade normal da Terra em desafio à atração gravitacional prevalecente, reduzindo os efeitos de um ambiente de alta gravidade ou criando um ambiente de gravidade normal em um planetoide de baixa gravidade, estação espacial ou nave espacial, negando um nível de movimento impedido.</p>
    <p>Observe que a gravidade artificial é uma capacidade presumida de veículos espaciais, embora o Mestre seja livre para torná-la um recurso para configurações onde a gravidade zero em veículos espaciais é o padrão (ver Veículos, páginas 164-167 no Módulo Básico).</p>
    <p className="power_effects__description"><span>Efeito:</span> Característica (Negar movimento impedido devido à gravidade) <span>• 1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(artificialGravity);

  // Gravisinesia
  let gravisinesia: Power = PowerBuilder.createMoveObjects('Gravisinesia');
  gravisinesia.descriptionElement = <>
    <p>Usando a gravidade focada e direcionada, você pode mover objetos à distância, fazendo com que eles “caiam” em qualquer direção desejada em uma graduação de velocidade (graduação de efeito - graduação de massa) ou pairem sem peso no ar. Você pode mover objetos com graduações de massa igual ou inferior à sua graduação de poder. Consulte o arquivo de Poderes Cinéticos para obter mais detalhes sobre o efeito Mover Objeto e poderes semelhantes que o utilizam.</p>
    <p className="power_effects__description"><span>Efeito:</span> Mover Objetos <span>• 2 pontos por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravisinesia);

  // Levantamento em Baixa Gravidade
  let powerLiftingLowGravity: Power = PowerBuilder.createPowerLifting('Levantamento em Baixa Gravidade');
  powerLiftingLowGravity.descriptionElement = <>
    <p>Ao tocar um objeto e reduzir o efeito da gravidade sobre ele, você o torna mais leve e fácil de mover, aumentando efetivamente sua força quando se trata de levantar objetos mais pesados.</p>
    <p>Se você aliviar um objeto para qualquer pessoa levantar, aplique o modificador Afeta Outros, permitindo que você aumente a capacidade de levantamento de outros também.</p>
    <p className="power_effects__description"><span>Efeito:</span> Força Aumentada, Limitado a Levantamento de Peso <span>• 1 ponto por graduação</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(powerLiftingLowGravity);

  // Sentido Gravitacional
  let gravitationalSense: PowerOptions = PowerBuilder.createSenses('Sentido Gravitacional', OptionsFactory.sensesDetection('Gravidade'));
  gravitationalSense.descriptionElement = <>
    <p>Você pode sentir as ondas gravitacionais e o fluxo, detectando o uso dos poderes gravitacionais e efeitos semelhantes (como fontes artificiais de gravidade) com descritores de gravidade. O poder básico apenas detecta esses efeitos à distância. Também pode ser Acurado para mais 2 graduações, permitindo que ele atinja outros efeitos, e estendido para detectar distâncias maiores.</p>
    <p className="power_effects__description"><span>Efeito:</span> Sentidos (Detectar Gravidade) <span>• 2 pontos</span>.</p>
    <p><b>Material:</b> Perfis de Poder - Poderes Gravitacionais.</p>
  </>;
  powerList.push(gravitationalSense);

  return powerList;
}