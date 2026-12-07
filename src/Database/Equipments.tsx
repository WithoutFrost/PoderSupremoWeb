import TraitEnhancement from "../Types/CharactersTraits/TraitEnhancement";
import { Headquarter, ListedEquipment, PowerEquipment, Vehicle } from "../Types/CharactersTraits/Equipment";
import Feat from "../Types/CharactersTraits/Feature";
import { Affliction, Damage, EnhancedTrait, Power, PowerOptions, StrengthEffect } from "../Types/CharactersTraits/Power";
import * as CopyFactory from "../Utils/Builders-Factories/CopyFactory";
import { modifiersTreatment } from "../Utils/CharacterTreatment/ModifierTreatment";
import { _EquipRoomsList } from "./ConstructFeatures";
import { IDSeed } from "../Utils/IDGenerator";
import * as PowerBuilder from "../Utils/Builders-Factories/PowerBuilder";
import * as ModFactory from "../Utils/Builders-Factories/ModifiersFactory";
import * as AdvFactory from "../Utils/Builders-Factories/AdvantageFactory";
import * as OptionsFactory from "../Utils/Builders-Factories/EffectOptionsFactory";
import { Modifier } from "../Types/CharactersTraits/Modifier";

const _GeneralEquipmentList: ListedEquipment[] = [
    {
        id: 6121,
        name: "- Arranjo de Equip. - "   ,
        description: "Igual a Arranjo de Poderes, mas de Equipamentos, onde podes usar apenas um por vez.",
        descriptionElement: <>
            <p>Igual a Arranjo de Poderes, mas de Equipamentos, onde podes usar apenas um por vez.</p>
        </>,
        cost: 0,
    },
    {
        id: 6122,
        name: "- Múltiplos Equipamentos - "   ,
        description: "Adicione vários equipamentos sob um mesmo descritor, como um traje.",
        descriptionElement: <>
            <p>Adicione vários equipamentos sob um mesmo descritor, como um traje.</p>
        </>,
        cost: 0,
    },
    {
        id: 6001,
        name: "- Equipamento Personalizado -",
        description: "Um equipamento de custo personalizado.",
        descriptionElement: <><p>Um equipamento de custo personalizado.</p></>,
        cost: 0,
    },
    {
        id: 6002,
        name: "Algemas",
        description: "Amarras projetadas para prender dois membros — normalmente os pulsos — de um prisioneiro. Elas servem em qualquer humanoide médio ou pequeno. As algemas só podem ser colocadas em alvos indefesos ou que não estejam resistindo. Algemas de aço têm Resistência 9 e CD 20 para escapar usando Prestidigitação (ou Tecnologia, para arrombar a fechadura).",
        descriptionElement: <>
            <p>Amarras projetadas para prender dois membros — normalmente os pulsos — de um prisioneiro. Elas servem em qualquer humanoide médio ou pequeno. As algemas só podem ser colocadas em alvos indefesos ou que não estejam resistindo. Algemas de aço têm Resistência 9 e CD 20 para escapar usando Prestidigitação (ou Tecnologia, para arrombar a fechadura).</p>
        </>,
        cost: 1,
    },
    {
        id: 6003,
        name: "Amarras",
        description: "Amarras de plástico são parecidas com algemas; usadas em casos em que as autoridades precisam conter um grande número de pessoas e algemar todas é impraticável. Elas têm Resistência 5 e CD 20 para escapar com Prestidigitação, mas não podem ser removidas a menos que sejam cortadas ou quebradas.",
        descriptionElement: <>
            <p>Amarras de plástico são parecidas com algemas; usadas em casos em que as autoridades precisam conter um grande número de pessoas e algemar todas é impraticável. Elas têm Resistência 5 e CD 20 para escapar com Prestidigitação, mas não podem ser removidas a menos que sejam cortadas ou quebradas.</p>
        </>,
        cost: 1,
    },
    {
        id: 6004,
        name: "Binóculos",
        description: "Binóculos normais permitem que o usuário faça testes de Percepção visual à grande distância, ou com uma penalidade menor devido à distância, em efeito concedendo um bônus de equipamento de +5 para vencer parte ou toda a penalidade devido à distância.",
        descriptionElement: <>
            <p>Binóculos normais permitem que o usuário faça testes de Percepção visual à grande distância, ou com uma penalidade menor devido à distância, em efeito concedendo um bônus de equipamento de +5 para vencer parte ou toda a penalidade devido à distância.</p>
        </>,
        cost: 1,
    },
    {
        id: 6005,
        name: "Câmera Fotográfica",
        description: "Uma câmera, de filme ou digital, para bater fotografias. Você pode usá-la com as perícias de Especialidade apropriadas, como fotografia.",
        descriptionElement: <>
            <p>Uma câmera, de filme ou digital, para bater fotografias. Você pode usá-la com as perícias de Especialidade apropriadas, como fotografia.</p>
        </>,
        cost: 1,
    },
    {
        id: 6006,
        name: "Celular",
        description: "Um telefone típico, com bateria que dura aproximadamente 24 horas.",
        descriptionElement: <>
            <p>Um telefone típico, com bateria que dura aproximadamente 24 horas.</p>
        </>,
        cost: 1,
    },
    {
        id: 6123,
        name: "Celular (Smartphone)",
        description: "Um smartphone, com bateria que dura aproximadamente 24 horas, com a maioria das capacidades de um computador (pelo menos no que tange acessar a internet).",
        descriptionElement: <>
            <p>Um smartphone, com bateria que dura aproximadamente 24 horas, com a maioria das capacidades de um computador (pelo menos no que tange acessar a internet).</p>
        </>,
        cost: 2
    },
    {
        id: 6007,
        name: "Computador",
        description: "Um computador inclui monitor, teclado, mouse, modem, impressora e outros periféricos padrão, além de poder incluir coisas como scanner, de acordo com o mestre.",
        descriptionElement: <>
            <p>Um computador inclui monitor, teclado, mouse, modem, impressora e outros periféricos padrão, além de poder incluir coisas como scanner, de acordo com o mestre.</p>
        </>,
        cost: 1
    },
    {
        id: 6008,
        name: "Comunicador",
        description: "Um dispositivo do tamanho de um botão para comunicação por rádio com um alcance efetivo de mais ou menos 1 quilômetro (ou mais, caso ligado a uma rede de celular ou semelhante). Muitas equipes de heróis (e vilões) usam comunicadores.",
        descriptionElement: <>
            <p>Um dispositivo do tamanho de um botão para comunicação por rádio com um alcance efetivo de mais ou menos 1 quilômetro (ou mais, caso ligado a uma rede de celular ou semelhante). Muitas equipes de heróis (e vilões) usam comunicadores.</p>
        </>,
        cost: 1
    },
    {
        id: 6009,
        name: "Equipamento de mergulho (SCUBA)",
        description: `Um cilindro de oxigênio montado nas costas e máscara facial, usados para mergulho. O equipamento de SCUBA (Self-contained Underwater Breathing Apparatus, ou "Aparato de Respiração Subaquática Autocontido") concede duas horas de oxigênio, e personagens usando-o não precisam fazer testes de sufocamento a menos que o equipamento seja danificado ou inutilizado.`,
        descriptionElement: <>
            <p>Um cilindro de oxigênio montado nas costas e máscara facial, usados para mergulho. O equipamento de SCUBA (Self-contained Underwater Breathing Apparatus, ou "Aparato de Respiração Subaquática Autocontido") concede duas horas de oxigênio, e personagens usando-o não precisam fazer testes de sufocamento a menos que o equipamento seja danificado ou inutilizado.</p>
        </>,
        cost: 1
    },
    {
        id: 6010,
        name: "Extintor de Incêndio",
        description: "Este aparato portátil usa um raio químico para extinguir pequenos incêndios. O extintor de incêndio típico projeta químicos extintores suficientes para apagar um fogo em uma área de 3 x 3 metros com uma ação de movimento. Contém material suficiente para dois usos desse tipo.",
        descriptionElement: <>
            <p>Este aparato portátil usa um raio químico para extinguir pequenos incêndios. O extintor de incêndio típico projeta químicos extintores suficientes para apagar um fogo em uma área de 3 x 3 metros com uma ação de movimento. Contém material suficiente para dois usos desse tipo.</p>
        </>,
        cost: 1
    },
    {
        id: 6011,
        name: "Gazua Automática",
        description: "Este aparelho pequeno, parecido com uma pistola, abre trancas mecânicas baratas e médias operadas por chaves normais como um teste de rotina. Ela não afeta outras fechaduras.",
        descriptionElement: <>
            <p>Este aparelho pequeno, parecido com uma pistola, abre trancas mecânicas baratas e médias operadas por chaves normais como um teste de rotina. Ela não afeta outras fechaduras.</p>
        </>,
        cost: 1
    },
    {
        id: 6012,
        name: "GPS",
        description: "Receptores do sistema de posicionamento global usam sinais de satélites de GPS para determinar a localização do receptor dentro de um raio de uns poucos metros. Um receptor de GPS concede a seu usuário um bônus de equipamento de +5 em testes de navegação, mas no geral funciona apenas em ambientes externos.",
        descriptionElement: <>
            <p>Receptores do sistema de posicionamento global usam sinais de satélites de GPS para determinar a localização do receptor dentro de um raio de uns poucos metros. Um receptor de GPS concede a seu usuário um bônus de equipamento de +5 em testes de navegação, mas no geral funciona apenas em ambientes externos.</p>
        </>,
        cost: 1
    },
    {
        id: 6013,
        name: "Gravador de áudio",
        description: "Estes pequenos gravadores digitais (com mais ou menos o tamanho de um baralho) podem gravar até oito horas de áudio e podem ser conectados a um computador para download da gravação digital.",
        descriptionElement: <>
            <p>Estes pequenos gravadores digitais (com mais ou menos o tamanho de um baralho) podem gravar até oito horas de áudio e podem ser conectados a um computador para download da gravação digital.</p>
        </>,
        cost: 1
    },
    {
        id: 6014,
        name: "Gravador de Vídeo",
        description: "Uma câmera de mão que grava áudio e vídeo, com capacidade para até seis horas de gravação. Gravadores de vídeo custam 2 pontos, já que na prática também funcionam como gravadores de áudio.",
        descriptionElement: <>
            <p>Uma câmera de mão que grava áudio e vídeo, com capacidade para até seis horas de gravação. Gravadores de vídeo custam 2 pontos, já que na prática também funcionam como gravadores de áudio.</p>
        </>,
        cost: 1
    },
    {
        id: 6015,
        name: "Lanterna",
        description: "Lanternas negam penalidades devido à escuridão dentro da área que iluminam. A lanterna padrão projeta um raio de 9 metros de comprimento e 4,5 metros de largura na ponta do raio.",
        descriptionElement: <>
            <p>Lanternas negam penalidades devido à escuridão dentro da área que iluminam. A lanterna padrão projeta um raio de 9 metros de comprimento e 4,5 metros de largura na ponta do raio.</p>
        </>,
        cost: 1
    },
    {
        id: 6016,
        name: "Máscara de Gás",
        description: "Este aparato cobre a face e se conecta com uma garrafa de filtro químico de ar para proteger os pulmões e os olhos de gases tóxicos. Concede imunidade contra substâncias que irritam os olhos e pulmões. A garrafa do filtro aguenta 12 horas de uso.",
        descriptionElement: <>
            <p>Este aparato cobre a face e se conecta com uma garrafa de filtro químico de ar para proteger os pulmões e os olhos de gases tóxicos. Concede imunidade contra substâncias que irritam os olhos e pulmões. A garrafa do filtro aguenta 12 horas de uso.</p>
        </>,
        cost: 1
    },
    {
        id: 6017,
        name: "Microfone Escondido",
        description: "Um pequeno receptor usado como um dispositivo de escuta. Tem um alcance de transmissão de mais ou menos 1,6 quilômetros. Exige para encontrá-lo um teste de Investigação ou de Percepção contra o resultado do teste de Prestidigitação usado para escondê-lo.",
        descriptionElement: <>
            <p>Um pequeno receptor usado como um dispositivo de escuta. Tem um alcance de transmissão de mais ou menos 1,6 quilômetros. Exige para encontrá-lo um teste de Investigação ou de Percepção contra o resultado do teste de Prestidigitação usado para escondê-lo.</p>
        </>,
        cost: 1
    },
    {
        id: 6018,
        name: "Microfone Parabólico",
        description: "Este aparato traz um microfone parecido com uma arma ligado a um par de fones de ouvido. Um microfone parabólico concede um bônus de equipamento de +5 em testes de Percepção para ouvir, que supera alguns ou todos os tipos de penalidade para ouvir sons à distância, através de paredes, etc.",
        descriptionElement: <>
            <p>Este aparato traz um microfone parecido com uma arma ligado a um par de fones de ouvido. Um microfone parabólico concede um bônus de equipamento de +5 em testes de Percepção para ouvir, que supera alguns ou todos os tipos de penalidade para ouvir sons à distância, através de paredes, etc.</p>
        </>,
        cost: 1
    },
    {
        id: 6019,
        name: "Mini-rastreador",
        description: "Um pequeno transmissor de rádio com um adesivo em um dos lados. Exige um teste de ataque bem-sucedido para plantá-lo em um alvo (ou um teste de Prestidigitação para plantá-lo fora do tempo de ação). Perceber o rastreador exige um teste de Percepção com CD 20 ou contra o resultado do teste de Prestidigitação do personagem, o que for maior. O rastreador tem um alcance de transmissão de mais ou menos 3,2 quilômetros.",
        descriptionElement: <>
            <p>Um pequeno transmissor de rádio com um adesivo em um dos lados. Exige um teste de ataque bem-sucedido para plantá-lo em um alvo (ou um teste de Prestidigitação para plantá-lo fora do tempo de ação). Perceber o rastreador exige um teste de Percepção com CD 20 ou contra o resultado do teste de Prestidigitação do personagem, o que for maior. O rastreador tem um alcance de transmissão de mais ou menos 3,2 quilômetros.</p>
        </>,
        cost: 1
    },
    {
        id: 6020,
        name: "Multiferramenta",
        description: "Este dispositivo contém várias chaves de fenda diferentes, uma lâmina ou duas, abridor de latas, abridor de garrafa, lima, régua curta, tesoura, pinça, e cortadores de fios. O objeto inteiro se dobra em um útil alicate. Uma ferramenta multiuso pode diminuir a penalidade devido a testes de perícia sem a ferramenta apropriada para –2, em vez de –5. A ferramenta é útil para certas tarefas, como determinado pelo mestre, mas pode não ser útil em todas as situações.",
        descriptionElement: <>
            <p>Este dispositivo contém várias chaves de fenda diferentes, uma lâmina ou duas, abridor de latas, abridor de garrafa, lima, régua curta, tesoura, pinça, e cortadores de fios. O objeto inteiro se dobra em um útil alicate. Uma ferramenta multiuso pode diminuir a penalidade devido a testes de perícia sem a ferramenta apropriada para –2, em vez de –5. A ferramenta é útil para certas tarefas, como determinado pelo mestre, mas pode não ser útil em todas as situações.</p>
        </>,
        cost: 1,
    },
    {
        id: 6021,
        name: "Óculos contra ofuscamento",
        description: "Estas coberturas coloridas para os olhos concedem proteção contra luz cegante, o que dá um bônus de +5 em salvamentos contra ataques Pasmar visuais envolvendo luz brilhante.",
        descriptionElement: <>
            <p>Estas coberturas coloridas para os olhos concedem proteção contra luz cegante, o que dá um bônus de +5 em salvamentos contra ataques Pasmar visuais envolvendo luz brilhante.</p>
        </>,
        cost: 1,
    },
    {
        id: 6022,
        name: "Óculos de Visão Noturna",
        description: "Óculos de visão noturna usam reunião de luz passiva em condições próximas da escuridão. Eles concedem ao usuário visão no escuro — mas devido ao campo limitado de visão e à sua falta de profundidade, eles impõem uma penalidade de circunstância de –2 em testes de Percepção feitos enquanto são usados. Óculos de visão noturna exigem pelo menos um pouco de luz para operarem. Uma noite com nuvens garante luz ambiente suficiente, mas uma caverna completamente escura ou um aposento isolado, não. Para situações de escuridão total, os óculos vêm com um iluminador infravermelho que, quando ligado, opera como uma lanterna visível apenas a seu usuário (ou a qualquer um com visão infravermelha).",
        descriptionElement: <>
            <p>Óculos de visão noturna usam reunião de luz passiva em condições próximas da escuridão. Eles concedem ao usuário visão no escuro — mas devido ao campo limitado de visão e à sua falta de profundidade, eles impõem uma penalidade de circunstância de –2 em testes de Percepção feitos enquanto são usados. Óculos de visão noturna exigem pelo menos um pouco de luz para operarem. Uma noite com nuvens garante luz ambiente suficiente, mas uma caverna completamente escura ou um aposento isolado, não. Para situações de escuridão total, os óculos vêm com um iluminador infravermelho que, quando ligado, opera como uma lanterna visível apenas a seu usuário (ou a qualquer um com visão infravermelha).</p>
        </>,
        cost: 2
    },
    {
        id: 6023,
        name: "Roupas Camufladas",
        description: "Roupas com o padrão de camuflagem certa para o ambiente em questão concedem um bônus de +5 em testes de Furtividade nesse ambiente. Padrões incluem folhagem, deserto, urbano, e ártico.",
        descriptionElement: <>
            <p>Roupas com o padrão de camuflagem certa para o ambiente em questão concedem um bônus de +5 em testes de Furtividade nesse ambiente. Padrões incluem folhagem, deserto, urbano, e ártico.</p>
        </>,
        cost: 1
    },
    {
        id: 6024,
        name: "Tubo de Gás Respirável",
        description: "Um cilindro pequeno que se encaixa ao redor da boca e concede dois minutos (20 rodadas) de oxigênio, durante as quais o personagem não precisa fazer testes de sufocamento.",
        descriptionElement: <>
            <p>Um cilindro pequeno que se encaixa ao redor da boca e concede dois minutos (20 rodadas) de oxigênio, durante as quais o personagem não precisa fazer testes de sufocamento.</p>
        </>,
        cost: 1
    }
];

const _ArmorsList: ListedEquipment[] = [
    {
        id: 6025,
        name: "Couro",
        description: `<p>Podem ser camadas arcaicas de couro curtido ou uma jaqueta de couro moderna.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção 1</p>"`,
        descriptionElement: <>
            <p>Podem ser camadas arcaicas de couro curtido ou uma jaqueta de couro moderna.</p>
            <p className="power_effects__description"><span>Efeito</span>: Proteção 1.</p>
        </>,
        cost: 1
    },
    {
        id: 6026,
        name: "Cota de Malha",
        description: `<p>Uma camisa de aneis de metal entrelaçados, normalmente com um camal (capuz) para cobrir a cabeça do usuário.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção 3.</p>`,
        descriptionElement: <>
            <p>Uma camisa de aneis de metal entrelaçados, normalmente com um camal (capuz) para cobrir a cabeça do usuário.</p>
            <p className="power_effects__description"><span>Efeito</span>: Proteção 3.</p>
        </>,
        cost: 3
    },
    {
        id: 6027,
        name: "Placas",
        description: `<p>Um traje completo (e pesado!) de placas de metal articuladas, como aqueles usadas por cavaleiros medievais. Inclui elmo, manoplas (luvas) e grevas (botas).</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção 6.</p>"`,
        descriptionElement: <>
            <p>Um traje completo (e pesado!) de placas de metal articuladas, como aqueles usadas por cavaleiros medievais. Inclui elmo, manoplas (luvas) e grevas (botas).</p>
            <p className="power_effects__description"><span>Efeito</span>: Proteção 3.</p>
        </>,
        cost: 6
    },
    {
        id: 6028,
        name: "Colete Oculto",
        description: `<p>Um colete balístico que pode ser vestido sob roupas comuns. É usado por agentes, detetives e outros que precisam de proteção discreta. Um colete oculto tem o modificador Sutil.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção 2, Limitado a Balístico, Sutil.</p>"`,
        descriptionElement: <>
            <p>Um colete balístico que pode ser vestido sob roupas comuns. É usado por agentes, detetives e outros que precisam de proteção discreta. Um colete ocultotem o modificador Sutil.</p>
            <p className="power_effects__description"><span>Efeito</span>: Proteção 2, Limitado a Balístico, Sutil.</p>
        </>,
        cost: 2
    },
    {
        id: 6029,
        name: "Colete à prova de balas",
        description: `<p>Um colete balístico mais pesado, usado por policiais e soldados.</p>
        <p className="power_effects__description"><span>Efeito:</span> Proteção 4, Limitado a Balístico.</p>"`,
        descriptionElement: <>
            <p>Um colete balístico mais pesado, usado por policiais e soldados.</p>
            <p className="power_effects__description"><span>Efeito</span>: Proteção 4, Limitado a Balístico.</p>
        </>,
        cost: 2
    },
    {
        id: 6030,
        name: "Escudo Pequeno",
        description: `<p>Um escudo de mão pequeno, grande o suficiente para cobrir o antebraço do usuário.</p>
        <p className="power_effects__description"><span>Efeito:</span> Esquiva Aumentada 1, Aparar Aumentado 1.</p>`,
        descriptionElement: <>
            <p>Um escudo de mão pequeno, grande o suficiente para cobrir o antebraço do usuário.</p>
            <p className="power_effects__description"><span>Efeito</span>: Esquiva Aumentada 1, Aparar Aumentado 1.</p>
        </>,
        cost: 2
    },
    {
        id: 6031,
        name: "Escudo Médio",
        description: `<p>Um escudo maior, que cobre quase todo o braço, capaz de proteger boa parte do tronco.</p>
        <p className="power_effects__description"><span>Efeito:</span> Esquiva Aumentada 2, Aparar Aumentado 2."`,
        descriptionElement: <>
            <p>Um escudo maior, que cobre quase todo o braço, capaz de proteger boa parte do tronco.</p>
            <p className="power_effects__description"><span>Efeito</span>: Esquiva Aumentada 2, Aparar Aumentado 2.</p>
        </>,
        cost: 4
    },
    {
        id: 6032,
        name: "Escudo Grande",
        description: `<p>Um escudo capaz de cobrir mais da metade do corpo do usuário.</p>
        <p className="power_effects__description"><span>Efeito:</span> Esquiva Aumentada 3, Aparar Aumentado 3.</p>`,
        descriptionElement: <>
            <p>Um escudo capaz de cobrir mais da metade do corpo do usuário.</p>
            <p className="power_effects__description"><span>Efeito</span>: Esquiva Aumentada 3, Aparar Aumentado 3.</p>
        </>,
        cost: 6
    },
];

const _WeaponsList: ListedEquipment[] = [
    // 0
    {
        id: 6033, 
        name: "Faca", 
        description: `<p>Uma lâmina curta. Inclui facas de cozinha grandes, adagas, punhais e facas de caça, entre outras.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 1, Perigoso.</p>"`,
        descriptionElement: <>
            <p>Uma lâmina curta. Inclui facas de cozinha grandes, adagas, punhais e facas de caça, entre outras.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 1, Perigoso.</p>
        </>,
        cost: 2
    },
    // 1
    {
        id: 6034, 
        name: "Porrete", 
        description: `<p>Qualquer uma de várias armas cegas usadas para golpear, incluindo cassetetes, bastões, bordões e armas de esmagamento semelhantes.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 2.</p>`, 
        descriptionElement: <>
            <p>Qualquer uma de várias armas cegas usadas para golpear, incluindo cassetetes, bastões, bordões e armas de esmagamento semelhantes.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 2.</p>
        </>,
        cost: 2
    },
    // 2
    {
        id: 6035, 
        name: "Soqueira", 
        description: `<p>Peças de metal moldado para se encaixar por cima dos dedos, adicionam +1 de dano a seus ataques desarmados. Incluem itens semelhantes como manoplas de armadura.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 1</p>`, 
        descriptionElement: <>
            <p>Peças de metal moldado para se encaixar por cima dos dedos, adicionam +1 de dano a seus ataques desarmados. Incluem itens semelhantes como manoplas de armadura.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 1.</p>
        </>,
        cost: 1
    },
    // 3
    {
        id: 6036, 
        name: "Spray de Pimenta", 
        description: `<p>Um líquido projetado na face do alvo em uma distância perto para cegá-lo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição 1 (Resistido e Superado por Fortitude. Visão Prejudicada, Visão Desabilitada, Visão Desatenta), Limitado a um Sentido.</p>`,
        descriptionElement: <>
            <p>Um líquido projetado na face do alvo em uma distância perto para cegá-lo.</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 1 (Resistido e Superado por Fortitude. Visão Prejudicada, Visão Desabilitada, Visão Desatenta), Limitado a um Sentido.</p>
        </>,
        cost: 2
    },
    // 4
    {
        id: 6037, 
        name: "Taser", 
        description: `<p>Uma arma de atordoamento acerta o alvo com um surto de eletricidade, uma Aflição que pode tontear, atordoar e, potencialmente, incapacitar.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição 5 (Resistido e Superado por Fortitude. Tonto, Atordoado, Incapacitado).</p>`,
        descriptionElement: <>
            <p>Uma arma de atordoamento acerta o alvo com um surto de eletricidade, uma Aflição que pode tontear, atordoar e, potencialmente, incapacitar.</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 5 (Resistido e Superado por Fortitude. Tonto, Atordoado, Incapacitado).</p>
        </>,
        cost: 5
    },
    // 5
    {
        id: 6038, 
        name: "Espada", 
        description: `<p>Uma lâmina entre 45 e 75 centímetros ou mais de comprimento, com um ou dois gumes. Inclui espadas longas, katanas, sabres, cimitarras, e armas semelhantes.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 3, Perigoso.</p>"`, 
        descriptionElement: <>
            <p>Uma lâmina entre 45 e 75 centímetros ou mais de comprimento, com um ou dois gumes. Inclui espadas longas, katanas, sabres, cimitarras, e armas semelhantes.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 3, Perigoso.</p>
        </>,
        cost: 1
    },
    // 6
    {
        id: 6039, 
        name: "Lança", 
        description: `<p>Uma arma de haste com lâmina. A maioria das lanças também pode ser arremessada como um ataque à distância.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 3, Alcance.</p>`, 
        descriptionElement: <>
            <p>Uma arma de haste com lâmina. A maioria das lanças também pode ser arremessada como um ataque à distância.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 3, Alcance.</p>
        </>,
        cost: 4
    },
    // 7
    {
        id: 6040, 
        name: "Machado de Batalha", 
        description: `<p>Um machado pesado que pode ser usado com uma ou com as duas mãos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 3.</p>`, 
        descriptionElement: <>
            <p>Um machado pesado que pode ser usado com uma ou com as duas mãos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 3.</p>
        </>,
        cost: 3
    },
    // 8
    {
        id: 6041, 
        name: "Martelo de Guerra", 
        description: `<p>Um martelo ou maça pesados que podem ser usados com uma ou com as duas mãos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 3.</i>`, 
        descriptionElement: <>
            <p>Um martelo ou maça pesados que podem ser usados com uma ou com as duas mãos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 3.</p>
        </>,
        cost: 3
    },
    // 9
    {
        id: 6042, 
        name: "Chicote", 
        description: `<p>Um chicote pode acertar alvos a até 4,5 metros de distância (Alcance 3) e concede os benefícios das vantagens Agarrar Aprimorado e Derrubar Aprimorado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Alcance 3 para Dano Desarmado, Vantagens Aumentadas (Agarrar Aprimorado, Derrubar Aprimorado).</p>`, 
        descriptionElement: <>
            <p>Um chicote pode acertar alvos a até 4,5 metros de distância (Alcance 3) e concede os benefícios das vantagens Agarrar Aprimorado e Derrubar Aprimorado.</p>
            <p className="power_effects__description"><span>Efeito</span>: Alcance 3 para Dano Desarmado, Vantagens Aumentadas (Agarrar Aprimorado, Derrubar Aprimorado).</p>
        </>,
        cost: 5
    },
    // 10
    {
        id: 6043, 
        name: "Corrente", 
        description: `<p>Esta arma pode golpear alvos a até 3 metros de distância (Alcance 2) e que concede os benefícios das vantagens Agarrar Aprimorado e Derrubar Aprimorado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 2, Alcance 2, Vantagens Aumentadas (Agarrar Aprimorado, Derrubar Aprimorado).</p>"`, 
        descriptionElement: <>
            <p>Esta arma pode golpear alvos a até 3 metros de distância (Alcance 2) e que concede os benefícios das vantagens Agarrar Aprimorado e Derrubar Aprimorado.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 2, Alcance 2, Vantagens Aumentadas (Agarrar Aprimorado, Derrubar Aprimorado).</p>
        </>,
        cost: 6
    },
    // 11
    {
        id: 6044, 
        name: "Nunchaku", 
        description: `<p>Uma arma popular das artes marciais, feita com dois bastões de madeira conectados por um pedaço de corda ou corrente curtos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano baseado em Força 2, Dividido.</p>`, 
        descriptionElement: <>
            <p>Uma arma popular das artes marciais, feita com dois bastões de madeira conectados por um pedaço de corda ou corrente curtos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano baseado em Força 2, Dividido.</p>
        </>, 
        cost: 3
    },
    // 12
    {
        id: 6045, 
        name: "Serra Elétrica", 
        description: `<p>Uma ferramenta que às vezes pode ser usada como arma, especialmente contra zumbis e outros monstros. Diferente da maioria das armas de combate corpo-a-corpo, o dano causado por serras elétricas não é baseado em Força.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 6.</p>"`,
        descriptionElement: <>
            <p>Uma ferramenta que às vezes pode ser usada como arma, especialmente contra zumbis e outros monstros. Diferente da maioria das armas de combate corpo-a-corpo, o dano causado por serras elétricas não é baseado em Força.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 6.</p>
        </>, 
        cost: 6
    },
    // 13
    {
        id: 6046, 
        name: "Arco", 
        description: `<p>Embora antiquado, alguns heróis e vilões escolhem o arco como arma, e ele pode ser bastante eficaz nas mãos certas. Um personagem usando arco pode ter várias flechas com "truques" com poderes diferentes, normalmente tratados como dispositivos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 3, À Distância.</p>`,
        descriptionElement: <>
            <p>Embora antiquado, alguns heróis e vilões escolhem o arco como arma, e ele pode ser bastante eficaz nas mãos certas. Um personagem usando arco pode ter várias flechas com "truques" com poderes diferentes, normalmente tratados como dispositivos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 3, À Distância.</p>
        </>,
        cost: 6
    },
    // 14
    {
        id: 6047, 
        name: "Besta", 
        description: `<p>Similar ao arco, e usada pelas mesmas razões.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 3 À Distância.</p>"`,
        descriptionElement: <>
            <p>Similar ao arco, e usada pelas mesmas razões.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 3 À Distância.</p>
        </>,
        cost: 6
    },
    // 15
    {
        id: 6048, 
        name: "Escopeta", 
        description: `<p>Uma escopeta pode disparar de maneira dispersa, o que causa Dano 5 com Acurado 1 devido à dispersão, mas tem Dano Limitado 3 contra alvos com Proteção. Também pode disparar cartuchos sólidos que causam o mesmo dano, mas sem o bônus de Acurado e sem o Dano Limitado.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5*, À Distância.</p>`,
        descriptionElement: <>
            <p>Uma escopeta pode disparar de maneira dispersa, o que causa Dano 5 com Acurado 1 devido à dispersão, mas tem Dano Limitado 3 contra alvos com Proteção. Também pode disparar cartuchos sólidos que causam o mesmo dano, mas sem o bônus de Acurado e sem o Dano Limitado.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5*, À Distância.</p>
        </>,
        cost: 10
    },
    // 16
    {
        id: 6049, 
        name: "Fuzil de Assalto", 
        description: `<p>Fuzis projetados para uso militar, capazes tanto de um tiro por vez quanto de tiros automáticos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5, Multiataque À Distância.</p>"`,
        descriptionElement: <>
            <p>Fuzis projetados para uso militar, capazes tanto de um tiro por vez quanto de tiros automáticos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5, Multiataque À Distância.</p>
        </>,
        cost: 15
    },
    // 17
    {
        id: 6050, 
        name: "Fuzil de Precisão", 
        description: `<p>Fuzis projetados para uso à longa distância, normalmente em conjunto com uma mira telescópica ou com um sistema de mira.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5, À Distância, Perigoso.</p>`,
        descriptionElement: <>
            <p>Fuzis projetados para uso à longa distância, normalmente em conjunto com uma mira telescópica ou com um sistema de mira.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5, À Distância, Perigoso.</p>
        </>,
        cost: 11
    },
    // 18
    {
        id: 6051, 
        name: "Pistola de Apoio", 
        description: `<p>Uma arma de fogo de baixo calibre, facilmente ocultável, geralmente usada como uma arma secundária.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 2, À Distância.</p>`,
        descriptionElement: <>
            <p>Uma arma de fogo de baixo calibre, facilmente ocultável, geralmente usada como uma arma secundária.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 2, À Distância.</p>
        </>,
        cost: 4
    },
    // 19
    {
        id: 6052, 
        name: "Pistola Leve", 
        description: `<p>Uma arma de fogo comum, encontrada tanto nas mãos de policiais quanto de criminosos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 3, À Distância.</p>`,
        descriptionElement: <>
            <p>Uma arma de fogo comum, encontrada tanto nas mãos de policiais quanto de criminosos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 3, À Distância.</p>
        </>,
        cost: 6
    },
    // 20
    {
        id: 6053, 
        name: "Pistola Pesada", 
        description: `<p>Uma arma de fogo de alto calibre, usada por aqueles que querem bastante potência.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 4, À Distância.</p>"`,
        descriptionElement: <>
            <p>Uma arma de fogo de alto calibre, usada por aqueles que querem bastante potência.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 4, À Distância.</p>
        </>,
        cost: 8
    },
    // 21
    {
        id: 6054, 
        name: "Submetralhadora", 
        description: `<p>Armas automáticas compactas que disparam munição de pistola, as submetralhadoras são armas militares comuns, também usadas por criminosos com acesso a poder de fogo mais sério.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 4, Multiataque À Distância.</p>`,
        descriptionElement: <>
            <p>Armas automáticas compactas que disparam munição de pistola, as submetralhadoras são armas militares comuns, também usadas por criminosos com acesso a poder de fogo mais sério.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 4, Multiataque À Distância.</p>
        </>,
        cost: 12
    },
    // 22
    {
        id: 6055, 
        name: "Pistola Energética", 
        description: `<p>Uma pistola que dispara um feixe de energia menos poderoso.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5, À Distância.</p>"`,
        descriptionElement: <>
            <p>Uma pistola que dispara um feixe de energia menos poderoso.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5, À Distância.</p>
        </>,
        cost: 10
    },
    // 23
    {
        id: 6056, 
        name: "Fuzil Energético", 
        description: `<p>Um fuzil que dispara um feixe coeso de energia.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 8, À Distância.</p>`,
        descriptionElement: <>
            <p>Um fuzil que dispara um feixe coeso de energia.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 8, À Distância.</p>
        </>,
        cost: 16
    },
    // 24
    {
        id: 6057, 
        name: "Pistola Taser", 
        description: `<p>Uma arma de ar-comprimido que dispara um par de dardos. No impacto, eles liberam uma descarga elétrica, com um efeito de Aflição que pode tontear, atordoar ou incapacitar (salvamento de Fortitude, CD 15).</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição 5 (Resistido e Superado por Fortitude; Tonto, Atordoado, Incapacitado) À Distância.</p>"`,
        descriptionElement: <>
            <p>Uma arma de ar-comprimido que dispara um par de dardos. No impacto, eles liberam uma descarga elétrica, com um efeito de Aflição que pode tontear, atordoar ou incapacitar (salvamento de Fortitude, CD 15).</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 5 (Resistido e Superado por Fortitude; Tonto, Atordoado, Incapacitado) À Distância.</p>
        </>,
        cost: 10
    },
    // 25
    {
        id: 6058, 
        name: "Lança-Chamas", 
        description: `<p>Um lança-chamas dispara um jato ou arco de Dano de fogo com Área em forma de Cone ou de Linha que pode mudar sua configuração como um Efeito Alternativo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 6 de Área em Cone ou em Linha.</p>`,
        descriptionElement: <>
            <p>Um lança-chamas dispara um jato ou arco de Dano de fogo com Área em forma de Cone ou de Linha que pode mudar sua configuração como um Efeito Alternativo.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 6 de Área em Cone ou em Linha.</p>
        </>,
        cost: 13
    },
    // 26
    {
        id: 6059, 
        name: "Lança-Granadas", 
        description: `<p>Um lança-granadas dispara vários tipos de granadas a grande distância, normalmente granadas de fragmentação.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5, À Distância em Área Explosão.</p>`,
        descriptionElement: <>
            <p>Um lança-granadas dispara vários tipos de granadas a grande distância, normalmente granadas de fragmentação.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5, À Distância em Área Explosão.</p>
        </>, 
        cost: 15
    },
    // 27
    {
        id: 6060, 
        name: "Lança-Foguetes", 
        description: `<p>Um lança-foguetes é uma arma antitanque, mas também pode ser útil contra superseres. O alvo acertado pelo foguete resiste contra Dano 10, enquanto os outros alvos na área de explosão resistem contra Dano 7. Alguns foguetes são Penetrantes, para ajudar a superar blindagem de Proteção Impenetrável. A maioria dos lança-foguetes pode disparar apenas um ou dois tiros antes de precisarem ser recarregados (ação padrão, o que significa que o lança-foguetes não pode ser usado naquele turno).</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 10, À Distância, Dano 7 em Área Explosão.</p>`,
        descriptionElement: <>
            <p>Um lança-foguetes é uma arma antitanque, mas também pode ser útil contra superseres. O alvo acertado pelo foguete resiste contra Dano 10, enquanto os outros alvos na área de explosão resistem contra Dano 7. Alguns foguetes são Penetrantes, para ajudar a superar blindagem de Proteção Impenetrável. A maioria dos lança-foguetes pode disparar apenas um ou dois tiros antes de precisarem ser recarregados (ação padrão, o que significa que o lança-foguetes não pode ser usado naquele turno).</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 10, À Distância, Dano 7 em Área Explosão.</p>
        </>,
        cost: 27
    },
    // 28
    {
        id: 6061, 
        name: "Metralhadora", 
        description: `<p>Uma arma pesada e automática, que pode ser tanto portátil quanto usada em veículos.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 6, Multiataque À Distância.</p>`,
        descriptionElement: <>
            <p>Uma arma pesada e automática, que pode ser tanto portátil quanto usada em veículos.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 6, Multiataque À Distância.</p>
        </>,
        cost: 18
    },
    // 29
    {
        id: 6062, 
        name: "Azagaia", 
        description: `<p>Lanças leves projetadas para o arremesso, também podem ser usadas em combate corpo-a-corpo.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 2, À Distância.</p>`,
        descriptionElement: <>
            <p>Lanças leves projetadas para o arremesso, também podem ser usadas em combate corpo-a-corpo.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 2, À Distância.</p>
        </>,
        cost: 4
    },
    // 30
    {
        id: 6063, 
        name: "Boleadeira", 
        description: `<p>Um conjunto de cordas com pesos para prender um oponente com uma Aflição de Armadilha que dificulta e impede o movimento, então prende o alvo, deixando-o indefeso e imóvel.</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição 3 (Resistido por Esquiva, Superado por Dano ou Prestidigitação), À Distância.</p>`,
        descriptionElement: <>
            <p>Um conjunto de cordas com pesos para prender um oponente com uma Aflição de Armadilha que dificulta e impede o movimento, então prende o alvo, deixando-o indefeso e imóvel.</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 3 (Resistido por Esquiva, Superado por Dano ou Prestidigitação), À Distância.</p>
        </>,
        cost: 6
    },
    // 31
    {
        id: 6064, 
        name: "Bumerangue", 
        description: `<p>Uma arma de arremesso comum para heróis, o bumerangue arremessado retorna à mão do usuário, pronto para ser arremessado de novo na próxima rodada (não tanto uma Característica quando um descritor específico). Usuários de bumerangues normalmente usam esta propriedade da arma para fintar, o que permite um ataque contra um alvo vulnerável no arco de retorno no próximo turno do atacante.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 1, À Distância.</p>`,
        descriptionElement: <>
            <p>Uma arma de arremesso comum para heróis, o bumerangue arremessado retorna à mão do usuário, pronto para ser arremessado de novo na próxima rodada (não tanto uma Característica quando um descritor específico). Usuários de bumerangues normalmente usam esta propriedade da arma para fintar, o que permite um ataque contra um alvo vulnerável no arco de retorno no próximo turno do atacante.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 1, À Distância.</p>
        </>,
        cost: 2
    },
    // 32
    {
        id: 6065, 
        name: "Shuriken", 
        description: `<p>Estrelas ou cravos planos de metal para arremesso. Um shuriken pode ser arremessado em grupos como em um Multiataque. Embora sejam armas de arremesso, os shuriken não são baseados em Força por serem muito leves.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 1, Multiataque À Distância.</p>"`,
        descriptionElement: <>
            <p>Estrelas ou cravos planos de metal para arremesso. Um shuriken pode ser arremessado em grupos como em um Multiataque. Embora sejam armas de arremesso, os shuriken não são baseados em Força por serem muito leves.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 1, Multiataque À Distância.</p>
        </>,
        cost: 3
    },
    // 33
    {
        id: 6066, 
        name: "Granada de Fragmentação", 
        description: `<p>Uma granada militar comum que espalha fragmentos em todas as direções.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5, Área Explosão, À Distância.</p>`,
        descriptionElement: <>
            <p>Uma granada militar comum que espalha fragmentos em todas as direções.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5, Área Explosão, À Distância.</p>
        </>,
        cost: 15
    },
    // 34
    {
        id: 6067, 
        name: "Granada de Fumaça", 
        description: `<p>Uma granada de fumaça preenche uma área com fumaça pesada, concedendo camuflagem total contra todos os sentidos visuais.</p>
        <p className="power_effects__description"><span>Efeito:</span> Ataque de Camuflagem de Área de Nuvem À Distância 4.</p>`,
        descriptionElement: <>
            <p>Uma granada de fumaça preenche uma área com fumaça pesada, concedendo camuflagem total contra todos os sentidos visuais.</p>
            <p className="power_effects__description"><span>Efeito</span>: Ataque de Camuflagem de Área de Nuvem À Distância 4.</p>
        </>,
        cost: 12
    },
    // 35
    {
        id: 6068, 
        name: "Granada de Flash-bang", 
        description: `Uma granada militar comum que espalha fragmentos em todas as direções.
        <p className="power_effects__description"><span>Efeito:</span> Aflição 4 (Resistido e Superado por Fortitude. Visão Prejudicada, Visão Desabilitada, Visão Desatenta), Área Explosão, À Distância, Limitado a um Sentido.</p>`,
        descriptionElement: <>
            <p>Uma granada militar comum que espalha fragmentos em todas as direções.</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 4 (Resistido e Superado por Fortitude. Visão Prejudicada, Visão Desabilitada, Visão Desatenta), Área Explosão, À Distância, Limitado a um Sentido.</p>
        </>,
        cost: 16
    },
    // 36
    {
        id: 6069, 
        name: "Granada de Gás Sonífero", 
        description: `<p>Esta granada libera um gás com o efeito Aflição (Sono).</p>
        <p className="power_effects__description"><span>Efeito:</span> Aflição 4 (Resistido e Superado por Fortitude. Tonto, Atordoado, Adormecido), Área Explosão, À Distância.</p>`,
        descriptionElement: <>
            <p>Esta granada libera um gás com o efeito Aflição (Sono).</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 4 (Resistido e Superado por Fortitude. Tonto, Atordoado, Adormecido), Área Explosão, À Distância.</p>
        </>, 
        cost: 12
    },
    // 37
    {
        id: 6070, 
        name: "Granada de Gás Lacrimogêneo", 
        description: `<p>Esta granada libera uma nuvem de gás que irrita os olhos e pulmões, causando cegueira e náusea temporárias (uma Aflição que causa os efeitos tontear e deixa visualmente prejudicado, atordoado e visualmente desabilitado, e incapacitado).</p>
        <p className="power_effects__description"><span>Efeito:</span>Aflição 4 (Resistido e Superado por Fortitude. Tonto e Visão Prejudicada, Atordoado e Visão Desabilitada, Incapacitado e Visão Desatenta), Área Explosão, Condição Extra, À Distância.</p>`,
        descriptionElement: <>
            <p>Esta granada libera uma nuvem de gás que irrita os olhos e pulmões, causando cegueira e náusea temporárias (uma Aflição que causa os efeitos tontear e deixa visualmente prejudicado, atordoado e visualmente desabilitado, e incapacitado).</p>
            <p className="power_effects__description"><span>Efeito</span>: Aflição 4 (Resistido e Superado por Fortitude. Tonto e Visão Prejudicada, Atordoado e Visão Desabilitada, Incapacitado e Visão Desatenta), Área Explosão, Condição Extra, À Distância.</p>
        </>, 
        cost: 16
    },
    // 38
    {
        id: 6071, 
        name: "Dinamite", 
        description: `<p>Um explosivo comum. O dano na tabela é para uma única banana de dinamite. Sempre que dobrar a quantidade de explosivos, aumente o Dano em 1.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 5, Área Explosão, À Distância.</p>`,
        descriptionElement: <>
            <p>Um explosivo comum. O dano na tabela é para uma única banana de dinamite. Sempre que dobrar a quantidade de explosivos, aumente o Dano em 1.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 5, Área Explosão, À Distância.</p>
        </>, 
        cost: 15
    },
    // 39
    {
        id: 6072, 
        name: "Explosivo Plástico", 
        description: `<p>Outro explosivo comum, que pode ser moldado em diferentes formatos. O dano listado é para um bloco de 0,5 kg. Sempre que dobrar a quantidade de explosivo, aumente o Dano em 1.</p>
        <p className="power_effects__description"><span>Efeito:</span> Dano 10, Área Explosão, À Distância.</p>`,
        descriptionElement: <>
            <p>Outro explosivo comum, que pode ser moldado em diferentes formatos. O dano listado é para um bloco de 0,5 kg. Sempre que dobrar a quantidade de explosivo, aumente o Dano em 1.</p>
            <p className="power_effects__description"><span>Efeito</span>: Dano 10, Área Explosão, À Distância.</p>
        </>, 
        cost: 30
    },
];

const _VehiclesList: ListedEquipment[] = [
    // Terrestre
    {
        id: 6073, 
        name: "- Veículo Personalizado -", 
        descriptionElement: <>
            <p>Crie um veículo do zero, customizando todas suas características e modo de deslocamento.</p>
        </>,
        description: "Crie um veículo do zero, customizando todas suas características e modo de deslocamento.", 
        cost: 0
    },
    {
        id: 6074, 
        name: "Motocicleta", 
        descriptionElement: <>
            <p>Uma motocicleta comum, rápida e compacta. Velocidade de até 250 km por hora.</p>
        </>,
        description: "Uma motocicleta comum, rápida e compacta. Velocidade de até 250 km por hora.", 
        cost: 10
    },
    {
        id: 6075, 
        name: "Carro", 
        descriptionElement: <>
            <p>Vêm em diversas variedades. Para variações do modelo básico, adicione +1 ou +2 em Força para carros maiores, e +1 ou até +2 em Velocidade para carros esportivos ou de corrida.</p>
        </>,
        description: "Vêm em diversas variedades. Para variações do modelo básico, adicione +1 ou +2 em Força para carros maiores, e +1 ou até +2 em Velocidade para carros esportivos ou de corrida.", 
        cost: 8
    },
    {
        id: 6076, 
        name: "Carro Blindado", 
        descriptionElement: <>
            <p>Um veículo blindado maior que os comerciais, geralmente um 4x4, e mais resistente.</p>
        </>,
        description: "Um veículo blindado maior que os comerciais, geralmente um 4x4, e mais resistente.", 
        cost: 10
    },
    {
        id: 6077, 
        name: "Carro esportivo", 
        descriptionElement: <>
            <p>Normalmente, o carro esportivo é um automóvel pequeno, de dois lugares e duas portas, desenhado para resposta rápida, fácil maneabilidade, e condução de alta velocidade.</p>
        </>,
        description: "Normalmente, o carro esportivo é um automóvel pequeno, de dois lugares e duas portas, desenhado para resposta rápida, fácil maneabilidade, e condução de alta velocidade.", 
        cost: 10
    },
    {
        id: 6078, 
        name: "Viatura policial", 
        descriptionElement: <>
            <p>Viatura policial é um veículo utilizado pela polícia, para transportar agentes, chegar ao local de uma ocorrência, transportar suspeitos, patrulhar um local ou até mesmo perseguir criminosos. Geralmente, se não todos, possuem uma sirene e um espaço que separa o motorista dos passageiros traseiros.</p>
        </>,
        description: "Viatura policial é um veículo utilizado pela polícia, para transportar agentes, chegar ao local de uma ocorrência, transportar suspeitos, patrulhar um local ou até mesmo perseguir criminosos. Geralmente, se não todos, possuem uma sirene e um espaço que separa o motorista dos passageiros traseiros.", 
        cost: 10
    },
    {
        id: 6079, 
        name: "Limusine", 
        descriptionElement: <>
            <p>Limusine é um automóvel de grande porte e luxuoso. Seu chassi é geralmente estendido e são tradicionalmente de cor preta ou branca. Muito usados por reis do crime e magnatas para chegarem em seus eventos e costumam ter espaço para guardar uma arma ou duas em compartimentos escondidos</p>
        </>,
        description: "Limusine é um automóvel de grande porte e luxuoso. Seu chassi é geralmente estendido e são tradicionalmente de cor preta ou branca. Muito usados por reis do crime e magnatas para chegarem em seus eventos e costumam ter espaço para guardar uma arma ou duas em compartimentos escondidos", 
        cost: 6
    },
    {
        id: 6080, 
        name: "Caminhão", 
        descriptionElement: <>
            <p>Veículos destinados ao transporte de cargas pesadas, com quatro ou mais rodas. Sempre chegando em armazéns suspeitos na madrugada e ótimos para derrubar paredes.</p>
        </>,
        description: "Veículos destinados ao transporte de cargas pesadas, com quatro ou mais rodas. Sempre chegando em armazéns suspeitos na madrugada e ótimos para derrubar paredes.", 
        cost: 7
    },
    {
        id: 6081, 
        name: "Ônibus", 
        descriptionElement: <>
            <p>Grande veículo utilizado para o transporte coletivo de passageiros. Costuma caber vinte pessoas sentadas e quase o dobro em pé.</p>
        </>,
        description: "Grande veículo utilizado para o transporte coletivo de passageiros. Costuma caber vinte pessoas sentadas e quase o dobro em pé.", 
        cost: 8
    },
    {
        id: 6082, 
        name: "Locomotiva de Trem", 
        descriptionElement: <>
            <p>Alimentada por vapor ou diesel, a locomotiva fica montada sobre rodas e destinada a rebocar um comboio de carros ou de vagões, sobre trilhos.</p>
        </>,
        description: "Alimentada por vapor ou diesel, a locomotiva fica montada sobre rodas e destinada a rebocar um comboio de carros ou de vagões, sobre trilhos.", 
        cost: 10
    },
    {
        id: 6083, 
        name: "Blindado", 
        descriptionElement: <>
            <p>Projetados para carregar tropas, blindados vêm com um canhão menor (Dano À Distância 6, Explosão de Área 4), Resistência 8 Impenetrável. São feitos para que os soldados dentro possam disparar suas armas pessoais de trás da cobertura do blindado.</p>
        </>,
        description: "Projetados para carregar tropas, blindados vêm com um canhão menor (Dano À Distância 6, Explosão de Área 4), Resistência 8 Impenetrável. São feitos para que os soldados dentro possam disparar suas armas pessoais de trás da cobertura do blindado.", 
        cost: 37
    },
    {
        id: 6084, 
        name: "Tanque", 
        descriptionElement: <>
            <p>Veículos blindados e pesadamente armados. O tanque padrão tem Resistência Impenetrável 12 e vem equipado com um canhão (Dano À Distância 10, Explosão de Área 6) e uma metralhadora (Dano 6 Multiataque À Distância). Leva uma ação de movimento para entrar e sair de um tanque, e outra ação de movimento para ligá-lo.</p>
        </>,
        description: "Veículos blindados e pesadamente armados. O tanque padrão tem Resistência Impenetrável 12 e vem equipado com um canhão (Dano À Distância 10, Explosão de Área 6) e uma metralhadora (Dano 6 Multiataque À Distância). Leva uma ação de movimento para entrar e sair de um tanque, e outra ação de movimento para ligá-lo.", 
        cost: 65
    },
    // Aquático
    {
        id: 6085, 
        name: "Jet-ski", 
        descriptionElement: <>
            <p>A motocicleta das águas. Cabe duas pessoas.</p>
        </>,
        description: "A motocicleta das águas. Cabe duas pessoas.", 
        cost: 8
    },
    {
        id: 6086, 
        name: "Lancha", 
        descriptionElement: <>
            <p>Pequena embarcação usada no carregamento e descarregamento dos navios. Bastante comum usada de lazer e pesca.</p>
        </>,
        description: "Pequena embarcação usada no carregamento e descarregamento dos navios. Bastante comum usada de lazer e pesca.", 
        cost: 8
    },
    {
        id: 6087, 
        name: "Iate", 
        descriptionElement: <>
            <p>Maior que a lancha, um iate costuma ser destinado exclusivamente a lazer, sendo grande suficiente para caber, dependendo do modelo, até cem pessoas.</p>
        </>,
        description: "Maior que a lancha, um iate costuma ser destinado exclusivamente a lazer, sendo grande suficiente para caber, dependendo do modelo, até cem pessoas.", 
        cost: 9
    },
    {
        id: 6088, 
        name: "Lancha Militarizada", 
        descriptionElement: <>
            <p>Estas lanchas são usadas pela Guarda Costeira e pela Marinha. Normalmente são equipados com metralhadoras leves (Dano 6 Multiataque À Distância).</p>
        </>,
        description: "Estas lanchas são usadas pela Guarda Costeira e pela Marinha. Normalmente são equipados com metralhadoras leves (Dano 6 Multiataque À Distância).", 
        cost: 9
    },
    {
        id: 6089, 
        name: "Destróier", 
        descriptionElement: <>
            <p>Os principais navios da Marinha, carregando armas pesadas (Dano 10 À Distância, Explosão de Área 8).</p>
        </>,
        description: "Os principais navios da Marinha, carregando armas pesadas (Dano 10 À Distância, Explosão de Área 8).", 
        cost: 38
    },
    {
        id: 6090, 
        name: "Navio de Guerra", 
        descriptionElement: <>
            <p>Têm baterias de tiro massivas (Dano 13 À Distância, Explosão de Área 9) e blindagem pesada.</p>
        </>,
        description: "Têm baterias de tiro massivas (Dano 13 À Distância, Explosão de Área 9) e blindagem pesada.", 
        cost: 46
    },
    {
        id: 6091, 
        name: "Submarino", 
        descriptionElement: <>
            <p>São equipados com torpedos (Dano 8 À Distância, Explosão de Área 5) e muitas vezes com mísseis balísticos (Dano 15 ou mais, com Explosão de Área À Distância, não incluído no custo listado).</p>
        </>,
        description: "São equipados com torpedos (Dano 8 À Distância, Explosão de Área 5) e muitas vezes com mísseis balísticos (Dano 15 ou mais, com Explosão de Área À Distância, não incluído no custo listado).", 
        cost: 30
    },
    // Aeronaves
    {
        id: 6092, 
        name: "Helicóptero", 
        descriptionElement: <>
            <p>Aeronave muito útil para vilões escaparem de última hora. Capaz de fazer meio quilômetro em uma hora.</p>
        </>,
        description: "Aeronave muito útil para vilões escaparem de última hora. Capaz de fazer meio quilômetro em uma hora.", 
        cost: 16
    },
    {
        id: 6093, 
        name: "Helicóptero Militar", 
        descriptionElement: <>
            <p>São equipados com metralhadoras (Dano 6 Multiataque À Distância) e foguetes (Dano 9 À Distância, Explosão de Área 6).</p>
        </>,
        description: "São equipados com metralhadoras (Dano 6 Multiataque À Distância) e foguetes (Dano 9 À Distância, Explosão de Área 6).", 
        cost: 45
    },
    {
        id: 6094, 
        name: "Jato particular", 
        descriptionElement: <>
            <p>Mais compacto que outros aviões, o jato particular é o favorito para bilionários.</p>
        </>,
        description: "Mais compacto que outros aviões, o jato particular é o favorito para bilionários.", 
        cost: 19
    },
    {
        id: 6095, 
        name: "Jumbo", 
        descriptionElement: <>
            <p>Modelos mais comums visualmente de aviões, um jumbo é uma aeronave a jato usada tanto por civis e militares para transporte de passageiros e de carga.</p>
        </>,
        description: "Modelos mais comums visualmente de aviões, um jumbo é uma aeronave a jato usada tanto por civis e militares para transporte de passageiros e de carga.", 
        cost: 18
    },
    {
        id: 6096, 
        name: "Caça", 
        descriptionElement: <>
            <p>Aeronave militar para combate de outros aviões.</p>
        </>,
        description: "Aeronave militar para combate de outros aviões.", 
        cost: 66
    },
    {
        id: 6097, 
        name: "Bombardeiro", 
        descriptionElement: <>
            <p>Aeronave militar destinada ao combate de alvos terrestres.</p>
        </>,
        description: "Aeronave militar destinada ao combate de alvos terrestres.", 
        cost: 59
    },
    // Espaciais
    {
        id: 6098, 
        name: "Ônibus espacial", 
        descriptionElement: <>
            <p>O ônibus espacial é um veículo de transporte de astronautas e equipamentos até a órbita terrestre e funciona como avião quando retornado a Terra.</p>
        </>,
        description: "O ônibus espacial é um veículo de transporte de astronautas e equipamentos até a órbita terrestre e funciona como avião quando retornado a Terra.", 
        cost: 28
    },
    {
        id: 6099, 
        name: "Caça Espacial", 
        descriptionElement: <>
            <p>Um caça de guerra, mas focado em combate dentro do espaço, armado de poderosos canhões Laser (Dano À Distância 10).</p>
        </>,
        description: "Um caça de guerra, mas focado em combate dentro do espaço, armado de poderosos canhões Laser (Dano À Distância 10).", 
        cost: 56
    },
    {
        id: 6100, 
        name: "Cruzador espacial", 
        descriptionElement: <>
            <p>Naves enormes para transporte e habitação, podendo ter tamanho de bairroes inteiros. Também armado de canhões Laser (Dano À Distância 10), mas muito mais resistente, mesmo que mais lenta.</p>
        </>,
        description: "Naves enormes para transporte e habitação, podendo ter tamanho de bairroes inteiros. Também armado de canhões Laser (Dano À Distância 10), mas muito mais resistente, mesmo que mais lenta.", 
        cost: 79
    },
    {
        id: 6101, 
        name: "Nave de Guerra", 
        descriptionElement: <>
            <p>Um veículo que tem as capacidades de um caça e a resiliência de um cruzador espacial, como grandes Star Destroyers. A Nave de Guerra é armada de Torpedos Poderosos (Dano À Distância 15), capazes de aniquilar a maioria dos caças.</p>
        </>,
        description: "Um veículo que tem as capacidades de um caça e a resiliência de um cruzador espacial, como grandes Star Destroyers. A Nave de Guerra é armada de Torpedos Poderosos (Dano À Distância 15), capazes de aniquilar a maioria dos caças.", 
        cost: 93
    },
    // Exóticos
    {
        id: 6102, 
        name: "Escavador", 
        descriptionElement: <>
            <p>Veículo lento, mas com as capacidades de uma toupeira e atravessar as mais difíceis superfícies, sejam paredes ou se afundar no chão.</p>
        </>,
        description: "Veículo lento, mas com as capacidades de uma toupeira e atravessar as mais difíceis superfícies, sejam paredes ou se afundar no chão.", 
        cost: 10
    },
    {
        id: 6103, 
        name: "Máquina do Tempo", 
        descriptionElement: <>
            <p>Parecido com o veículo idealizado pelo H. G. Wells, este veículo tem a capacidade de saltar em diferentes momentos do tempo</p>
        </>,
        description: "Parecido com o veículo idealizado pelo H. G. Wells, este veículo tem a capacidade de saltar em diferentes momentos do tempo", 
        cost: 8
    },
    {
        id: 6104, 
        name: "Saltador Dimensional", 
        descriptionElement: <>
            <p>Veículo com a capacidade de saltar entre dimensões.</p>
        </>,
        description: "Veículo com a capacidade de saltar entre dimensões.", 
        cost: 8
    },
];

// Começar no 6101
const _HeadquartersList: ListedEquipment[] = [
    {
        id: 6105, 
        name: "- Quartel-General Personalizado -", 
        descriptionElement: <>
            <p>Construa seu quartel-general do zero.</p>
        </>,
        description: "Construa seu quartel-general do zero.", 
        cost: 0
    },
    {
        id: 6106, 
        name: "Armazém Abandonado", 
        descriptionElement: <>
            <p>Escondido atrás da fachada de ser apenas um armazém comum, este esconderijo é o provém de todos equipamentos para um herói trabalhando com ferramentas mecânicas de forma oculta.</p>
        </>,
        description: "Escondido atrás da fachada de ser apenas um armazém comum, este esconderijo é o provém de todos equipamentos para um herói trabalhando com ferramentas mecânicas de forma oculta.", 
        cost: 10
    },
    {
        id: 6107, name: "Arranha-Céu", 
        descriptionElement: <>
            <p>O local favorito para milionários ou bilionários super-heróicos, o Arranha-Céus é um local marcante e na vista de qualquer um na cidade. O local provê de várioas antes com necessário para estudo, construção e ainda tem segurança.</p>
        </>,
        description: "O local favorito para milionários ou bilionários super-heróicos, o Arranha-Céus é um local marcante e na vista de qualquer um na cidade. O local provê de várioas antes com necessário para estudo, construção e ainda tem segurança.", 
        cost: 17
    },
    {
        id: 6108, 
        name: "Base Lunar", 
        descriptionElement: <>
            <p>Para um super-herói (ou super-vilão) colocar uma base na lua, exige muitos recursos e paciência. A base lunar permite o seu dono estar em um ambiente isolado e com visão para todo canto da Terra.</p>
        </>,
        description: "Para um super-herói (ou super-vilão) colocar uma base na lua, exige muitos recursos e paciência. A base lunar permite o seu dono estar em um ambiente isolado e com visão para todo canto da Terra.", 
        cost: 28
    },
    {
        id: 6109, 
        name: "Base Marinha", 
        descriptionElement: <>
            <p>No fundo (ou quase) do mar, esta base fica oculta do mundo, mas seu enorme tamanho traz quase tudo que o mundo de fora pode proporcionar de segurança e conforto.</p>
        </>,
        description: "No fundo (ou quase) do mar, esta base fica oculta do mundo, mas seu enorme tamanho traz quase tudo que o mundo de fora pode proporcionar de segurança e conforto.", 
        cost: 16
    },
    {
        id: 6110, 
        name: "Covil Subterrâneo", 
        descriptionElement: <>
            <p>Favorito de super-vilões, o covil subterrâneo é um bastante equipado para qualquer tipo de invasão e todo tipo de recurso para poder sair dali quando necessário. Enorme por dentro, oculto por saídas camufladas por fora.</p>
        </>,
        description: "Favorito de super-vilões, o covil subterrâneo é um bastante equipado para qualquer tipo de invasão e todo tipo de recurso para poder sair dali quando necessário. Enorme por dentro, oculto por saídas camufladas por fora.", 
        cost: 19
    },
    {
        id: 6111, 
        name: "Fortaleza Urbana", 
        descriptionElement: <>
            <p>Perto de tudo, mas difícil de encontrar, uma fortaleza urbana é um edifício preparado para todo tipo de circunstância e pronto para enviar seus membros para a ação.</p>
        </>,
        description: "Perto de tudo, mas difícil de encontrar, uma fortaleza urbana é um edifício preparado para todo tipo de circunstância e pronto para enviar seus membros para a ação.", 
        cost: 22
    },
    {
        id: 6112, 
        name: "Mansão Senhorial", 
        descriptionElement: <>
            <p>Por trás de uma fachada de uma mansão rica, o interior apresenta um ambiente propício para os heróis descansarem e prepararem suas próximas mansões. E claro, um sofá ou outro amais do que necessário.</p>
        </>,
        description: "Por trás de uma fachada de uma mansão rica, o interior apresenta um ambiente propício para os heróis descansarem e prepararem suas próximas mansões. E claro, um sofá ou outro amais do que necessário.", 
        cost: 19
    },
    {
        id: 6114, 
        name: "Sanctum Sanctorium", 
        descriptionElement: <>
            <p>Bem localizado, o Sanctum Sanctorium é o aposento de um(a) mago(a) composto de tudo que precisa: livros arcanos, materiais de outro mundo e um ou outro golem para impedir entrada de estranhos. Pequeno por fora, três vezes maior por dentro.</p>
        </>,
        description: "Bem localizado, o Sanctum Sanctorium é o aposento de um(a) mago(a) composto de tudo que precisa: livros arcanos, materiais de outro mundo e um ou outro golem para impedir entrada de estranhos. Pequeno por fora, três vezes maior por dentro.", 
        cost: 12
    },
    {
        id: 6113, 
        name: "Satélite em Órbita", 
        descriptionElement: <>
            <p>Flutuando no espaço, resite uma base que gira ao redor da Terra. Com vista para tudo e uma estrutura imensurável, o satélite em órbita apresenta toda isolação necessária para fugir do mundo, com todo equipamento necessário para monitorá-lo.</p>
        </>,
        description: "Flutuando no espaço, resite uma base que gira ao redor da Terra. Com vista para tudo e uma estrutura imensurável, o satélite em órbita apresenta toda isolação necessária para fugir do mundo, com todo equipamento necessário para monitorá-lo.", 
        cost: 25
    },
];

function setStandardEquipment() {
    setWeapons();
    setVehicles();
    setHeadquarters();
}

function setArmors(): PowerEquipment[] {
    // Couro
    let leatherArmor: PowerEquipment = new PowerEquipment(_ArmorsList[0], PowerBuilder.createProtection('Couro', 1), true);
    // Cota de Malha
    let chainMail: PowerEquipment = new PowerEquipment(_ArmorsList[1], PowerBuilder.createProtection('Cota de Malha', 3), true);
    // Placas
    let plateArmor: PowerEquipment = new PowerEquipment(_ArmorsList[2], PowerBuilder.createProtection('Placas', 6), true);
    // Colete Oculto
    let hiddenVestPWR: Power = PowerBuilder.createProtection('Colete Oculto', 2);
    hiddenVestPWR.flats = [ModFactory.createSubtle(1, 'Per CD 20')];
    hiddenVestPWR.flaws = [ModFactory.createLimited(1, 'Apenas balístico')];
    
    let hiddenVest: PowerEquipment = new PowerEquipment(_ArmorsList[3], hiddenVestPWR, true);

    // Colete a Prova de balas
    let bulletProofPWR: Power = PowerBuilder.createProtection('Colete a Prova de Balas', 4);
    bulletProofPWR.flaws = [ModFactory.createLimited(1, 'Apenas balístico')];
    let bulletProofVest: PowerEquipment = new PowerEquipment(_ArmorsList[4], bulletProofPWR, true);

    // Escudo Pequeno
    let smallShieldPWR: EnhancedTrait = PowerBuilder.createEnhancedTrait('Escudo Pequeno', new TraitEnhancement(2001, 'Esquiva'), new TraitEnhancement(2002, 'Aparar'));
    
    let smallShield: PowerEquipment = new PowerEquipment(_ArmorsList[5], smallShieldPWR, true);

    // Escudo Médio
    let mediumShieldPWR: EnhancedTrait = PowerBuilder.createEnhancedTrait('Escudo Médio', new TraitEnhancement(2001, 'Esquiva', 2), new TraitEnhancement(2002, 'Aparar', 2));

    let mediumShield: PowerEquipment = new PowerEquipment(_ArmorsList[6], mediumShieldPWR, true);

    // Escudo Grande
    let greatShieldPWR: EnhancedTrait = PowerBuilder.createEnhancedTrait('Escudo Grande', new TraitEnhancement(2001, 'Esquiva', 3), new TraitEnhancement(2002, 'Aparar', 3));

    let greatShield: PowerEquipment = new PowerEquipment(_ArmorsList[7], greatShieldPWR, true);
    
    return [leatherArmor, chainMail, plateArmor, hiddenVest, bulletProofVest, smallShield, mediumShield, greatShield];
}

function setWeapons(): PowerEquipment[] {
    let outputEquips: PowerEquipment[] = [];

    // 0- Faca
    let knifePWR: Damage = PowerBuilder.createDamage('Faca', 1, 1, true);
    knifePWR.flats = [ModFactory.createDangerous()];
    knifePWR.descriptors.push(PowerBuilder.createDescriptor('Perfurante'))
    outputEquips.push(new PowerEquipment(_WeaponsList[0], knifePWR, true));

    // 1- Porrete
    let clubPWR: Damage = PowerBuilder.createDamage('Porrete', 1, 2, true);
    clubPWR.descriptors.push(PowerBuilder.createDescriptor('Contundente'));
    outputEquips.push(new PowerEquipment(_WeaponsList[1], knifePWR, true));

    // 2- Soqueira
    let brassKnucklesPWR: Damage = PowerBuilder.createDamage('Soqueira', 1, 1, true);
    brassKnucklesPWR.descriptors.push(PowerBuilder.createDescriptor('Contundente'))
    outputEquips.push(new PowerEquipment(_WeaponsList[2], brassKnucklesPWR, true));


    // 3- Spray de Pimenta
    let pepperSprayPWR: Affliction = PowerBuilder.createAffliction('Spray de Pimenta', 1, 1, 'Fortitude', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
    pepperSprayPWR.enhancedAdvantages = [AdvFactory.createImprovedCritical(1, pepperSprayPWR.id)];
    pepperSprayPWR.flaws.push(ModFactory.createLimited(1, 'Apenas Visão'));
    pepperSprayPWR.descriptors.push(PowerBuilder.createDescriptor('Químico'));
    outputEquips.push(new PowerEquipment(_WeaponsList[3], pepperSprayPWR, true));

    // 4- Taser
    let taserPWR: Affliction = PowerBuilder.createAffliction('Taser', 1, 5, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    taserPWR.descriptors.push(PowerBuilder.createDescriptor('Elétrico'));
    outputEquips.push(new PowerEquipment(_WeaponsList[4], taserPWR, true));

    // 5- Espada
    let swordPWR: Damage = PowerBuilder.createDamage('Espada', 1, 3, true);
    swordPWR.flats.push(ModFactory.createDangerous());
    swordPWR.descriptors.push(PowerBuilder.createDescriptor('Cortante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[5], swordPWR, true));

    // 6- Lança
    let spearPWR: Damage = PowerBuilder.createDamage('Espada', 1, 3, true);
    spearPWR.flats.push(ModFactory.createReach());
    spearPWR.descriptors.push(PowerBuilder.createDescriptor('Cortante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[6], spearPWR, true));

    // 7- Machado de Batalha
    let battleAxePWR: Damage = PowerBuilder.createDamage('Machado de Batalha', 1, 3, true);
    battleAxePWR.descriptors.push(PowerBuilder.createDescriptor('Cortante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[7], battleAxePWR, true));

    // 8- Martelo de Guerra
    let warHammerPWR: Damage = PowerBuilder.createDamage('Martelo de Guerra', 1, 3, true);
    warHammerPWR.descriptors.push(PowerBuilder.createDescriptor('Contundente'));
    outputEquips.push(new PowerEquipment(_WeaponsList[8], warHammerPWR, true));

    // 9- Chicote
    let whipPWR: StrengthEffect = PowerBuilder.createStrengthEffects('Chicote');
    whipPWR.flats.push(ModFactory.createReach(3));
    whipPWR.enhancedAdvantages = [AdvFactory.createImprovedGrab(), AdvFactory.createImprovedTrip()];
    outputEquips.push(new PowerEquipment(_WeaponsList[9], whipPWR, true));

    // 10- Corrente
    let chainPWR: StrengthEffect = PowerBuilder.createStrengthEffects('Corrente');
    chainPWR.flats.push(ModFactory.createReach(2));
    chainPWR.enhancedAdvantages = [AdvFactory.createImprovedGrab(), AdvFactory.createImprovedTrip()];
    outputEquips.push(new PowerEquipment(_WeaponsList[10], whipPWR, true));

    // 11- Nunchaku
    let nunchakuPWR: Damage = PowerBuilder.createDamage('Nunchaku', 1, 2, true);
    nunchakuPWR.flats.push(ModFactory.createSplit());
    nunchakuPWR.descriptors.push(PowerBuilder.createDescriptor('Contundente'));
    outputEquips.push(new PowerEquipment(_WeaponsList[11], nunchakuPWR, true));

    // 12- Serra Elétrica
    let chainsawPWR: Damage = PowerBuilder.createDamage('Serra Elétrica', 1, 6, false);
    chainsawPWR.flats.push(ModFactory.createDangerous());
    chainsawPWR.descriptors.push(PowerBuilder.createDescriptor('Cortante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[12], chainsawPWR, true));

    // 13- Arco
    let bowPWR: Damage = PowerBuilder.createDamage('Arco', 2, 3);
    bowPWR.descriptors.push(PowerBuilder.createDescriptor('Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[13], bowPWR, true));

    // 14- Besta
    let crossbowPWR: Damage = PowerBuilder.createDamage('Besta', 2, 3);
    crossbowPWR.flats.push(ModFactory.createDangerous());
    crossbowPWR.descriptors.push(PowerBuilder.createDescriptor('Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[14], crossbowPWR, true));

    // 15- Escopeta - NECESSITA DE GRADUAÇÕES PARCIAIS
    let shotgunPWR: Damage = PowerBuilder.createDamage('Escopeta', 2, 5);
    shotgunPWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[15], shotgunPWR, true));

    // 16- Fuzil de Assalto
    let assaultRiflePWR: Damage = PowerBuilder.createDamage('Fuzil de Assalto', 2, 5);
    assaultRiflePWR.extras.push(ModFactory.createMultiattack());
    assaultRiflePWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[16], assaultRiflePWR, true));

    // 17- Fuzil de Precisão
    let sniperRiflePWR: Damage = PowerBuilder.createDamage('Fuzil de Precisão', 2, 5);
    sniperRiflePWR.flats.push(ModFactory.createExtendedReach());
    sniperRiflePWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[17], sniperRiflePWR, true));

    // 18- Pistola de Apoio
    let backupPistolPWR: Damage = PowerBuilder.createDamage('Pistola de Apoio', 2, 2);
    backupPistolPWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[18], backupPistolPWR, true));

    // 19- Pistola Leve
    let lightPistolPWR: Damage = PowerBuilder.createDamage('Pistola Leve', 2, 3);
    lightPistolPWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[19], lightPistolPWR, true));

    // 20- Pistola Pesada
    let heavyPistolPWR: Damage = PowerBuilder.createDamage('Pistola Pesada', 2, 4);
    heavyPistolPWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[20], heavyPistolPWR, true));

    // 21- Submetralhadora
    let submachineGunPWR: Damage = PowerBuilder.createDamage('Submetralhadora', 2, 4);
    submachineGunPWR.extras.push(ModFactory.createMultiattack());
    submachineGunPWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[21], submachineGunPWR, true));

    // 22- Pistola Energética
    let energyPistolPWR: Damage = PowerBuilder.createDamage('Pistola de Energia', 2, 5);
    energyPistolPWR.descriptors.push(...PowerBuilder.createDescriptors('Energético', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[22], energyPistolPWR, true));

    // 23- Fuzil energético
    let energyRiflePWR: Damage = PowerBuilder.createDamage('Rifle de Energia', 2, 8);
    energyRiflePWR.descriptors.push(...PowerBuilder.createDescriptors('Energético', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[23], energyRiflePWR, true));

    // 24- Pistola Taser
    let taserPistol: Affliction = PowerBuilder.createAffliction('Taser', 2, 5, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Incapacitado');
    taserPistol.descriptors.push(PowerBuilder.createDescriptor('Elétrico'));
    outputEquips.push(new PowerEquipment(_WeaponsList[24], taserPistol, true));

    // 25- Lança-Chamas
    let flamethrowerPWR: Damage = PowerBuilder.createDamage('Lança-Chamas em Cone', 1, 6, false);
    flamethrowerPWR.extras.push(ModFactory.createArea(1, 'Cone'));
    flamethrowerPWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    
    let altFlamethrowerPWR: Damage  = PowerBuilder.createDamage('Lança-Chamas em Linha', 1, 6, false);
    altFlamethrowerPWR.extras.push(ModFactory.createArea(1, 'Linha'));
    altFlamethrowerPWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    altFlamethrowerPWR.isAlternateEffect = true;
    altFlamethrowerPWR.isActive = false;
    flamethrowerPWR.alternateEffects.push(altFlamethrowerPWR);
    outputEquips.push(new PowerEquipment(_WeaponsList[25], flamethrowerPWR, true));

    // 26- Lança-Granadas
    let granadeLauncherPWR: Damage = PowerBuilder.createDamage('Lança-Granadas', 2, 5);
    granadeLauncherPWR.extras.push(ModFactory.createArea(1, 'Explosão'));
    granadeLauncherPWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    outputEquips.push(new PowerEquipment(_WeaponsList[26], granadeLauncherPWR, true));

    // 27- Lança-Foguetes
    let rocketLauncherPWR: Damage = PowerBuilder.createDamage('Lança-Foguetes', 2, 10);
    rocketLauncherPWR.extras.push(ModFactory.createArea(1, 'Explosão'));
    rocketLauncherPWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    outputEquips.push(new PowerEquipment(_WeaponsList[27], rocketLauncherPWR, true));

    // 28- Metralhadora
    let heavyMachineGunPWR: Damage = PowerBuilder.createDamage('Metralhadora', 2, 6);
    heavyMachineGunPWR.extras.push(ModFactory.createMultiattack());
    heavyMachineGunPWR.descriptors.push(...PowerBuilder.createDescriptors('Balístico', 'Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[28], heavyMachineGunPWR, true));

    // 29- Azagaia
    let javelinPWR: Damage = PowerBuilder.createDamage('Azagaia', 2, 2);
    javelinPWR.descriptors.push(PowerBuilder.createDescriptor('Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[29], javelinPWR, true));

    // 30- Boleadeira
    let bolasPWR: Affliction = PowerBuilder.createAffliction('Boleadeira', 2, 3, 'Esquiva', 'Dano ou Prestidigitação', 'Impedido e Vulnerável', 'Imobilizado e Indefeso');
    bolasPWR.extras.push(ModFactory.createCumulative(), ModFactory.createExtraCondition());
    bolasPWR.flaws.push(ModFactory.createLimitedDegree());
    outputEquips.push(new PowerEquipment(_WeaponsList[30], bolasPWR, true));

    // 31- Bumerangue
    let bumeranguePWR: Damage = PowerBuilder.createDamage('Bumerangue', 2, 1);
    bumeranguePWR.descriptors.push(PowerBuilder.createDescriptor('Contundente'));
    outputEquips.push(new PowerEquipment(_WeaponsList[31], bumeranguePWR, true));

    // 32- Shuriken
    let shurikenPWR: Damage = PowerBuilder.createDamage('Shuriken', 2, 1);
    shurikenPWR.extras.push(ModFactory.createMultiattack());
    shurikenPWR.descriptors.push(PowerBuilder.createDescriptor('Perfurante'));
    outputEquips.push(new PowerEquipment(_WeaponsList[32], shurikenPWR, true));

    // 33- Granada de Fragmentação
    let fragmentationGranadePWR: Damage = PowerBuilder.createDamage('Granada de Fragmentação', 2, 5);
    fragmentationGranadePWR.extras.push(ModFactory.createArea(1, 'Explosão'));
    fragmentationGranadePWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    outputEquips.push(new PowerEquipment(_WeaponsList[33], fragmentationGranadePWR, true));

    // 34- Granada de Fumaça
    let smokeGranadePWR: PowerOptions = PowerBuilder.createConcealment('Granada de Fumaça', OptionsFactory.concealOneVisual('Visão Normal'));
    smokeGranadePWR.extras.push(ModFactory.createAttack('Esquiva'), ModFactory.createArea(1, 'Nuvem'));
    modifiersTreatment(smokeGranadePWR, ...smokeGranadePWR.extras);
    outputEquips.push(new PowerEquipment(_WeaponsList[34], smokeGranadePWR, true));

    // 35- Granada de Flash-bang
    let flashbangPWR: Affliction = PowerBuilder.createAffliction('Granada de Flash-bang', 2, 4, 'Esquiva', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
    flashbangPWR.extras.push(ModFactory.createCumulative());
    flashbangPWR.flaws.push(ModFactory.createLimited(1, 'Apenas um Sentido'));
    outputEquips.push(new PowerEquipment(_WeaponsList[35], flashbangPWR, true));

    // 36- Granada de Gás Sonífero
    let sleepdGasPWR: Affliction = PowerBuilder.createAffliction('Granada de Gás Sonífero', 2, 4, 'Fortitude', 'Fortitude', 'Tonto', 'Atordoado', 'Adormecido');
    sleepdGasPWR.extras.push(ModFactory.createArea(1, 'Nuvem'));
    outputEquips.push(new PowerEquipment(_WeaponsList[36], sleepdGasPWR, true));

    // 37- Granada de Gás Lacrimogêneo
    let tearGasPWR: Affliction = PowerBuilder.createAffliction('Granada de Gás Lacrimogêneo', 2, 4, 'Fortitude', 'Fortitude', 'Tonto e Visão Prejudicada', 'Atordoado e Visão Desabilitada', 'Incapacitado');
    tearGasPWR.extras.push(ModFactory.createArea(1, 'Nuvem'), ModFactory.createExtraCondition());
    outputEquips.push(new PowerEquipment(_WeaponsList[37], tearGasPWR, true));

    // 38- Dinamite
    let dynamitePWR: Damage = PowerBuilder.createDamage('Dinamite', 2, 5);
    dynamitePWR.extras.push(ModFactory.createArea(1, 'Explosão'));
    dynamitePWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    outputEquips.push(new PowerEquipment(_WeaponsList[38], dynamitePWR, true));

    // 39- Explosivo Plástico
    let plasticExplosivePWR: Damage = PowerBuilder.createDamage('Dinamite', 2, 10);
    plasticExplosivePWR.extras.push(ModFactory.createArea(1, 'Explosão'));
    plasticExplosivePWR.descriptors.push(PowerBuilder.createDescriptor('Fogo'));
    outputEquips.push(new PowerEquipment(_WeaponsList[39], plasticExplosivePWR, true));

    return outputEquips;
}

// Start: 6024
const _Armors: PowerEquipment[] = setArmors();

// Start 6029
const _Weapons: PowerEquipment[] = setWeapons();

// 31 itens.
const _Vehicles: Vehicle[] = [
    // Custom
    new Vehicle(_VehiclesList[0]), new Vehicle(_VehiclesList[1]), 
    new Vehicle(_VehiclesList[2]), new Vehicle(_VehiclesList[3]), 
    new Vehicle(_VehiclesList[4]), new Vehicle(_VehiclesList[5]), 
    new Vehicle(_VehiclesList[6]), new Vehicle(_VehiclesList[7]), 
    new Vehicle(_VehiclesList[8]), new Vehicle(_VehiclesList[9]), 
    new Vehicle(_VehiclesList[10]), new Vehicle(_VehiclesList[11]), 
    new Vehicle(_VehiclesList[12]), new Vehicle(_VehiclesList[13]), 
    new Vehicle(_VehiclesList[14]), new Vehicle(_VehiclesList[15]), 
    new Vehicle(_VehiclesList[16]), new Vehicle(_VehiclesList[17]), 
    new Vehicle(_VehiclesList[18]), new Vehicle(_VehiclesList[19]), 
    new Vehicle(_VehiclesList[20]), new Vehicle(_VehiclesList[21]), 
    new Vehicle(_VehiclesList[22]), new Vehicle(_VehiclesList[23]), 
    new Vehicle(_VehiclesList[24]), new Vehicle(_VehiclesList[25]), 
    new Vehicle(_VehiclesList[26]), new Vehicle(_VehiclesList[27]), 
    new Vehicle(_VehiclesList[28]), new Vehicle(_VehiclesList[29]), 
    new Vehicle(_VehiclesList[30]), new Vehicle(_VehiclesList[31]),
];

function setVehicles(): Vehicle[] {
    let vehicleList: Vehicle[] = [];

    let burstArea: Modifier = ModFactory.createArea(1, 'Explosão');

    // 1 - Motocicleta F 1 V 6 D 10 R 8
    _Vehicles[1].strength = 1;
    _Vehicles[1].toughness = 8;
    _Vehicles[1].powers = [PowerBuilder.createSpeed('Velocidade', 6)];
    vehicleList.push(_Vehicles[1]);

    // 2 - Carro Grande	Grande		F 5 V 5 D 8 R 8
    _Vehicles[2].sizeID = 1;
    _Vehicles[2].strength = 5;
    _Vehicles[2].toughness = 8;
    _Vehicles[2].powers = [PowerBuilder.createSpeed('Velocidade', 5)];
    vehicleList.push(_Vehicles[2]);

    // 3 - Carro Blindado 	Enorme		F  8 V 5 D 6 R 12
    _Vehicles[3].sizeID = 3;
    _Vehicles[3].toughness = 12;
    _Vehicles[3].powers = [PowerBuilder.createSpeed('Velocidade', 5)];
    vehicleList.push(_Vehicles[3]);

    // 4 - Carro Esportivo	Grande		F  5 V 6 D 9 R 8
    _Vehicles[4].sizeID = 1;
    _Vehicles[4].strength = 5;
    _Vehicles[4].toughness = 8;
    _Vehicles[4].powers = [PowerBuilder.createSpeed('Velocidade', 6)];
    vehicleList.push(_Vehicles[4]);

    // 5 - Viatura		Grande		F  6 V 6 D 8 R 9
    _Vehicles[5].sizeID = 1;
    _Vehicles[5].strength = 6;
    _Vehicles[5].toughness = 9;
    _Vehicles[5].powers = [PowerBuilder.createSpeed('Velocidade', 6)];
    vehicleList.push(_Vehicles[5]);

    // 6 - Limusine 	Enorme		F  9 V 5 D 6 R 9
    _Vehicles[6].sizeID = 2;
    _Vehicles[6].strength = 9;
    _Vehicles[6].powers = [PowerBuilder.createSpeed('Velocidade', 5)];
    vehicleList.push(_Vehicles[6]);

    // 7 - Caminhão	    Enorme		F  9 V 5 D 6 R 9
    _Vehicles[7].sizeID = 2;
    _Vehicles[7].strength = 9;
    _Vehicles[7].powers = [PowerBuilder.createSpeed('Velocidade', 5)];
    vehicleList.push(_Vehicles[7]);

    // 8 - Ônibus		Descomunal	F 12 V 5 D 4 R 11
    _Vehicles[8].sizeID = 3;
    _Vehicles[8].powers = [PowerBuilder.createSpeed('Velocidade', 5)];
    vehicleList.push(_Vehicles[8]);

    // 9 - Locomotiva	Enorme		F 10 V 5 D 6 R 10
    _Vehicles[9].sizeID = 2;
    _Vehicles[9].strength = 10;
    _Vehicles[9].toughness = 10;
    _Vehicles[9].powers = [PowerBuilder.createSpeed('Velocidade', 5)];
    vehicleList.push(_Vehicles[9]);

    // 10 - Blindado	Enorme		F 12 V 4 D 6 R 12
    let apcDamage: Damage = PowerBuilder.createDamage('Canhão', 2, 6);
    apcDamage.extras.push({...burstArea, parcial: 8});
    apcDamage.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[10].sizeID = 1;
    _Vehicles[10].strength = 12;
    _Vehicles[10].toughness = 12;
    _Vehicles[10].powers = [
        PowerBuilder.createSpeed('Velocidade', 4), 
        apcDamage, 
        PowerBuilder.createImperviousDefense('Resistência Impenetrável', 8, 'Resistência')
    ];
    vehicleList.push(_Vehicles[10]);

    // 11 - Tanque		Enorme		F 10 V 4 D 6 R 12
    let tankCannon: Damage = PowerBuilder.createDamage('Canhão', 2, 10);
    tankCannon.extras.push({...burstArea, parcial: 6});
    tankCannon.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[11].sizeID = 1;
    _Vehicles[11].strength  = 10;
    _Vehicles[11].toughness = 12;
    _Vehicles[11].powers = [
        PowerBuilder.createSpeed('Velocidade', 4), 
        tankCannon, 
        PowerBuilder.createImperviousDefense('Resistência Impenetrável', 12, 'Resistência')
    ];
    vehicleList.push(_Vehicles[11]);

    // 12 - Jet-ski		Médio		F  1 V 5 D 10 R 7
    _Vehicles[12].sizeID = 0;
    _Vehicles[12].strength = 1;
    _Vehicles[12].toughness = 7;
    _Vehicles[12].powers = [PowerBuilder.createSwimming('Natação', 5)];
    vehicleList.push(_Vehicles[12]);

    // 13 - Lancha		Grande		F  6 V 6 D 8 R 7
    _Vehicles[13].sizeID = 1;
    _Vehicles[13].strength = 6;
    _Vehicles[13].powers = [PowerBuilder.createSwimming('Natação', 6)];
    vehicleList.push(_Vehicles[13]);

    // 14 - Iate		Descomunal	F 10 V 5 D 6 R 9
    _Vehicles[14].sizeID = 3;
    _Vehicles[14].strength = 10;
    _Vehicles[14].powers = [PowerBuilder.createSwimming('Natação', 5)];
    vehicleList.push(_Vehicles[14]);

    // 15 - Cúter 		Descomunal	F 13 V 5 D 4 R 12
    let cuterMachineGun: Damage = PowerBuilder.createDamage('Metralhadora', 2, 6);
    cuterMachineGun.extras.push(ModFactory.createMultiattack());
    cuterMachineGun.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Perfurante"}];

    _Vehicles[15].sizeID = 3;
    _Vehicles[15].strength = 13;
    _Vehicles[15].toughness = 12;
    _Vehicles[15].powers = [PowerBuilder.createSwimming('Natação', 5), cuterMachineGun];
    vehicleList.push(_Vehicles[15]);

    // 16 - Destróier	Colossal	F 16 V 5 D 2 R 14
    let destroyerWeapon: Damage = PowerBuilder.createDamage('Canhão', 2, 10);
    destroyerWeapon.extras.push({...burstArea, parcial: 8});
    destroyerWeapon.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[16].sizeID = 3;
    _Vehicles[16].strength = 16;
    _Vehicles[16].toughness = 14;
    _Vehicles[16].powers = [PowerBuilder.createSwimming('Natação', 5), destroyerWeapon];
    vehicleList.push(_Vehicles[16]);

    // 17 - Navio Guerra Incrível	F 20 V 5 D 0 R 16
    let warshipWeapon: Damage = PowerBuilder.createDamage('Canhão', 2, 13);
    warshipWeapon.extras.push({...burstArea, parcial: 9});
    warshipWeapon.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[17].sizeID = 5;
    _Vehicles[17].toughness = 16;
    _Vehicles[17].powers = [PowerBuilder.createSwimming('Natação', 5), warshipWeapon];
    vehicleList.push(_Vehicles[17]);

    // 18 - Submarino	Colossal	F 16 V 5 D 2 R 13
    let submarineWeapon: Damage = PowerBuilder.createDamage('Míssil', 8);
    submarineWeapon.extras.push({...burstArea, parcial: -3});
    submarineWeapon.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[18].sizeID = 4;
    _Vehicles[18].powers = [PowerBuilder.createSwimming('Natação', 5), submarineWeapon];
    vehicleList.push(_Vehicles[18]);

    // 19 - Helicóptero	    Enorme		F  8 V 7 D 6 R 9
    _Vehicles[19].sizeID = 2;
    _Vehicles[19].powers = [PowerBuilder.createFlight('Voo', 7)];
    vehicleList.push(_Vehicles[19]);

    // 20 - Heli. Militar	Enorme		F  8 V 8 D 6 R 11
    let heliMachinegun: Damage = PowerBuilder.createDamage('Metralhadora', 2, 6);
    heliMachinegun.extras.push(ModFactory.createMultiattack());
    heliMachinegun.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Perfurante"}];

    let heliMissiles: Damage = PowerBuilder.createDamage('Mísseis', 2, 9);
    heliMissiles.extras.push({...burstArea, parcial: -3});
    heliMissiles.alternateEffects = [heliMachinegun];
    heliMissiles.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[20].sizeID = 2;
    _Vehicles[20].powers = [PowerBuilder.createFlight('Voo', 5), heliMissiles];
    vehicleList.push(_Vehicles[20]);

    // 21 - Jato particular Descomunal	F 12 V 8 D 4 R 11
    _Vehicles[21].sizeID = 3;
    _Vehicles[21].powers = [PowerBuilder.createFlight('Voo', 8)];
    vehicleList.push(_Vehicles[21]);

    // 22 - Jumbo Colossal F 16 V 7 D 2 R 13
    _Vehicles[22].sizeID = 4;
    _Vehicles[22].powers = [PowerBuilder.createFlight('Voo', 7)];
    vehicleList.push(_Vehicles[22]);

    // 23 - Caça		Descomunal	F 10 V 12 D 6 R 10
    let fighterMissiles: Damage = PowerBuilder.createDamage('Mísseis', 2, 11);
    fighterMissiles.extras.push({...burstArea, parcial: 8});
    fighterMissiles.flats.push(ModFactory.createHoming(6));
    fighterMissiles.alternateEffects = [CopyFactory.copyPowerAsNew(heliMachinegun)];
    fighterMissiles.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[23].sizeID = 3;
    _Vehicles[23].strength = 10;
    _Vehicles[23].toughness = 10;
    _Vehicles[23].powers = [PowerBuilder.createFlight('Voo', 2), fighterMissiles];
    vehicleList.push(_Vehicles[23]);

    // 24 - Bombardeiro	Colossal	F 13 V 9 D 2 R 13
    let bomberWeapon: Damage = PowerBuilder.createDamage('Bomba', 2, 12);
    bomberWeapon.extras.push(ModFactory.createArea(1, 'Explosão'));
    bomberWeapon.alternateEffects = [CopyFactory.copyPowerAsNew(heliMachinegun)];
    bomberWeapon.descriptors = [{id: IDSeed(), text: "Balístico"}, {id: IDSeed(), text: "Explosivo"}];

    _Vehicles[24].sizeID = 4;
    _Vehicles[24].strength = 13;
    _Vehicles[24].powers = [PowerBuilder.createFlight('Voo', 9), bomberWeapon];
    vehicleList.push(_Vehicles[24]);

    // 25 - Ônibus espacial	Colossal	F 16 V 12 D 2 R 13
    _Vehicles[25].sizeID = 4;
    _Vehicles[25].powers = [PowerBuilder.createFlight('Voo', 2)];
    vehicleList.push(_Vehicles[25]);

    // 26 - Caça espacial 	Enorme		F 10 V 14 D 6 R 11
    let laserCannons: Damage = PowerBuilder.createDamage('Canhão Laser', 2, 10);
    laserCannons.descriptors = [{id: IDSeed(), text: "Energia"}];

    _Vehicles[26].sizeID = 4;
    _Vehicles[26].powers = [PowerBuilder.createFlight('Voo', 4), laserCannons];
    vehicleList.push(_Vehicles[26]);

    // 27 - Cruzador espacial	Colossal	F 18 V 14 D 2 R 15
    let heavyLaserCannons: Damage = PowerBuilder.createDamage('Canhões Lasers Pesados', 2, 12);

    let torpedos: Damage = PowerBuilder.createDamage('Torpedos', 2, 12);
    torpedos.extras.push({...burstArea, parcial: 10});
    torpedos.flats.push(ModFactory.createHoming(8));
    torpedos.alternateEffects = [heavyLaserCannons];
    torpedos.rank = 12;

    _Vehicles[27].sizeID = 4;
    _Vehicles[27].strength  = 18;
    _Vehicles[27].toughness = 15;
    _Vehicles[27].powers = [PowerBuilder.createFlight('Voo', 4), torpedos];
    vehicleList.push(_Vehicles[27]);

    // 28 - Nave de guerra	Incrível	F 22 V 16 D 0 R 18
    let heavierLaserCannons = PowerBuilder.createDamage('Canhões Laser Poderosos', 2, 15);

    let heavyTorpedos: Damage = PowerBuilder.createDamage('Torpedos Poderosos', 2, 15);
    heavyTorpedos.extras.push({...burstArea, parcial: 12});
    heavyTorpedos.flats.push(ModFactory.createHoming(8));
    heavyTorpedos.alternateEffects = [heavierLaserCannons];

    _Vehicles[28].sizeID = 5;
    _Vehicles[28].strength  = 22;
    _Vehicles[28].toughness = 18;
    _Vehicles[28].powers = [PowerBuilder.createFlight('Voo', 6), heavyTorpedos];
    vehicleList.push(_Vehicles[28]);

    // 29 - Escavador	Enorme		F 11 V  4 D 6 R 12
    _Vehicles[29].sizeID = 2;
    _Vehicles[29].strength  = 11;
    _Vehicles[29].toughness = 12;
    _Vehicles[29].powers = [PowerBuilder.createBurrowing('Escavação', 4)];
    vehicleList.push(_Vehicles[29]);

    // 30 - Máquina do tempo	Enorme		F  8 V  * D 6 R  9
    _Vehicles[30].sizeID = 2;
    _Vehicles[30].powers = [PowerBuilder.createMovement('Viagem no Tempo', OptionsFactory.movementTimeTravel(3))];
    vehicleList.push(_Vehicles[30]);

    // 31 - Saltador dimensional	Enorme		F  8 V  * D 6 R  9
    _Vehicles[31].sizeID = 2;
    _Vehicles[31].powers = [PowerBuilder.createMovement('Viagem Dimensional', OptionsFactory.movementDimensional(3))];
    vehicleList.push(_Vehicles[31]);

    return vehicleList;
}

const _Headquarters: Headquarter[] = [
    new Headquarter(_HeadquartersList[0]), new Headquarter(_HeadquartersList[1]), 
    new Headquarter(_HeadquartersList[2]), new Headquarter(_HeadquartersList[3]), 
    new Headquarter(_HeadquartersList[4]), new Headquarter(_HeadquartersList[5]), 
    new Headquarter(_HeadquartersList[6]), new Headquarter(_HeadquartersList[7]), 
    new Headquarter(_HeadquartersList[8]), new Headquarter(_HeadquartersList[9]) 
];

function setHeadquarters() {
    // 1- Armazem Abandonado - Tamanho: Médio. Resistência: 10. 
    _Headquarters[1].sizeID = 1;
    _Headquarters[1].toughness = 10;
    _Headquarters[1].rooms = [
        // Academia
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 5 - "Camuflado", 
        new Feat(_EquipRoomsList[5]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 11 - "Garagem", 
        new Feat(_EquipRoomsList[11]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
    ];
    // 2- Arranha-Céu - Tamanho: Grande. Resistência: 10. 
    _Headquarters[2].sizeID = 2;
    _Headquarters[2].toughness = 10;
    _Headquarters[2].rooms = [
        // Academia
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 4 - "Biblioteca", 
        new Feat(_EquipRoomsList[4]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 9 - "Enfermaria", 
        new Feat(_EquipRoomsList[9]),
        // 12 - "Hangar", 
        new Feat(_EquipRoomsList[12]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 23 - "Sistema Anti-incêndio", 
        new Feat(_EquipRoomsList[23]),
        // 24 - "Sistema de Defesa", 
        new Feat(_EquipRoomsList[24]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
    ];
    // 3- Base Lunar - Tamanho: Incrível. Resistência: 20. 
    let heavySystem = new Feat(_EquipRoomsList[26]);
    _Headquarters[3].sizeID = 6;
    _Headquarters[3].toughness = 20;
    _Headquarters[3].rooms = [
        // 0 - Academia
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 9 - "Enfermaria", 
        new Feat(_EquipRoomsList[9]),
        // 12 - "Hangar", 
        new Feat(_EquipRoomsList[12]),
        // 14 - "Isolado", 
        new Feat(_EquipRoomsList[14]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 23 - "Sistema Anti-incêndio", 
        new Feat(_EquipRoomsList[23]),
        // 24 - "Sistema de Defesa", 
        new Feat(_EquipRoomsList[24]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        {...heavySystem, rank: 2},
    ];
    // 4- Base Marinha - Tamanho: Imenso. Resistência: 14.
    _Headquarters[4].sizeID = 4;
    _Headquarters[4].toughness = 14;
    _Headquarters[4].rooms = [
        // 0 - Academia
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 9 - "Enfermaria", 
        new Feat(_EquipRoomsList[9]),
        // 12 - "Hangar", 
        new Feat(_EquipRoomsList[12]),
        // 14 - "Isolado", 
        new Feat(_EquipRoomsList[14]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 23 - "Sistema Anti-incêndio", 
        new Feat(_EquipRoomsList[23]),
        // 24 - "Sistema de Defesa", 
        new Feat(_EquipRoomsList[24]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        {...heavySystem, rank: 2},
    ];
    // 5- Covil Subterrâneo - Tamanho: Enorme. Resistência: 14
    _Headquarters[5].sizeID = 3;
    _Headquarters[5].toughness = 14;
    _Headquarters[5].rooms = [
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 4 - "Biblioteca", 
        new Feat(_EquipRoomsList[4]),
        // 5 - "Camuflado", 
        new Feat(_EquipRoomsList[5]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 11 - "Garagem", 
        new Feat(_EquipRoomsList[11]),
        // 14 - "Isolado", 
        new Feat(_EquipRoomsList[14]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 20 - "Prisão (com +50% de Resistência)", 
        new Feat(_EquipRoomsList[20]),
        // 24 - "Sistema de Defesa", 
        new Feat(_EquipRoomsList[24]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
    ];
    // 6- Fortaleza Urbana - Tamanho: Grande. Resistência: 12
    _Headquarters[6].sizeID = 2;
    _Headquarters[6].toughness = 12;
    _Headquarters[6].rooms = [
        // 0 - "Academia", 
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 5 - "Camuflado", 
        new Feat(_EquipRoomsList[5]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 9 - "Enfermaria", 
        new Feat(_EquipRoomsList[9]),
        // 11 - "Garagem", 
        new Feat(_EquipRoomsList[11]),
        // 17 - "Oficina", 
        new Feat(_EquipRoomsList[17]),
        // 20 - "Prisão (com +50% de Resistência)", 
        new Feat(_EquipRoomsList[20]),
        // 23 - "Sistema Anti-incêndio", 
        new Feat(_EquipRoomsList[23]),
        // 24 - "Sistema de Defesa", 
        new Feat(_EquipRoomsList[24]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
    ];
    // 7- Mansão Senhorial - Tamanho: Enorme. Resistência: 10
    _Headquarters[7].sizeID = 3;
    _Headquarters[7].toughness = 10;
    _Headquarters[7].rooms = [
        // 0 - "Academia", 
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 5 - "Camuflado", 
        new Feat(_EquipRoomsList[5]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 8 - "Doca", 
        new Feat(_EquipRoomsList[8]),
        // 9 - "Enfermaria", 
        new Feat(_EquipRoomsList[9]),
        // 11 - "Garagem", 
        new Feat(_EquipRoomsList[11]),
        // 12 - "Hangar", 
        new Feat(_EquipRoomsList[12]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 17 - "Oficina", 
        new Feat(_EquipRoomsList[17]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
    ];
    // 8- Satélite em Órbita - Tamanho: Colossal. Resistência 20.
    _Headquarters[8].sizeID = 4;
    _Headquarters[8].toughness = 20;
    _Headquarters[8].rooms = [
        // 0 - "Academia", 
        new Feat(_EquipRoomsList[0]),
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 6 - "Computador", 
        new Feat(_EquipRoomsList[6]),
        // 7 - "Comunicações", 
        new Feat(_EquipRoomsList[7]),
        // 9 - "Enfermaria", 
        new Feat(_EquipRoomsList[9]),
        // 12 - "Hangar", 
        new Feat(_EquipRoomsList[12]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 17 - "Oficina", 
        new Feat(_EquipRoomsList[17]),
        // 20 - "Prisão (com +50% de Resistência)", 
        new Feat(_EquipRoomsList[20]),
        // 22 - "Simulador de Combate", 
        new Feat(_EquipRoomsList[22]),
        // 24 - "Sistema de Defesa", 
        new Feat(_EquipRoomsList[24]),
        // 25 - "Sistema de Energia", 
        new Feat(_EquipRoomsList[25]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
        // Teleporte
    ];
    // 9- Sanctum Sanctorium - Tamanho: Médio. Resistência: 10.
    let doubleSize = new Feat(_EquipRoomsList[27]);
    _Headquarters[9].sizeID = 1;
    _Headquarters[9].toughness = 10;
    _Headquarters[9].rooms = [
        // 1 - "Área Comum", 
        new Feat(_EquipRoomsList[1]),
        // 4 - "Biblioteca", 
        new Feat(_EquipRoomsList[4]),
        // 15 - "Laboratório", 
        new Feat(_EquipRoomsList[15]),
        // 17 - "Oficina", 
        new Feat(_EquipRoomsList[17]),
        // 26 - "Sistema de Segurança", 
        new Feat(_EquipRoomsList[26]),
        // 27 - "Tamanho Duplo", 
        {...doubleSize, rank: 2},
    ];
}

export {
    _GeneralEquipmentList,
    _ArmorsList,
    _Armors,
    _WeaponsList,
    _Weapons,
    _VehiclesList,
    _Vehicles,
    _HeadquartersList,
    _Headquarters,
    setStandardEquipment
};