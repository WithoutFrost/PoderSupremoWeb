import { ListedFeat } from "../Types/CharactersTraits/Feature";

const _EquipFeaturesList: ListedFeat[] = [
    // 0
    {
        id: 7001, 
        name: "Alarme", 
        ranked: true,
        exclusive: true, 
        hasTrait: false, 
        description: "O veículo tem um sistema de alarme que dispara quando uma tentativa não autorizada de acesso ou de ativação é feita. Um teste de Tecnologia (CD 20) pode passar o alarme. Para cada ponto de equipamento adicional, a CD aumenta em 5.",
        maxRank: -1,
    },
    // 1
    {
        id: 7002, 
        name: "Compartimentos escondidos", 
        ranked: true,
        exclusive: true, 
        hasTrait: false, 
        description: "O veículo tem compartimentos escondidos que suportam até um décimo de sua carga média. Um teste de Percepção (CD 20) permite que alguém encontre o compartimento escondido. Para cada ponto de equipamento adicional, a CD aumenta em 5.",
        maxRank: -1,
    },
    // 2
    {
        id: 7003, 
        name: "Controle remoto", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "O dono do veículo pode operá-lo remotamente usando um dispositivo de controle. Controlar um veículo remotamente exige o mesmo tipo de ação que controlá-lo no volante (normalmente uma ação de movimento).",
        maxRank: -1,
    },
    // 3
    {
        id: 7004, 
        name: "Estrepes", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "Um veículo pode ser equipado com um lançador de estrepes — cravos para danificar pneus. Ativar o lançador é uma ação padrão. Os estrepes estouram pneus de veículos comuns que passem por cima deles automaticamente (considere esses veículos “capangas”). Heróis e vilões podem fazer testes de Resistência com CD 13 para seus veículos; pneus têm Resistência 3. Um grau de falha diminui a velocidade do veículo, enquanto dois graus o imobilizam.",
        maxRank: -1,
    },
    // 4
    {
        id: 7005, 
        name: "Óleo derrapante", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "O veículo pode liberar óleo derrapante, que cobre uma área de 6 x 6 metros e força o motorista de um veículo em perseguição a fazer um teste de Veículos (CD 15) para manter o controle. Liberar o óleo derrapante é uma ação padrão.",
        maxRank: -1,
    },
    // 5
    {
        id: 7035, 
        name: "Sistema de navegação", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "O veículo é equipado com um sistema de navegação que concede um bônus de circunstância de +5 em testes de perícia relacionados com navegação.",
        maxRank: -1,
    },
];

const _EquipRoomsList: ListedFeat[] = [
    // 0
    {
        id: 7006, 
        name: "Academia", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "Uma sala para treinamento com pesos e aparelhos, com espaço para malhar, alongar e fazer exercícios semelhantes, e todas as amenidades necessárias (armários, chuveiros, etc.). Alguns QGs podem incorporar a característica academia em seu simulador de combate, para uma sala de treinamento com múltiplos propósitos. Uma academia também pode incluir uma piscina (aquecida ou não, boa para personagens aquáticos), possivelmente conectada a um corpo de água externa, à doca da base, ou a ambas, sem nenhum custo adicional.",
        maxRank: -1,
    },
    // 1
    {
        id: 7007, 
        name: "Área Comum", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "O quartel-general inclui todas as amenidades necessárias para as pessoas viverem nele. Isso normalmente significa um número de residentes igual ao nível de poder do QG vivendo confortavelmente (e possivelmente até mais, de acordo com o mestre). Inclui quartos ou suítes privativas, cozinha, sala de jantar e áreas comuns. Os personagens podem morar em um quartel-general sem esta característica por um tempo, mas provavelmente não ficarão muito confortáveis.",
        maxRank: -1,
    },
    // 2
    {
        id: 7008, 
        name: "Armadilhas Mortais", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Uma versão vilanesca da característica Sistema de Defesa são as armadilhas mortais: o covil do vilão tem uma ou mais armadilhas diabólicas para se livrar daqueles heróis intrometidos. Algumas armadilhas são projetadas como sistemas de segurança para manter os heróis do lado de fora: armas automáticas camufladas, paredes de chamas, aposentos devidamente isolados que enchem de água ou de areia, e assim por diante. Outras são voltadas para eliminar lentamente heróis capturados.</p>"
        + "<p>Perceba que não ter esta característica não significa que o vilão não pode improvisar uma armadilha dentro de seu covil - digamos, por exemplo, que ele acorrente os heróis debaixo de um foguete com a contagem regressiva em andamento, ou os abaixe lentamente para dentro de um vulcão ardente. Isso significa apenas que não há uma parte da base designada especificamente para agir como uma armadilha.</p>"
        + "<p>Perceba também que, apesar do nome, nem todas as armadilhas \"mortais\" são necessariamente letais. Algumas podem ser voltadas para meramente incapacitar e capturar intrusos (funcionando mais como um Sistema de Defesa não-letal), que permite que o vilão os interrogue... Para então talvez jogá-los em uma armadilha mortal!</p>",
        maxRank: -1,
    },
    // 3
    {
        id: 7009, 
        name: "Auto-Reparável", 
        ranked: true,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>A estrutura do quartel-general \"cura\" qualquer dano sofrido com o passar do tempo. Em essência, ela se recupera como um personagem. Caso esta característica seja comprada duas vezes, a estrutura pode até mesmo se reconstruir em uma semana se seja completamente destruída! Caso não possa se reconstruir em sua localização original, ela reaparece no local apropriado mais próximo.</p>",
        maxRank: 2,
    },
    // 4
    {
        id: 7010, 
        name: "Biblioteca", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Uma biblioteca permite o uso de perícias de Especialidade quando se faz pesquisa nela. Uma biblioteca pode consistir de material impresso (livros e periódicos), microfilme, arquivos digitais ou uma combinação dos três. Uma biblioteca pode facilitar certos testes da perícia Especialidade e conceder um bônus de circunstância para eles.</p>",
        maxRank: -1,
    },
    // 5
    {
        id: 7011, 
        name: "Camuflado", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>O quartel-general fica escondido do mundo exterior. Pode estar camuflado atrás de uma fachada falsa, ser subterrâneo ou algo parecido. Perceba que isso é em adição à característica Isolado, se houver. Um quartel-general isolado é difícil de se alcançar, enquanto um quartel-general camuflado é difícil de se encontrar. Testes de perícia para localizar o quartel-general têm sua CD aumentada em +10. Cada característica adicional aplicada aqui aumenta a CD em +5, até um máximo de +30.</p>",
        maxRank: -1,
    },
    // 6
    {
        id: 7012, 
        name: "Computador", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Um sistema de computadores modernos serve o quartel-general. Isso permite que os personagens usem sua perícia Tecnologia e o computador pode ser programado para lidar com tarefas básicas de rotina (incluindo monitorar canais de comunicação e controlar sistemas de defesa). Um sistema de computador com inteligência artificial deveria ser criado como um Capanga ou um Parceiro, talvez com o custo dividido entre os membros da equipe.</p>",
        maxRank: -1,
    },
    // 7
    {
        id: 7013, 
        name: "Comunicações", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>As características de comunicação permitem que o quartel-general receba e transmita em uma vasta gama de faixas de rádio e TV, monitore canais policiais e de emergência, coordene a comunicação entre os membros de uma equipe, e assim por diante. Isso inclui equipamento, consoles, e monitores de comunicação. O acesso do sistema a faixas de comunicação restritas depende das habilidades do usuário e de permissões de segurança. Os heróis muitas vezes têm acesso a canais especiais do governo, enquanto um teste da perícia Tecnologia (CD 25) pode conceder a um usuário acesso ilegal a sistemas restritos.</p>",
        maxRank: -1,
    },
    // 8
    {
        id: 7014, 
        name: "Doca", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Uma doca guarda veículos aquáticos e inclui acesso a uma via aquática próxima, uma cabine pressurizada ou sistema para mover os veículos para dentro e para fora da doca, e instalações de doca seca para consertar e fazer a manutenção de veículos aquáticos. O quartel-general deveria ser localizado a uma distância razoável de uma massa de água para ter esta característica.</p>",
        maxRank: -1,
    },
    // 9
    {
        id: 7015, 
        name: "Enfermaria", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Uma enfermaria consiste de camas de hospital e equipamento para o uso da perícia Tratamento. Uma enfermaria pode tratar uma quantidade de personagens igual ao nível de poder da base por vez, e pode-se presumir que tenha as instalações necessárias para lidar com qualquer fisiologia incomum que os donos da base tenham.</p>",
        maxRank: -1,
    },
    // 10
    {
        id: 7016, 
        name: "Funcionários", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>O quartel-general tem uma equipe de funcionários proporcional a seu tamanho e instalações. A equipe é formada por personagens criados e controlados pelo mestre e encarregada de cuidar do quartel-general. Assim, eles não deveriam ser considerados Capangas do(s) ocupante(s). Os funcionários de uma base podem ajudar a defendê-la em caso de ataque, mas não sairão em missões nem ajudarão com coisas fora de seus deveres. Esta característica simplesmente garante que há alguém cuidando do lugar enquanto os donos não estão em casa.</p>"
        + "<p>Perceba que os funcionários do QG não precisam ser humanos comuns. Podem ser robôs, golens mágicos, esqueletos animados, alienígenas escravizados, macacos treinados ou qualquer coisa que o mestre decida que está de acordo com o tema da base e seu(s) proprietário(s).</p>",
        maxRank: -1,
    },
    // 11
    {
        id: 7017, 
        name: "Garagem", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Uma garagem guarda veículos terrestres e inclui rampa, elevador ou outro acesso para mover veículos para dentro e para fora dela, oficinas para consertar e fazer a manutenção de veículos, e uma porta de acesso deslizante.</p>",
        maxRank: -1,
    },
    // 12
    {
        id: 7018, 
        name: "Hangar", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Um hangar guarda veículos aéreos e espaciais. Inclui entrada e/ou pista para veículos lançados dele e instalações para consertar e fazer a manutenção de veículos voadores. Para alguns QGs, as instalações de lançamento do hangar podem exigir um túnel longo ou outro acesso para o lado de fora.</p>",
        maxRank: -1,
    },
    // 13
    {
        id: 7020, 
        name: "Hermético", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Isso é parecido com a característica Isolado, exceto que o covil é hermeticamente fechado com relação ao mundo exterior em vez de isolado quanto à sua localização. Pode ser uma estrutura sem portas, janelas ou outros acessos, ou atrás de algum tipo de barreira. Apenas o proprietário do covil e seus convidados podem entrar, embora o mestre possa determinar meios pelos quais invasores possam entrar, incluindo efeitos como Viagem Dimensional, Intangibilidade, Permear, e Teleporte.</p>",
        maxRank: -1,
    },
    // 14
    {
        id: 7021,
        name: "Isolado", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Quartéis-generais com esta característica são situados em algum lugar fora do caminho, como a Antártida, o fundo do oceano, no topo de um pico montanhoso solitário, até mesmo em órbita ou na Lua. O proprietário da base não precisa se preocupar com coisas como vendedores de porta em porta ou visitantes indesejados, mas o quartel-general também fica longe da civilização (o que pode ser limitante para heróis incapazes de viajar rápido). Presume-se que o quartel-general tem todos os mecanismos de suporte vital necessários para sua localização, mas não concede aos personagens os meios de chegar na base e de sair dela. Eles precisam dos poderes apropriados, um veículo ou de uma característica de base separada.</p>",
        maxRank: -1,
    },
    // 15
    {
        id: 7022,
        name: "Laboratório", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Um laboratório é uma instalação para realizar testes ou experimentos científicos, Contém todo o equipamento científico necessário, incluindo computadores dedicados, caso o quartel-general não tenha seu próprio sistema de computador. Os personagens podem usar o laboratório para realizar pesquisas, estudar fenômenos incomuns (inclusive muitos superpoderes), e assim por diante. Um laboratório pode exigir certos testes das perícias Especialidade, Investigação, ou Tecnologia, ou conceder um bônus de circunstância a esses testes.</p>",
        maxRank: -1,
    },
    // 16
    {
        id: 7023,
        name: "Limbo Temporal", 
        ranked: true,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>O tempo dentro do quartel-general passa mais devagar ou mais rápido em comparação com a passagem normal do tempo, no mundo exterior, passando à metade ou ao dobro da razão normal. Cada aplicação adicional desta característica dobra a razão da passagem do tempo: um-quarto ou quatro vezes mais rápido, um-oitavo ou oito vezes mais rápido, e assim por diante. Esta diferença de tempo permite que o personagem dentro de um Limbo Temporal acelerado passe mais tempo planejando, construindo ou se recuperando enquanto pouco tempo passa do lado de fora, por exemplo. Por outro lado, permite que personagens em um Limbo Temporal atrasado passem grandes quantidades de tempo do lado de fora sem envelhecer, talvez até permitindo longos períodos de exílio autoimposto ou de contemplação.</p>",
        maxRank: -1,
    },
    // 17
    {
        id: 7024,
        name: "Oficina", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Uma oficina tem todas as instalações para criar várias coisas. Inclui ferramentas, bancadas, suprimentos, e assim por diante. O mestre pode decidir que certos projetos exigem oficinas especializadas (o que é uma característica adicional). Por exemplo, uma oficina pode lidar facilmente com trabalhos em madeira, em metal e com máquinas, mas pode não ser adequada para criar invenções mágicas (veja Inventando), que exige uma oficina especializada diferente.</p>",
        maxRank: -1,
    },
    // 18
    {
        id: 7025,
        name: "Portal Dimensional", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>O quartel-general tem um portal ou passagem para outra dimensão ou dimensões. Isso pode ser qualquer coisa, de uma porta de aparência inócua a um portal de alta tecnologia zunindo, cercado de monitores e equipamentos de apoio. O portal concede uma via de duas mãos para viajar para outra dimensão e de volta para casa, e pode até mesmo alcançar um número de dimensões relacionadas. De acordo com o mestre, um teste da perícia apropriada - normalmente Especialidade ou Tecnologia - pode ser exigido para operar o portal.</p>",
        maxRank: -1,
    },
    // 19
    {
        id: 7026,
        name: "Prisão (com Nulificar)", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Celas para prisioneiros, normalmente temporários, embora alguns quartéis-generais possam ter instalações de contenção permanentes. As celas são equipadas com dispositivos de Nulificar (com graduação no mesmo nível de poder do QG) ou sua Resistência básica é aumentada em 50%, e a opção deve estar de acordo com o jogador e com o mestre (ambas opções podem ser compradas como duas características separadas). Os heróis usam a prisão para conter vilões capturados até que eles possam ser entregues às autoridades, enquanto os vilões as usam para manter os heróis aprisionados até que se livrem deles em sua mais nova armadilha mortal.</p>",
        maxRank: -1,
    },
    // 20
    {
        id: 7027,
        name: "Prisão (com +50% de Resistência)", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Celas para prisioneiros, normalmente temporários, embora alguns quartéis-generais possam ter instalações de contenção permanentes. As celas são equipadas com dispositivos de Nulificar (com graduação no mesmo nível de poder do QG) ou sua Resistência básica é aumentada em 50%, e a opção deve estar de acordo com o jogador e com o mestre (ambas opções podem ser compradas como duas características separadas). Os heróis usam a prisão para conter vilões capturados até que eles possam ser entregues às autoridades, enquanto os vilões as usam para manter os heróis aprisionados até que se livrem deles em sua mais nova armadilha mortal.</p>",
        maxRank: -1,
    },
    // 21
    {
        id: 7028,
        name: "Secreto", 
        ranked: true,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Isso é parecido com a característica Camuflagem, exceto que o quartel-general não é tão camuflado quanto \"escondido à plena vista\"; sua existência como quartel-general é desconhecida. Então, por exemplo, as pessoas presumem que a casa abandonada no topo da colina ou que a velha fábrica fechada são apenas isso. Esta característica aumenta a CD de testes para descobrir o covil - normalmente começando em CD 10 - em +10, com cada aplicação adicional aumentando a CD em +5, até um máximo de +30 (para uma localização verdadeiramente \"top-secret\").</p>",
        maxRank: -1,
    },
    // 22
    {
        id: 7029,
        name: "Simulador de Combate", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Um simulador de combate é um aposento especial equipado com vários dispositivos voltados para testar os poderes e habilidades dos personagens e permite que eles treinem em situações reais de combate. No geral, um simulador de combate tem uma variedade de equipamentos que podem simular efeitos de ataque apropriados com uma graduação até o nível de poder do QG.</p>"
        + "<p>Como uma característica adicional, o simulador de combate pode projetar ilusões realistas, o que permite criar ou simular quase qualquer ambiente. Os simuladores de combate são úteis para treinar e para \"jogos de guerra\" curtos (colocando os personagens uns contra os outros ou contra simulações de oponentes). Heróis espertos também podem tentar atrair intrusos para o simulador de combate ou um intruso pode assumir o controle dos sistemas do simulador e prender os heróis nele, transformando-o em uma armadilha mortal. </p>",
        maxRank: -1,
    },
    // 23
    {
        id: 7030,
        name: "Sistema Anti-incêndio", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>O quartel-general é equipado com um sistema automático de detecção e extinção de incêndios. Qualquer chama aberta grande dispara o sistema (cuidado, heróis que usam chamas!). Ele funciona como um efeito de Nulificar Fogo 5. Um sistema de prevenção de incêndios controlado por computador pode ser programado para ignorar certas fontes de fogo, ou o sistema pode ser alterado para operar com controle manual (o que exige que alguém aperte um botão para ativá-lo).</p>",
        maxRank: -1,
    },
    // 24
    {
        id: 7031,
        name: "Sistema de Defesa", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Um sistema de defesa consiste de várias armas postadas para a defesa exterior e interior do quartel-general. Um sistema de defesa pode ter qualquer efeito de ataque desde que o custo não ultrapasse o dobro do nível de poder do QG. Seu bônus de ataque é igual ao seu nível de poder.</p>",
        maxRank: -1,
    },
    // 25
    {
        id: 7032,
        name: "Sistema de Energia", 
        ranked: false,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Um sistema de energia torna o quartel-general completamente independente da energia exterior. Ele tem seus próprios geradores (que podem ser solares, geotérmicos, nucleares, cósmicos, ou qualquer coisa que seu criador deseje). Eles fornecem toda energia que a base precisa. O quartel-general também tem um sistema de energia de emergência para o caso de os geradores falharem. Isso normalmente dura uma quantidade de horas igual ao nível de poder do QG.</p>",
        maxRank: -1,
    },
    // 26
    {
        id: 7033,
        name: "Sistema de Segurança", 
        ranked: true,
        exclusive: true, 
        hasTrait: false, 
        description: "<p>Várias trancas e alarmes protegem o quartel-general contra acesso não autorizado. Um teste de Tecnologia (CD 20) sobrepuja esses sistemas. Cada característica adicional aumenta a CD em +5, até o máximo de +40. O sistema de segurança pode estar ligado a um sistema de defesa (caso o quartel-general seja equipado com essa característica), então, disparar um alarme ativa o sistema de defesa para desabilitar ou prender o(s) intruso(s).</p>",
        maxRank: 8,
    },
    // 27
    {
        id: 7034,
        name: "Tamanho Duplo", 
        ranked: true,
        exclusive: true, 
        hasTrait: true, 
        description: "<p>O quartel-general tem duas categorias de tamanho separadas: sua categoria interior (comprada normalmente), que determina o espaço interior da estrutura, e uma categoria externa, uma ou mais categorias de tamanho menor. Em essência, o quartel-general é maior do lado de dentro do que de fora! Assim, uma casa pequena, por exemplo, poderia conter o espaço de um castelo enorme. O mestre pode até mesmo permitir categorias de tamanho além de Impressionante, com cada categoria adicional duplicando o tamanho; QGs caros poderiam ser pequenos universos em si mesmos! Pague o custo para o tamanho maior, mais esta característica, que permite que você defina o tamanho externo como qualquer categoria de tamanho menor.</p>"
        + "<p>No geral, as dimensões externas do QG não podem ser menores que uma estrutura minúscula, mais ou menos do tamanho de uma cabine telefônica (ou, digamos, de um guarda-roupa ou de uma cabine de polícia), grande o suficiente para um humano adulto atravessar o que quer que sirva como entrada da base. Quartéis-generais que não tenham uma estrutura “externa”, como uma fortaleza extradimensional acessada através de um talismã mágico, não têm esta característica, mas têm coisas como Portal Dimensional, Isolada, Hermética, e assim por diante.</p>",
        maxRank: -1,
    },
];


export {_EquipFeaturesList, _EquipRoomsList};