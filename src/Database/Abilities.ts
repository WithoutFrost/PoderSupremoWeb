import { Ability } from '../Types/CharactersTraits/Ability'

//const strength 	= new Ability(1001, "Força", "FOR");
const strength: Ability = {
    id: 1001, 
    name: "Força", 
    abrev: "FOR", 
    description: 'A Força mede o poder muscular puro, e a habilidade de usá-lo. O seu modificador de Força se aplica a: <br/>'
    + `• Dano causado pelo seu ataque desarmado e ataques baseados em força; <br/>`
    + `• Quão longe pode saltar (baseado na perícia Atletismo); <br/>`
    + `• O quanto de peso consegue levantar, carregar e arremessar; <br/>`
    + `• Perícia de Atletismo.`,
    rank: 0, 
    isNull: false 
};
const stamina = {
    id: 1002, 
    name: "Vigor", 
    abrev: "VIG", 
    description: 'Vigor é constituição, saúde e robustez física em geral. Vigor é importante porque afeta a habilidade do personagem de resistir à maior parte das formas de dano. O seu bônus de Vigor se aplica a: <br/>'
    + `• Defesa <b>Resistência</b>, para resistir dano; <br/>`
    + `• Defesa <b>Fortitude</b>, para resistir efeitos visando a saúde do personagem; <br/>`
    + `• Teste de Vigor para resistir coisas afetando a saúde de seu personagem, quando uma perícia específica não é apropriada.`,
    rank: 0, 
    isNull: false 
};

const agility = {
    id: 1003, 
    name: "Agilidade", 
    abrev: "AGI", 
    description: 'Agilidade é equilíbrio, velocidade e coordenação física em geral. O valor de sua Agilidade se aplica a: <br/>'
    + `• Defesa <b>Esquiva</b>, para evitar ataques à distância e outros perigos; <br/>`
    + `• Bônus de Iniciativa, para agir primeiro em combate; <br/>`
    + `• Perícias <b>Acrobacias</b> e <b>Furtividade</b>; <br/>`
    + `• Testes de Agilidade para façanhas de coordenação, movimentos robustos e rapidez quando uma perícia específica não é apropriada.`,
    rank: 0, 
    isNull: false 
}; 

const dexterity = {
    id: 1004, 
    name: "Destreza", 
    abrev: "DES", 
    description: 'Destreza mede a coordenação entre as mãos e olhos, precisão e destreza manual. O valor de sua Destreza se aplica a: <br/>'
    + `• Testes de ataques à distância; <br/>`
    + `• Perícias de <b>Prestidigitação</b> e <b>Veículos</b>; <br/>`
    + `• Testes de Destreza para façanhas de controle preciso e delicado quando uma perícia específica não é apropriada.`,
    rank: 0, 
    isNull: false 
};

const fighting = {
    id: 1005,
    name: "Luta",
    abrev: "LUT", 
    description: 'Luta mede a habilidade de seu personagem em combate corpo-a-corpo, desde atingir o alvo até desviar de qualquer contra-ataque. O valor de Luta se aplica a: <br/>'
    + `• Testes de ataques corpo-a-corpo; <br/>`
    + `• Defesa <b>Aparar</b>, para evitar ataques corpo-a-corpo.`,
    rank: 0, 
    isNull: false 
};

const intellect	= {
    id: 1006,
    name: "Intelecto",
    abrev: "INT", 
    description: 'Intelecto cobre a habilidade de razão e aprendizado. Um personagem com Intelecto alto tende a ser conhecedor e bem-educado. Seu valor de Intelecto se aplica a: <br/>'
    + `• Perícias de <b>Especialidade</b>, <b>Investigação</b>, <b>Tecnologia</b> e <b>Tratamento</b>; <br/>`
    + `• Testes de Intelecto para resolver problemas usando raciocínio puro quando uma perícia específica não é apropriada.`,
    rank: 0, 
    isNull: false 
};

const awareness = {
    id: 1007,
    name: "Prontidão",
    abrev: "PRO", 
    description: 'Enquanto a Intelecto cobre o raciocínio, a Prontidão descreve atenção, bom senso, intuição e força de vontade. Um personagem com alta Inteligência e baixa Prontidão pode ser um típico “professor avoado”, inteligente, mas distraído. Por outro lado, um personagem não muito brilhante (baixo Intelecto) pode ter muito bom senso (alta Prontidão). O valor de Prontidão se aplica a: <br/>'
    + `• Defesa <b>Vontade</b>, para resistir ataques na sua mente; <br/>`
    + `• Perícias <b>Intuição</b> e <b>Percepção</b>; <br/>`
    + `• Testes de Prontidão para resolver tarefas de intuição quando uma perícia específica não é apropriada.`,
    rank: 0, 
    isNull: false 
};

const presense 	= {
    id: 1008,
    name: "Presença",
    abrev: "PRE", 
    description: 'Presença é força de personalidade, persuasão, capacidade de liderança e aparência física. Presença é útil para heróis que pretendem ser líderes, assim como para aqueles que querem incutir medo nos corações dos criminosos com sua presença. O seu modificador de Presença se aplica a: <br/>'
    + `• Perícias <b>Enganação</b>, <b>Intimidação</b> e <b>Persuasão</b>; <br/>`
    + `• Testes de Presença para influenciar outros através da força de personalidade quando uma perícia específica não é apropriada. `,
    rank: 0, 
    isNull: false 
};

const _Abilities = [
    strength, 
    stamina, 
    agility, 
    dexterity, 
    fighting, 
    intellect, 
    awareness, 
    presense
];

export {_Abilities}