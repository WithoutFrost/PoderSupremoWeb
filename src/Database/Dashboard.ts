// Habilidade
import AbilityNormal from '../Media/Icones/Dashboard/1-Normal.png';
import AbilityHover from '../Media/Icones/Dashboard/Hover/1-Hover.png';
// Defesa
import DefenseNormal from '../Media/Icones/Dashboard/2.png';
import DefenseHover from '../Media/Icones/Dashboard/Hover/2.png';
// Perícias
import SkillsNormal from '../Media/Icones/Dashboard/3-Normal.png';
import SkillsHover from '../Media/Icones/Dashboard/Hover/3-Hover.png';
// Vantagens
import AdvantagesNormal from '../Media/Icones/Dashboard/4.png';
import AdvantagesHover from '../Media/Icones/Dashboard/Hover/4.png';
// Poderes
import PowersNormal from '../Media/Icones/Dashboard/5.png';
import PowersHover from '../Media/Icones/Dashboard/Hover/5.png';
// Equipamentos
import EquipNormal from '../Media/Icones/Dashboard/6.png';
import EquipHover from '../Media/Icones/Dashboard/Hover/6.png';
// Ofensiva
import OffensiveNormal from '../Media/Icones/Dashboard/7.png';
import OffensiveHover from '../Media/Icones/Dashboard/Hover/7.png';
// Complicações
import CompNormal from '../Media/Icones/Dashboard/9.png';
import CompHover from '../Media/Icones/Dashboard/Hover/9.png';
// Pessoal
import PersonalNormal from '../Media/Icones/Dashboard/10.png';
import PersonalHover from '../Media/Icones/Dashboard/Hover/10.png';
// Progressão
import ProgressionNormal from '../Media/Icones/Dashboard/11.png';
import ProgressionHover from '../Media/Icones/Dashboard/Hover/11.png';
// Configuração
import ConfigNormal from '../Media/Icones/Dashboard/12.png';
import ConfigHover from '../Media/Icones/Dashboard/Hover/12.png';

export interface MenuItem {
    name: string;
    index: number,
    description: string,
    normalImg: any,
    hoverImg: any
}

export const _DashboardItens: MenuItem[] = [
    // Habilidades
    {
        name: 'Habilidades',
        index: 0,
        description: 'Edite suas Habilidades nesta seção. Habilidades determinam o básico do personagem: quão forte, rápido, esperto e sagaz eles são.',
        normalImg: AbilityNormal,
        hoverImg: AbilityHover
    },
    // Defesas
    {
        name: 'Defesas',
        index: 1,
        description: 'Ajuste suas Defesas. A defesa de um herói são habilidades usadas para evitar perigos, determinando a dificuldade afetar um herói com um ataque ou fazer um teste de salvamento contra eles.',
        normalImg: DefenseNormal,
        hoverImg: DefenseHover
    },
    // Perícias
    {
        name: 'Perícias',
        index: 2,
        description: 'Adicione Perícias. Perícias são habilidades aprendidas, uma combinação de treinamento (perícia) e talento natural (habilidade).',
        normalImg: SkillsNormal,
        hoverImg: SkillsHover
    },
    // Vantagens
    {
        name: 'Vantagens',
        index: 3,
        description: 'Compre Vantagens. Vantagens permitem heróis "quebrar regras", ganhando acesso e capacidade de fazer coisas que a maioria das pessoas não conseguem, ou simplesmente fazendo elas melhor.',
        normalImg: AdvantagesNormal,
        hoverImg: AdvantagesHover
    },
    // Poderes
    {
        name: 'Poderes',
        index: 4,
        description: 'Monte seus poderes. Os personagens deste jogo podem voar, erguer tanques de guerra, disparar raios pelos olhos e muitas outras coisas impressionantes.',
        normalImg: PowersNormal,
        hoverImg: PowersHover
    },
    // Equipamentos
    {
        name: 'Equipamentos',
        index: 5,
        description: 'Use Equipamentos. Esta seção serve para adicionar Equipamentos auxiliares, Veículos e Quartéis-Generais.',
        normalImg: EquipNormal,
        hoverImg: EquipHover
    },
    // Ofensiva
    {
        name: 'Ofensiva',
        index: 6,
        description: 'Esteja Armado. Esta seção contém a listagem dos ataques do personagem e a dificuldade dos testes para resistí-los.',
        normalImg: OffensiveNormal,
        hoverImg: OffensiveHover
    },
    // Complicações
    {
        name: 'Complicações',
        index: 7,
        description: 'Esta seção contém as complicações do personagem, como motivações, vulnerabilidades, responsabilidades e relacionamentos do personagem.',
        normalImg: CompNormal,
        hoverImg: CompHover
    },
    // Pessoal
    {
        name: 'Pessoal',
        index: 8,
        description: 'Anote a história e os detalhes de seu personagem, assim como adicione uma imagem para ele.',
        normalImg: PersonalNormal,
        hoverImg: PersonalHover
    },
    // Progressão
    {
        name: 'Progressão',
        index: 9,
        description: 'Registre  suas sessões e pontuações e níveis de poder recebidos.',
        normalImg: ProgressionNormal,
        hoverImg: ProgressionHover
    },
    // Configuração
    {
        name: 'Configuração',
        index: 10,
        description: 'Configure seu Personagem. Ajuste Nível de Poder, se é um Personagem de Mestre e outras configurações.',
        normalImg: ConfigNormal,
        hoverImg: ConfigHover
    },
];

export const _QuizDashItens: MenuItem[] = [
    // Arquétipo
    {
        name: 'Arquétipo',
        index: 0,
        description: 'O arquétipo é uma classificação geral do personagem, um esboço de conceito.',
        normalImg: PersonalNormal,
        hoverImg: PersonalHover
    },
    // Habilidades
    {
        name: 'Habilidades',
        index: 1,
        description: 'Escolha as habilidades do personagem, representando as características inatas e essenciais do seu personagem.',
        normalImg: AbilityNormal,
        hoverImg: AbilityHover
    },
    // Perícias
    {
        name: 'Perícias',
        index: 2,
        description: 'Perícias são habilidades aprendidas, uma combinação de treinamento (perícia) e talento natural (habilidade).',
        normalImg: SkillsNormal,
        hoverImg: SkillsHover
    },
    // Vantagens
    {
        name: 'Vantagens',
        index: 3,
        description: 'Vantagens permitem heróis "quebrar regras", ganhando acesso e capacidade de fazer coisas que a maioria das pessoas não conseguem.',
        normalImg: AdvantagesNormal,
        hoverImg: AdvantagesHover
    },
    // Poderes
    {
        name: 'Poderes',
        index: 4,
        description: 'Escolha seu kit de Poderes.',
        normalImg: PowersNormal,
        hoverImg: PowersHover
    },
    /*
    // Complicações
    {
        name: 'Complicações',
        index: 5,
        description: 'Adicione coisas que fazem parte da vida do seu personagem, como seus ideais, doutrinas e relacionamentos. Opcional.',
        normalImg: CompNormal,
        hoverImg: CompHover
    },
    // Pessoal
    {
        name: 'Pessoal',
        index: 6,
        description: 'Anote a história e os detalhes de seu personagem, assim como adicione uma imagem para ele. Opcional.',
        normalImg: ProgressionNormal,
        hoverImg: ProgressionHover
    }
    */
];