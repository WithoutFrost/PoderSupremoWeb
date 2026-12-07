export const _AbilitiesBenchmark = [
    [-5, 'Totalmente inepto ou debilitado'],
    [-4, 'Fraco ou um bebê'],
    [-3, 'Criança Pequena'],
    [-2, 'Uma criança ou um velho'],
    [-1, 'Abaixo da média ou um adolescente'],
    [0, 'Adulto Comum'],
    [1, 'Acima da média'],
    [2, 'Dotado'],
    [3, 'Melhor de uma nação'],
    [4, 'Um dos melhores do mundo'],
    [5, 'Ápice humano'],
    [6, 'Super-humano menor'],
    [7, 'Super-humano menor'],
    [8, 'Super-humano menor'],
    [9, 'Super-humano'],
    [10, 'Super-Humano'],
    [11, 'Super-Humano'],
    [12, 'Super-Humano moderado'],
    [13, 'Super-Humano moderado'],
    [14, 'Super-Humano maior'],
    [15, 'Super-Humano maior'],
    [16, 'Super-Humano maior'],
    [17, 'Super-Humano grandioso'],
    [18, 'Super-Humano grandioso'],
    [19, 'Super-Humano grandioso'],
    [20, 'Cósmico'],
];

export const _SkillBenchmark: string[][] = [
    ['0', "Destreinado, sem conhecimento."],
    ['1-2', 'Sabe a teoria.'],
    ['3-4', 'Conhecimento básico.'],
    ['5-8', 'Profissional básico.'],
    ['7-8', 'Profissional'],
    ['9-10', 'Especialista'],
    ['11-12', 'Mestrado'],
    ['13-14', 'Nível olímpico, doutorado'],
    ['15-16', 'Mestre'],
    ['17-18', 'Super-heroico'],
    ['19-20', '1% do 1%.']
];

export const _ImperviousBenchmark: string[][] = [
    ['2+', 'Soco inglês, facas fracas, cassetetes'],
    ['4+', 'Porretes, correntes, nunchakus, pistolas de apoio'],
    ['5+', 'Espadas, lanças, martelos, pistolas leves, bestas.'],
    ['7+', 'Pistolas pesadas, submetralhadoras'],
    ['9+', 'Rifles de Assalto, Rifles de Precisão, Espingardas (à distância), Granadas de fragmentação, lança-granadas'],
    ['11+', 'Espingardas (queima roupa), Metralhadora Pesada, Lança-Chamas, serra-elétricas'],
];

export function FindAbilityBenchmark(rank: number): string{
    if(rank >= 20) { return 'Cósmico'; }
    return `${_AbilitiesBenchmark.find(elem => elem[0] === rank)![1]}`;
}