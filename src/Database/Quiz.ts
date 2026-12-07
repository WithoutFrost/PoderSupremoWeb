export type quizChar = {
    archetype: number,
    ability: number,
    skills: number[],
    advantages: number[],
    power: number
}

export const _ArchetypesOptions: any[] = [
    {
        head: 'Combatente do Crime', 
        body: 'Enquanto alguns heróis procuram a justiça somente depois que sua carne endurece em aço ou seus corpos se transformam em fontes de energia, você descobriu uma sede de justiça muito antes de poderes estranhos o encontrarem. Em vez disso, você controla a mente humana, o corpo humano e seu próprio senso inabalável de retidão contra as sombras. O que falta em poder, você compensa em versatilidade e habilidade. O mundo é um lugar perigoso, mas você é a prova viva de que qualquer um pode fazer a diferença, com ou sem poderes.',
        kit1Head: 'Arqueiro',
        kit1Body: 'Aos moldes do Gavião Arqueiro (Marvel) e Arqueiro Verde (DC), este Combatente do Crime confia na sua mira e braço firme para fazer justiça.',
        kit2Head: 'Detetive',
        kit2Body: 'Como Batman (DC) ou Falcão Noturno (Marvel), intelecto é seu maior forte, mas também está armado de mais aparelhos sofisticados para ajudar controlar as situações.',
        kit3Head: 'Artista Marcial',
        kit3Body: 'Seu corpo é sua arma, como Punho de Ferro (Marvel) ou Lady Shiva (DC), sendo capaz de feitos incríveis e ataques mais poderosos que um humano qualquer.'
    },
    {
        head: 'Controlador de Energia', 
        body: 'Estranhas energias correm através de você como um rio de poder! Seus presentes permitem que você fique longe do perigo, derramando punições para os malfeitores ou usando o seu comando dos elementos para proteger os outros. Seja para a consciência ou para a glória, você decidiu que esse poder deve ser usado para o bem. Decida que tipo de energia você projeta. As possibilidades incluem frio, escuridão, eletricidade, fogo, força, gravidade, luz ou som. Este tipo de energia define seus poderes de Rajada e Imunidade.',
        kit1Head: 'Avatar',
        kit1Body: 'Você é pura energia. Como a Spectrum (Marvel) ou a Fogo (DC), você é capaz de tomar uma forma energética, disparar raios e explodir coisas ao seu redor.',
        kit2Head: 'Destruidor',
        kit2Body: 'Com um traje para protegê-lo, as não que fosse necessário, o Destruidor joga rajadas de energia, mas com funcionalidades incrementadas e poderosas, como Ciclopes (Marvel) ou Firestorm (DC).',
        kit3Head: 'Elementalista',
        kit3Body: 'Seus poderes de energia são muito refinados e também podem ser muito explosivos. Exemplos parecidos são Super-Choque (DC) e Tocha Humana (Marvel).'
    },
    {
        head: 'Engenhoqueiro', 
        body: 'Enquanto a maioria dos heróis depende de poder inato ou de anos de treinamento, você simplesmente tem os melhores brinquedos. Você inventou, pegou emprestado, roubou ou de alguma outra forma obteve a posse de alguma peça incrível de tecnologia avançada ou artefato místico que o capacita na luta contra o mal. Mas você está a salvo daqueles que cobiçam sua engenhoca? Afinal, é difícil tirar poderes de um herói, mas qualquer valentão pode roubar brinquedos.',
        kit1Head: 'Portador do Artefato',
        kit1Body: 'Você é armado de um artefato poderoso que lhe dá suas habilidades, seja como o anel dos Lanternas Verdes (DC) ou os capacetes da tropa Nova (Marvel).',
        kit2Head: 'Bugigangas',
        kit2Body: 'Você tem um conjunto de dispositivos aleatórios que ganhou ou inventou e usa para combater o crime, como Bluebird (DC) ou a Shuri (Marvel).',
        kit3Head: 'Traje de Batalha',
        kit3Body: 'Um mecha de alta tecnologia (ou talvez uma armadura mágica), você está armado de um traje que lhe concede as capacidades de um tanque ambulante. Melhores exemplos são o Homem de Ferro (Marvel) ou Aço (DC).'
    },
    {
        head: 'Feral', 
        body: 'Você não é o mais rápido, o mais forte ou o mais resistente. O que você é é uma combinação perfeita de todas essas características, refinadas por milhões de anos de evolução. Seus poderes invocam os de um predador perigoso - um aracnídeo astuto, uma ave de rapina veloz ou um carnívoro cruel - mas você ataca seus companheiros caçadores, visando criminosos e criadores de problemas. Você pode ser um guerreiro ecológico, uma fera mal controlada ou um vigilante amigável da vizinhança; seja qual for o caso, suas habilidades bestiais garantem a você uma ampla gama de ferramentas em sua busca.',
        kit1Head: 'Aracnídeo',
        kit1Body: 'Você tem todos poderes de um aracnídeo, se o mundo dos insetos fosse o mundo humano. O melhor exemplo é o Homem-Aranha (Marvel).',
        kit2Head: 'Carnívero',
        kit2Body: 'Um caçador entre a humanidade, o Carnívoro segue exemplos como Wolverine (Marvel) ou Lobo (DC)',
        kit3Head: 'Rapino',
        kit3Body: 'você é um predador dos céus, armado de garras perfurantes e asas poderosas. Na Marvel, temos o meio-pterodáctilo Sauron e o violento Homem-Morcego na DC.'
    },
    {
        head: 'Místico', 
        body: 'Mundos estranhos se escondem além de nosso reino terreno, e perigos muito maiores assomam do que até mesmo a maioria dos super-heróis sabe. Você se dedicou a estudar artes antigas e perdeu conhecimento, manejando estranhos poderes do universo ou trazido de sua própria mente e espírito para proteger o mundo de perigos cósmicos e predadores toomortais. Enquanto a maioria dos heróis se preocupa com uma única cidade, você deve manter uma vigília sobre mundos invisíveis, para que as ameaças mágicas não devorem o próprio mundo!',
        kit1Head: 'Psíquico',
        kit1Body: 'Sua mente é sua arma, capaz de telepatia e telecinese, e um pouco de prever o futuro, como Jean Grey (Marvel) e Manchester Black (DC).',
        kit2Head: 'Feiticeiro',
        kit2Body: 'Assim como Doutor Estranho (Marvel) e Zatanna (DC), por estudo e foco, você é agora um mestre da magia arcana.',
        kit3Head: 'Hospedeiro',
        kit3Body: 'Seu corpo é compartilhado com uma criatura sobrenatural, lhe concedendo alguns feitiços, mas você também pode se transformar nela em combate. Bons exemplos nessa linha são o Venom (Marvel) e Etrigan (DC).'
    },
    {
        head: 'Original', 
        body: 'Você se levanta porque um herói que não representa algo, em última análise, não representa nada. Poderes e armas sofisticadas ajudam, mas no final das contas esta batalha é travada entre o bem e o mal - no coração humano - e seu papel não é ser um campeão para o cidadão comum. Seu papel é fazer com que cada pessoa perceba que é seu próprio campeão. Seus poderes são icônicos - talvez até estereotipados - mas sua verdadeira força é o coração que escolhe como exercê-los.',
        kit1Head: 'Campeão',
        kit1Body: 'Como Thor (Marvel) ou Mulher Maravilha (DC), você não é um mero mortal. Você é uma forma antiga e justa, empunhando uma arma divina capaz de destruir seus inimigos.',
        kit2Head: 'Patriota',
        kit2Body: 'Você incorpora o que há de melhor de sua terra natal e incentiva seu povo ser melhores! Não só isso, mas empunha um escudo e sua biologia foi fortalecida, como Capitão América (Marvel) ou Guardião Dourado (DC).',
        kit3Head: 'Visitante',
        kit3Body: 'Você é de outro mundo, talvez outra dimensão, e graças sua fisiologia especial, você tem força e invulnerabilidade incrível. Superman (DC) e Hyperion (Marvel) são os maiores exemplos desse arquétipo.'
    },
    {
        head: 'Titânico', 
        body: 'Quando se trata de empurra-empurra, você pode empurrar e empurrar melhor do que qualquer pessoa. Seus poderes não são chamativos ou criativos, apenas eficazes; Você é maior, mais forte e mais resistente do que todos os outros e, embora algumas pessoas usem isso como desculpa para pegar o que querem, você sabe que isso significa que tem a responsabilidade de cuidar de seus passos e defender os outros. Mais do que a maioria, você aprecia a frágil beleza do mundo e como ele pode ser facilmente destruído, mesmo por acidente.',
        kit1Head: 'Tijolão',
        kit1Body: 'Seu corpo é puro músculo, capaz de resistir a quase qualquer castigo, como Hulk (Marvel) ou Apocalipse (DC).',
        kit2Head: 'Constructo',
        kit2Body: 'Seu corpo é artificial, como de um ciborgue ou um robô. Exemplo mais claro é o próprio Ciborgue (DC) ou Ultron (Marvel).',
        kit3Head: 'Metamorfo',
        kit3Body: 'Você pode transformar seu corpo em outro material, lhe concedendo constituição aprimorada. Bons exemplos são o Metamorfo (DC), Homem Absorvendo (Marvel) e o Kevin (Ben 10: Força Alienígena).'
    },
    {
        head: 'Velocista', 
        body: 'Força, treinamento, energias cósmicas, tudo isso é bom, mas parar problemas é tudo uma questão de localização - e você está em todos os lugares ao mesmo tempo! Você age. Todo mundo reage. Enquanto seus companheiros heróis ainda estão se vestindo, você teve tempo de entrar em cena, resgatar os civis e respirar fundo na praia. Sua confiança é merecida - embora você possa não dar um soco tão forte quanto a maioria dos heróis, você pode dar cem vezes mais golpes e ir embora antes que seu oponente saiba o que o atingiu.',
        kit1Head: 'Corsel',
        kit1Body: 'Você corre como um raio, cruzando qualquer distância em uma rapidez absurda, como Flash (DC) e o Mercúrio (Marvel).',
        kit2Head: 'Cronomancer',
        kit2Body: "Você pode parar o tempo (ou ao menos desacerelá-lo), tão eficaz como se fosse invisível. Dio Brando (Jojo's Bizarre Adventure) é o melhor exemplo disso.",
        kit3Head: 'Teleportador',
        kit3Body: 'O caminho curto entre dois pontos é uma nuvem de fumaça. Você teleporta instantaneamente para os pontos que desejar, como Kang (Marvel) ou qualquer um com uma caixa mãe (DC).'
    }
]

export const _AbilitiesOptions: any[] = [
    // Combatente do Crime
    [{head: "Esperto", body: "Um estudioso rápido com mão firme, você confia em seus reflexos e mente analítica para salvá-lo do perigo."}, 
    {head: "Rídigo", body: "Você é duro, obstinado e focado, um vigilante completo cuja reputação amedronta os criminosos."}, 
    {head: "Observador", body: "Você é um detetive obstinado e um estudioso da condição humana. Poucos detalhes escapam aos seus olhos perspicazes."}],
    // Controlador de Energia
    [{head: "Cabeça-Quente", body: "Quem precisa de paciência quando você pode abrir caminho para sair de qualquer problema que o mundo lança sobre você?"}, 
    {head: "Confiante", body: "Seus poderes não são a única coisa que arde em você, e sua confiança ganha amigos e aliados."}, 
    {head: "Disciplinado", body: "Você possui um potencial incrível para ferir outras pessoas - talvez já tenha - e deve se controlar."}],
    // Engenhoqueiro
    [{head: "Agente", body: "Você é um executor escolhido, representado pelo verdadeiro criador - sejam eles militares, uma agência secreta ou mantenedores da paz alienígenas."}, 
    {head: "Gênio", body: "A invenção vem fácil para você, e a aventura oferece muitas oportunidades para testar suas criações mais recentes."}, 
    {head: "Caçador de Emoções", body: "Com grande poder vem uma descarga de adrenalina doidona, e agora você tem o equipamento para emoções ilimitadas."}],
    // Feral
    [{head: "Experimento", body: "Você suportou duras provações e aprendeu como domar a besta interior."},
    {head: "Galante", body: "Você incorpora a majestade do reino animal - às vezes silencioso, às vezes brutal, mas sempre sobrevivendo."}, 
    {head: "Hyper", body: "A infusão de poder inumano concede energia infinita e certo magnetismo animal."}, 
    ],
    // Místico
    [{head: "Experiente", body: "Você pratica a manutenção do corpo e da mente para enfrentar melhor todos os perigos do mundo."}, 
    {head: "Florescer Tardio", body: "Você adquiriu suas habilidades místicas tarde e por acidente, ao invés de estudar por anos. Eles podem até ser uma maldição."}, 
    {head: "Prodígio", body: `Você é um "escolhido", nascido nas circunstâncias certas para exercer um incrível poder mágico.`}],
    // Original
    [{head: "Inspirador", body: "Você luta porque alguém tem que provar ao mundo que nenhum oponente é tão forte que não possa ser combatido."}, 
    {head: "Firme", body: "Quando toda a injustiça do mundo cair contra você, você não será movido."}, 
    {head: "Vigilante", body: "Você atua como um guia e professor para um mundo que precisa apenas de um leve empurrão para realizar seu verdadeiro potencial."}],
    // Titânico
    [{head: "Cuidadoso", body: "Você pode facilmente esmagar qualquer coisa importante para você no mundo e tomar muito cuidado para controlar seu poder."}, 
    {head: "Gentil", body: "Raramente você precisa aplicar toda a sua força para superar os problemas e prefere uma resolução paciente e gentil."},
    {head: "Grande", body: "Você é o maior e o mais forte, e você nem mesmo se exercita."}],
    // Velocista
    [{head: "Entusiasmado", body: "Você precisa experimentar tudo o que a vida tem a oferecer, e isso não envolve esperar que todos os demais o atualizem."}, 
    {head: "Experiente", body: "Quando você vive na velocidade do som, tem muito tempo para crescer como pessoa."}, 
    {head: "Intelectual", body: "A velocidade é apenas física e pode ser aplicada muito melhor com uma compreensão do universo."}],
];

export const _SkillsOptions: any[] = [
    // Combatente do Crime
    [
        {head: "Acadêmico", body: "Você cultivou sua mente, estudando ciências e aprendendo a observar as aulas em todos os lugares."},
        {head: "Atlético", body: "Você se interessou naturalmente por esportes ou musculação. Seu físico e sua confiança são esmagadores."},
        {head: "Barra Pesada", body: "Você aprendeu suas lições mais valiosas na escola das dificuldades, aprendendo como funciona o submundo."},
        // Home-made
        {head: "Empresário", body: "Além de lutar nas noites para proteger às ruas, você faz uso de seus recursos para mudar o status quo"},
        {head: "Ladrão", body: "Às vezes, o bem maior significa permanecer fora de vista ou violar leis menores."},
        {head: "Observador", body: "Você fiou seus poderes de observação e compreensão da mente humana."},
    ],
    // Controlador de Energia
    [
        {head: "Atlético", body: "Você treinou seu corpo, ganhando a extraordinária preparação e controle necessários para uma aventura cheia de ação."},
        {head: "Charmoso", body: "Você sabe do que os outros precisam e como fazer com que eles queiram o que você deseja."},
        {head: "Evasivo", body: "Você sobrevive com um pouco de desorientação ou escorregando no perigo sem ser notado."},
        // Home-made
        {head: "Investigador", body: "Você naturalmente busca descobrir mais sobre o mundo e até a natureza dos poderes que lhe preenche."},
        {head: "Piloto", body: "Você ama emoções fortes e adora carros velozes e aviões sofisticados."},
        {head: "Observador", body: "Você é um estudante do mundo, sempre absorvendo informações e analisando detalhes."},
    ],
    // Engenhoqueiro
    [
        {head: "Cientista", body: "Os mistérios do universo têm uma explicação razoável, e quem melhor para descobri-los do que você?"},
        {head: "Empresário", body: "Você desenvolveu alguma perspicácia empresarial para tirar vantagem de sua genialidade ou de tecnologias estranhas."},
        {head: "Esportista", body: "A mente pode ser um músculo, mas os músculos também, e você prefere usá-la do que perdê-la."},
        {head: "Investigador", body: "Naturalmente curioso, você se aplica a quaisquer novos quebra-cabeças ou desafios, especialmente os do passado."},
        {head: "Místico", body: "Há muito mais coisas no mundo do que qualquer um pode ver com os olhos, e você dominará sua tradição."},
        {head: "Mecânico", body: "Você se tornou hábil em compreender, construir e aprimorar máquinas."},
    ],
    // Feral
    [
        {head: "Acadêmico", body: "Você persegue um campo específico de estudo e as ferramentas necessárias."},
        {head: "Ginasta", body: "Seu corpo é o seu maior patrimônio, e aprender a ajustá-lo é natural."},
        {head: "Investigador", body: "Você é um buscador da verdade, seja um detetive, um repórter investigativo ou simplesmente um investigador de aluguel."},
        {head: "Manipulador", body: "Você entende o que motiva os outros e como aumentar sua simpatia ou raiva."},
        {head: "Místico", body: "Você estuda as artes esotéricas e pode até mesmo tê-las usado para canalizar um espírito da natureza e manifestar seus poderes."},
        {head: "Rastreador", body: "Fera ou não, você sabe como encontrar sua presa."},
    ],
    // Místico
    [
        {head: "Artista", body: "Qual a melhor forma de esconder a verdadeira magia do que atrás de truques de cartas?"},
        {head: "Briguento", body: "Sua pesquisa o conduziu por uma vida difícil."},
        {head: "Influente", body: "Um sorriso fácil e palavras gentis abrem para você tantas portas quanto seus poderes e atraem menos atenção."},
        {head: "Investigador", body: "O conhecimento que você realmente valoriza está frequentemente escondido, e você tem prática em descobri-lo."},
        {head: "Médico", body: "Você veio para as artes místicas depois de anos estudando ciências mundanas e artes de cura."},
        {head: "Evasivo", body: "Você descobriu que é melhor evitar ou enganar muitos problemas do que enfrentá-los diretamente."},
    ],
    // Original
    [
        {head: "Acadêmico", body: "Você encontra inspiração nas pequenas maravilhas do mundo e estuda seus interesses com paixão."},
        {head: "Atlético", body: "Seu corpo é uma máquina de precisão que você mantém com cuidado."},
        {head: "Comandante", body: "Identificar as necessidades e os pontos fortes dos outros e persuadi-los é algo natural para você."},
        {head: "Investigador", body: "Sua força e poder só têm muita utilidade se você não souber onde atacar ou como informar os outros."},
        {head: "Socorrista", body: "Sua primeira prioridade em uma crise é de manter todos seguros."},
        {head: "Tático", body: "O poder requer controle e a vitória requer a compreensão das forças que você enfrenta."},
    ],
    // Titânico
    [
        {head: "Acadêmico", body: "Você é um leitor ávido com uma grande variedade de interesses."},
        {head: "Esportista", body: "Manter o corpo em boa forma era importante para você antes mesmo de desenvolver poderes."},
        {head: "Interrogador", body: "Você pode aplicar a força da personalidade tanto quanto a força física."},
        {head: "Jogador", body: "O tempo que você gastou jogando e projetando a melhor configuração de jogo rendeu algumas habilidades práticas."},
        {head: "Piloto", body: "Você tem algum interesse por aeronaves, seja como um trabalho diurno ou porque não tem os poderes de vôo de alguns heróis."},
        {head: "Observador", body: "Sentidos apurados e ser um bom juiz de caráter ajudam a entender em quem bater e por quê."},
    ],
    // Velocista
    [
        {head: "Cientista", body: "Sua velocidade inclui um raciocínio rápido e tempo para estudar."},
        {head: "Charmoso", body: "Você é um amigo rápido, fácil de falar e sempre pronto para ouvir. Outros não podem ajudar, mas gostam de você."},
        {head: "Esportista", body: "Você era um corredor e um atleta muito antes de seus poderes se manifestarem e você sabe como se esforçar."},
        {head: "Gracioso", body: "Você não é apenas rápido, mas elegante. Você faz o trabalho e o faz com estilo."},
        {head: "Instigador", body: "Você sabe exatamente como irritar as pessoas."},
        {head: "Músico", body: "Sua carreira musical pode não progredir tão rápido quanto seus pés, mas você tem muito tempo para praticar."},
    ],
];

export const _AdvantagesOptions: any[] = [
    // Combatente do Crime - Escolha 3
    [
        {head: "Cientista", body: ""},
        {head: "Confiante", body: ""},
        {head: "Defensivo", body: ""},
        {head: "Focado",    body: ""},
        // Vou tirar o Implacável e por em Artista Marcial
        // {head: "Implacável", body: ""},
        {head: "Indomável", body: ""},
        {head: "Rasteiro", body: ""},
        {head: "Sombra", body: ""},
        {head: "Sortudo", body: ""},
        {head: "Trapaceiro", body: ""},
    ],
    // Controlador de Energia - Escolha 2
    [
        {head: "Agressivo", body: ""},
        {head: "Comandante", body: ""},
        {head: "Cooperativo", body: ""},
        {head: "Espertalhão", body: ""},
        {head: "Intimidador", body: ""},
        {head: "Móvel", body: ""},
        {head: "Preciso", body: ""},
    ],
    // Engenhoqueiro - Escolha 3
    [
        {head: "Agressivo", body: ""},
        {head: "Engenhoso", body: ""},
        {head: "Inspirador", body: ""},
        {head: "Inventor", body: ""},
        {head: "Leal", body: ""},
        {head: "Ligeiro", body: ""},
        {head: "Tático", body: ""},
    ],
    // Feral - Escolha 3
    [
        {head: "Alerta", body: ""},
        {head: "Aterrorizador", body: ""},
        {head: "Brutal", body: ""},
        {head: "Defensivo", body: ""},
        {head: "Evasivo", body: ""},
        {head: "Sombra", body: ""},
        {head: "Traiçoeiro", body: ""},
        {head: "Urbano", body: ""},
    ],
    // Místico - Escolha 2
    [
        {head: "Acadêmico", body: ""},
        {head: "Charmoso", body: ""},
        {head: "Controlado", body: ""},
        {head: "Corajoso", body: ""},
        {head: "Tático", body: ""},
    ],
    // Original - Escolha 3
    [
        {head: "Compassivo", body: ""},
        {head: "Controlado", body: ""},
        {head: "Encorajador", body: ""},
        {head: "Imparcial", body: ""},
        {head: "Impaciente", body: ""},
        {head: "Indomável", body: ""},
        {head: "Rápido", body: ""},
    ],
    // Titânico - Escolha 2
    [
        {head: "Arrogante", body: ""},
        {head: "Imparável", body: ""},
        {head: "Obstinado", body: ""},
        {head: "Protetor", body: ""},
        {head: "Preciso", body: ""},
        {head: "Sortudo", body: ""},
    ],
    // Velocista - Escolha 2
    [
        {head: "Cauteloso", body: ""},
        {head: "Combatente", body: ""},
        {head: "Incansável", body: ""},
        {head: "Jovial", body: ""},
        {head: "Pacifista", body: ""},
        {head: "Parceiro", body: ""},
        {head: "Sortudo", body: ""},
        {head: "Traiçoeiro", body: ""},
    ],
];

export const _PowerOptions: any[] = [
    // Combatente do Crime
    [
        {head: "Arqueiro", body: "Você confia em sua mira e braço firme para fazer justiça. Apesar do nome do poder, você pode selecionar qualquer arma de longo alcance, de uma arma de gás a bumerangues de truque, não apenas um arco ou besta."},
        {head: "Detetive", body: "Seu intelecto é sua arma preferida, aprimorando suas habilidades e fornecendo a você alguns aparelhos sofisticados."},
        {head: "Artista Marcial", body: "Você não precisa de gadgets ou armas, em vez disso, domina a arma definitiva: seu corpo."},
    ],
    // Controlador de Energia
    [
        {head: "Avatar", body: "Você não simplesmente projeta energia, você é energia, capaz de se transformar em uma bateria viva. Esta forma o torna mais resistente e perigoso de tocar, e permite que você atire raios ou flashes ofuscantes, ou até mesmo detone tudo ao seu redor!"},
        {head: "Destruidor", body: "Você é capaz de projetar feixes de energia, e dominou esta ferramenta única e se treina em outras áreas."},
        {head: "Elementalista", body: "Seus poderes são vastos e refinados, não explodindo completamente, mas permitindo que você levante e manipule objetos ou crie estruturas a partir de energia pura, incluindo um campo de força formidável."},
    ],
    // Engenhoqueiro
    [
        {head: "Portador do Artefato", body: "Você empunha um único dispositivo poderoso, garantindo o vôo e a habilidade de projetar e controlar energia estranha. Pode ser uma arma mágica que concede feitiçaria ou um esquálido alienígena que pode formar armas, raios e campos de força."},
        {head: "Bugigangas", body: "Você inventou ou herdou uma coleção de dispositivos úteis que agora aplica à luta contra o crime. Eles podem ser aparelhos aleatórios de alta tecnologia ou podem compartilhar um tema comum."},
        {head: "Traje de Batalha", body: "Você pilota um mecha de alta tecnologia, um traje de batalha motorizado ou uma armadura encantada que garante uma resistência e durabilidade fenomenais. Essas melhorias, junto com os sistemas de armas a bordo, transformam você em um tanque ambulante."},
    ],
    // Feral
    [
        {head: "Aracnídeo", body: "Você possui a força, a velocidade e os sentidos de um aracnídeo."},
        {head: "Carnívoro", body: "A fúria de um grande caçador - um gato, lobo, urso ou semelhante - bate em seu coração, concedendo-lhe uma força incrível, sentidos aguçados e a capacidade de curar até mesmo de ferimentos mortais."},
        {head: "Rapino", body: "Os céus estão sob seu comando, equipado como você está com as asas rápidas de uma ave de rapina, visão aguçada e garras ferozes."},
    ],
    // Místico
    [
        {head: "Psíquico", body: "Seja por estudo ou acidente de nascimento, você possui habilidades mentais incríveis que permitem ler mentes, levitar objetos, reescrever as memórias dos outros e ver o futuro apenas o suficiente para evitar ataques recebidos com mais facilidade."},
        {head: "Feiticeiro", body: "Por meio do estudo e do foco, você dominou a magia arcana e agora exerce esse poder contra a escuridão. Sua magia requer invocações estranhas e gestos com as mãos, e você pode querer considerar uma Complicação que o impede de usar seus poderes quando você não consegue falar."},
        {head: "Hospedeiro", body: "Seu poder vem de uma criatura sobrenatural compartilhando seu corpo. Embora conceda a você alguns feitiços, também permite que você se transforme em um campeão temível, dotado de força, resiliência e uma arma ou garras místicas."},
    ],
    // Original
    [
        {head: "Campeão", body: "Você não é um mero mortal, mas um semideus ou outro ser antigo de propósito glorioso, ou então você hospeda uma força antiga e justa. Seu poder é aumentado por uma arma divina, forjada a partir de materiais mágicos e capaz de lançar raios ou jatos de fogo."},
        {head: "Patriota", body: "Você incorpora os maiores traços de sua terra natal e incentiva seus cidadãos a serem melhores, enquanto trabalha incansavelmente para corrigir seus piores aspectos. Sua biologia foi quimicamente aumentada e você carrega um escudo para se proteger que pode ser usado como uma arma perigosa."},
        {head: "Visitante", body: "Você vem de outro mundo - talvez um mais avançado do que a Terra, ou um destruído por sua própria arrogância. Sua fisiologia alienígena lhe concede uma força incrível, invulnerabilidade e sentidos aguçados, e você deseja usar seus dons para proteger e guiar seu lar adotivo."},
    ],
    // Titânico
    [
        {head: "Tijolão", body: "Seu corpo é incrível: cheio de músculos e capaz de absorver qualquer castigo. Você aprendeu várias novas aplicações de sua superforça, como criar um trovão de quebrar os ossos ou bater no chão para derrubar todos nas proximidades."},
        {head: "Constructo", body: "Seu corpo é artificial - pode ser um ciborgue, um robô ou um golem mágico. Embora seu corpo conceda a você habilidade de invulnerabilidade, supersentidos e armas mortais integradas, ele também isola você da humanidade. Os construtos não têm graduação em Vigor. Risque essa habilidade de sua ficha de personagem. Suas defesas de Resistência e Fortitude são determinadas exclusivamente por seus poderes."},
        {head: "Metamorfo", body: "Você pode se transformar de um ser humano em forma em uma forma alternativa incrivelmente poderosa - talvez um titã de pedra ou metal vivo, um monstro cruel ou uma versão gigante de você mesmo. Sem força constante para confiar, você aprendeu alguns truques extras para lidar com problemas."},
    ],
    // Velocista
    [
        {head: "Corsel", body: "Você corre como um raio, cruzando quase qualquer surata antes de afundar e até explodir edifícios. Você não bate tão forte quanto a maioria dos heróis, mas pode acertar todos na sala antes que eles saibam que você está lá."},
        {head: "Cronomancer", body: `Com o poder de parar o tempo - ou pelo menos desacelerá-lo tanto que não importa - você se move tão rapidamente que fica efetivamente invisível, embora não possa correr na água ou subir paredes. Embora você não possa atacar com mais frequência do que outros heróis, você tem muito tempo para organizar "armadilhas do tempo" desagradáveis para seus inimigos assim que o tempo normal recomeçar.`},
        {head: "Teleportador", body: "O caminho mais curto entre dois pontos é uma nuvem de fumaça. Você corta o intermediário do ponto A e do ponto B, contornando a realidade para se teletransportar pelo campo de batalha, surpreendendo seus inimigos e levando-os para passeios inesperados."},
    ],
];