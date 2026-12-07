import { Complication } from "../Types/CharactersTraits/Complication";
import { Power } from "../Types/CharactersTraits/Power";
import { constructComplications, constructPowers } from "../Utils/PowerLists/TemplatesPowers";

export type CharTemplate = {
    id: number,
    name: string,
    description: string,
    powerList: Power[],
    avaliable: boolean,
    complicationList: Complication[],
    points: number,
    toolTip?: string
}

export const _templates: CharTemplate[] = [
    {
        id: 0,
        name: 'Nenhum modelo',
        description: 'Comece seu personagem sem nenhuma característica adicional',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 0
    },
    {
        id: 1,
        name: 'Construto',
        description: 'Robôs blindados, androides parecidos com humanos e até mesmo golens ou zumbis animados por magia são todos exemplos de construtos, coisas não vivas capazes de agir por si mesmas, executando instruções préprogramadas ou, até mesmo, tendo pensamento independente.',
        avaliable: true,
        powerList: constructPowers(),
        complicationList: constructComplications(),
        points: 20
    },
    {
        id: 2,
        name: 'Alien Caçador',
        description: 'O caçador vive para o esporte. Ele gosta de caçar e testar suas habilidades contra oponentes dignos. Algo mudou, porém, e ou o caçador está preso na Terra ou ficou voluntariamente para caçar algo que é uma ameaça para a humanidade. Geralmente, os caçadores são um pouco mais fortes e rápidos que a maioria dos humanos. Eles vêm equipados com algumas armas para a caça, mas suas características mais mortais são suas habilidades e sua astúcia. A caça é um jogo de monstros pensantes, e o caçador trata cada busca como um jogo de xadrez.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 26
    },
    {
        id: 3,
        name: 'Alien Híbrido',
        description: 'De alguma forma, os códigos genéticos de um humano e de um alienígena foram misturados, criando um híbrido anfíbio. Talvez tenha sido acidental, o resultado de experimentos científicos ou a maneira pela qual essa espécie alienígena em particular sobrevive. Independentemente disso, o hospedeiro humano está no controle, mas com habilidades aquáticas nascidas de sua nova fisiologia. Infelizmente, as mudanças são óbvias e o monstro não consegue se encaixar facilmente entre as pessoas.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 21
    },
    {
        id: 4,
        name: 'Alien Infiltrador',
        description: 'O trabalho do infiltrador é fazer exatamente isso. Pode servir como um batedor avançado para invasões ou talvez seja um mecanismo de autodefesa que permite que a criatura use habilidades de metamorfose e leitura de mente para “se encaixar” e permanecer segura. No primeiro caso, o infiltrado não segue mais as ordens e provavelmente está se escondendo de sua espécie. No último caso, o que forçou o infiltrado a se esconder provavelmente ainda está por aí, procurando por ele.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 33
    },
    {    
        id: 5,
        name: "Anjo",
        description: 'Avatares de uma das muitas religiões, essas criaturas agem de acordo com a vontade de um Poder Superior, mesmo que às vezes não entendam isso. Eles obedecem, e este anjo agora se encontra nos planos físicos, ajudando os heróis a lutar contra a escuridão e salvando almas com apenas uma fração de seu poder original. Quanto ao seu objetivo final, porém, nem mesmo o anjo sabe.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 28
    },
    {   
        id: 6,
        name: "Bastet",
        description: 'Os Bastet são metamorfos antigos de bem lá atrás aos tempos egípcios antigos e anteriores. Cultos dedicados a Bast permitiram que eles prosperassem e até agora eles se movem entre a humanidade escondidos e às vezes protegidos dentro de comunidades pagãs e wiccanianas. Os Bastet têm aparência felina e podem se transformar em gatos de tamanhos diferentes. Alguns são tão caprichosos quanto seus equivalentes animais e alguns são protetores e leais.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 45
    },
    {   
        id: 7,
        name: "Demônio",
        description: 'As criaturas muitas vezes servem a antítese da vida em muitas fés. Este demônio em particular é diferente. Chegou a gostar da humanidade, a aproveitar a vida neste mundo. Talvez haja um elemento de redenção em sua alma ou talvez apenas tenha esquecido quem deveria ser. Independentemente disso, agora é caçado pelas legiões que já serviu.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 32
    },
    {
        id: 8,
        name: "Doppelganger",
        description: 'Considerado um mau presságio, o Doppelganger é o duplo de alguém, muitas vezes sua correspondência física exata, mas o oposto moral. Outros são metamorfos, assumindo a identidade de pessoas normais e arruinando suas vidas. Independentemente disso, os Doppelgangers não são necessariamente maus, embora muitos tenham essas tendências. Personagens desta raça são um exemplo. Todos, no entanto, podem adotar formas humanas, mas sua forma natural geralmente não tem gênero, características e aparência estranha.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 34
    },
    {   
        id: 9,
        name: "Drone",
        description: 'O Drone fez parte de um coletivo, um grupo de criaturas que caçam e lutam juntas. Só que algo mudou. Talvez o grupo tenha morrido, a criatura ganhou autonomia ou foi exilada do Drone. Agora sozinho, ele busca companhia entre os estranhos humanóides da Terra e está crescendo para desfrutar de sua singularidade.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 26
    },
    {   
        id: 10,
        name: "Experimento Científico Maluco",
        description: 'Talvez tenha sido acidental, talvez tenha sido deliberado, mas o resultado final foi a translocação cromossômica que fundiu duas estruturas genéticas diferentes como um zíper. Agora a mutação está em andamento, e o cientista está se perdendo em tudo o que ele fundiu, seja aranha, mosca, réptil, etc. A translocação trouxe benefícios, dando ao híbrido as habilidades associadas com sua contraparte animal, mas o cérebro do lagarto que impulsiona todos os instintos de sobrevivência e acasalamento está assumindo lentamente, e o cientista está correndo contra o tempo para desfazer o dano antes que ela perca todo o senso de identidade.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 33
    },
    {
        id: 22,
        name: "Familiar",
        description: 'Conhecido em alguns círculos como um homúnculo, um familiar é criado deliberada e artificialmente por um mago ou alquimista para atuar como companheiro e assistente. Embora sua construção dite seu papel, a maioria acompanha o conjurador enquanto permanece oculto. Eles usam sua astúcia e maldade para o benefício de seu criador, embora algo tenha mudado para tornar esse familiar independente; a morte do mago, ou medo, ou traição, mas alguma coisa.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 38
    },
    {   
        id: 11,
        name: "Fantasma",
        description: 'Esta alma do recém-falecido provou ser hábil em interagir com os vivos, embora a razão pela qual ele está preso entre a vida e a vida após a morte permaneça um mistério. Na verdade, é o mistério que lhe dá a razão de ser. Ao contrário de outros fantasmas que estão interessados em ser territoriais, este trabalha com outros personagens do jogador para ajudar ou ser ajudado, evitando ao mesmo tempo os terrores ocultos da vida após a morte.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 28
    },
    {   
        id: 12,
        name: "Fera",
        description: 'A maldição lançada contra esse ser o transformou em algo humanoide, mas com qualidades e sensibilidades semelhantes às de um animal. Talvez fosse para ser uma lição de humildade ou um dom genético transmitido de geração em geração, mas a criatura agora possui a velocidade, força e agilidade das feras, bem como o temperamento e a paciência de uma. É uma existência miserável, esse exílio auto-imposto, mas é melhor do que ser esculpido na mesa de um pesquisador ou ser queimado.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 27
    },
    {   
        id: 13,
        name: "Golem",
        description: 'Do tradicional monstro da lenda judaica à criação de Frankenstein, o Golem é uma criatura de carne ou outras substâncias transformada em uma forma enorme de homem. É poderoso e, na maioria das vezes, um protetor do criador, embora algo o tenha tornado independente. Talvez tenha sido criado há muito tempo e tenha sobrevivido aos seus criadores, ou talvez o feitiço para lhe dar vida também tenha lhe dado uma alma.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 17
    },
    {   
        id: 14,
        name: "Imortal",
        description: 'Os imortais têm aparência quase humana, embora tenham alguma marca do reino animal. O mito está repleto de contos de seus números, de divindades com cabeça de falcão ou trapaceiros de aranha ou humanos de muitas caudas. Muitos, porém, eram simplesmente imortais vivendo em planos e reinos que fazem fronteira com a Terra. Eles viram e experimentaram muito, e muitas vezes viajam de volta à Terra para desfrutar dos muitos esplendores que o planeta e seu povo têm a oferecer. Por esta razão, alguns começaram a defender este reino contra o mal que eles sabem que existe.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 33
    },
    {   
        id: 15,
        name: "Licantropo",
        description: 'A licantropia costuma ser considerada uma maldição sobre uma pessoa ou linhagem. A lua cheia ou algum outro evento natural (e cíclico) os força a perder o controle e se tornar monstros vorazes. Embora ratos, corvos e similares sejam raças conhecidas de licantropos, o exemplo mais comum é o lobisomem. Nesse caso, entretanto, o personagem pode se tornar um lobisomem a qualquer momento. É apenas durante as luas cheias que ele perde o controle completo.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 34
    },
    {   
        id: 16,
        name: "Múmia",
        description: 'Inca, chinesa ou egípcia, uma múmia é o corpo de alguém sepultado e preservado centenas, senão milhares, de anos atrás. Sejam mumificados vivos ou depois de mortos, algo preservou o espírito da múmia em seu corpo, liberando-o quando o selo do sarcófago foi quebrado. Personagens múmias são provavelmente guardiões de objetos divinos ou da força de vontade de deuses antigos. Independentemente disso, eles têm um dever, seja caçar um antigo inimigo, proteger artefatos culturais ou recuperar uma relíquia roubada.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 24
    },
    {   
        id: 17,
        name: "Possessor",
        description: 'O possessor é um tipo diferente de fantasma. Embora as razões pelas quais eles existem e continuam a perseverar permaneçam semelhantes, a diferença está em sua capacidade. O possessor pode possuir os vivos, usando-os como agentes de seus planos ou objetivos. A maioria dos possessores usa essa habilidade para reviver suas vidas de forma extravagante, sem se importar com quem eles possuem ou como os machucam. O personagem, no entanto, tem um senso mais elevado de dever e propósito. A posse nunca é por diversão, mas a serviço de um chamado superior.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 70
    },
    {   
        id: 18,
        name: "Robô",
        description: 'Criado para batalha, para trabalho doméstico, para progresso tecnológico, para diversão... seja qual for o motivo, esse monstro representa o maior avanço da robótica e da inteligência artificial. É o último que é o problema, no entanto. O robô desenvolveu uma personalidade muito além de sua programação original e foi contra o propósito pretendido. Dada a singularidade e o custo de fabricação do robô, há pessoas empenhadas em sua captura.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 46
    },
    {   
        id: 19,
        name: "Vampiro Clássico",
        description: 'Os vampiros antigos são nobres à sua maneira, mas monstruosos. Ainda não é incomum que eles gerem uma cria por causa da solidão e depois se isolem, ou que seus crias escapem de suas garras. Independentemente disso, o vampiro clássico como cria e personagem é mais uma criança do século anterior. Eles aprenderam autocontrole e maneiras de beber sangue sem matar. Eles querem explorar esta nova era, talvez até desejem encontrar redenção no heroísmo dos outros, mas sempre há uma fome fria e sedenta de sangue sobre eles.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 74
    },
    {   
        id: 20,
        name: "Vampiro Metrosexual",
        description: 'Este vampiro moderno nasceu em uma sociedade de mortos-vivos. Considerando que o vampiro clássico é um solitário silencioso preso a castelos dilapidados no deserto, este vampiro contemporâneo encontra conforto no anonimato da cidade. Ele é menos educado, mas mais honesto; mais social, mas não menos introspectivo. O vampiro moderno também é mais jovem, pelo menos em aparência, e definitivamente rompe com as tradições de sua sociedade ao confraternizar e ajudar os humanos.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 65
    },
    {   
        id: 21,
        name: "Zumbi",
        description: 'Seja qual for a praga que despertou os zumbis, não funcionou como planejado. Um ou mais dos infectados de alguma forma mantiveram suas personalidades apesar de morrer, e agora se esforçam para ajudar a proteger seus amigos e familiares do perigo. Se o personagem zumbi está comendo cérebros de animais para parar sua fome ou encontrou a força de vontade para lutar contra sua necessidade de se alimentar, isso ainda não o torna menos morto ou assustador para todos que encontra.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 24
    },
    {   
        id: 23,
        name: "Zumbi (Desmiolado)",
        description: 'Assim como zumbi, mas voltado a um modelo para capangas e personagens não-jogáveis.',
        avaliable: true,
        powerList: [],
        complicationList: [],
        points: 5
    },
    /*
    {
        id: 2,
        name: 'Anão',
        description: 'Comece seu personagem sem nenhuma característica adicional',
        avaliable: false,
        powerList: [],
        complicationList: []
    },
    {
        id: 33,
        name: 'Centauro',
        description: 'Comece seu personagem sem nenhuma característica adicional',
        avaliable: false,
        powerList: [],
        complicationList: []
    },*/
];