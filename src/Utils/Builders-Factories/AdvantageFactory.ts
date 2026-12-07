import _AllAdvantagesList from "../../Database/Advantages";
import { Advantage, ImprovedCritical } from "../../Types/CharactersTraits/Advantage";
import { ListedFeat } from "../../Types/CharactersTraits/Feature";

/**
 * Cria uma nova vantagem de Ação em Movimento.
 * @returns {Advantage}
**/
export function createMoveByAction(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4001)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Adaptação Ambiental.
 * @param {string} environment Ambiente favorito da vantagem.
 * @returns {Advantage}
**/
export function createFavoredEnvironment(environment: string = ''): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4005)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.traitText = environment;
    return advantage;
}

/**
 * Cria uma nova vantagem de Agarrar Aprimorado.
 * @returns {Advantage}
**/
export function createImprovedGrab(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4002)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Armação.
 * @param {number} rank Graduação da Armação.
 * @returns {Advantage}
**/
export function createSetUp(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4006)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Assustar.
 * @returns {Advantage}
**/
export function createStartle(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4010)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Acurado.
 * @returns {Advantage}
**/
export function createAccurateAttack(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4012)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque À Distância.
 * @param {number} rank Graduação inicial.
 * @returns {Advantage}
**/
export function createRangedAttack(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4011)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Corpo-a-corpo.
 * @param {number} rank Graduação inicial.
 * @returns {Advantage}
**/
export function createCloseCombat(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4013)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Defensivo.
 * @returns {Advantage}
**/
export function createDefensiveAttack(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4016)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Dominó.
 * @param {number} rank Graduação inicial.
 * @returns {Advantage}
**/
export function createTakedown(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4017)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = (rank > 2) ? 2 : rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Imprudente.
 * @returns {Advantage}
**/
export function createAllOutAttack(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4018)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Preciso (À Distância: Cobertura).
 * @returns {Advantage}
**/
export function createPreciseAttackRangedCover(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4020)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Preciso (À Distância: Camuflagem).
 * @returns {Advantage}
**/
export function createPreciseAttackRangedConcealment(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4021)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Preciso (Corpo-a-corpo: Cobertura).
 * @returns {Advantage}
**/
export function createPreciseAttackCloseCover(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4022)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Preciso (Corpo-a-corpo: Camuflagem).
 * @returns {Advantage}
**/
export function createPreciseAttackCloseConcealment(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4023)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Ataque Poderoso.
 * @returns {Advantage}
**/
export function createPowerAttack(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4019)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Avaliação.
 * @returns {Advantage}
**/
export function createAssessement(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4025)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Crítico Aprimorado.
 * @param {number} rank Graduação do Crítico.
 * @param {number[]} attacks Lista de IDs dos ataques.
 * @returns {ImprovedCritical}
**/
export function createImprovedCritical(rank: number = 1, ...attacks: number[]): ImprovedCritical {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4039)!;
    let advantage: ImprovedCritical = new ImprovedCritical(listedAdv);
    advantage.rank = rank;
    advantage.chosenAttacks.list = [...attacks];
    return advantage;
}

/**
 * Cria uma nova vantagem de De Pé.
 * @returns {Advantage}
**/
export function createInstantUp(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4040)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Defesa Aprimorada.
 * @returns {Advantage}
**/
export function createImprovedDefense(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4041)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Derrubar Aprimorado.
 * @returns {Advantage}
**/
export function createImprovedTrip(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4042)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Desarmar Aprimorado.
 * @returns {Advantage}
**/
export function createImprovedDisarm(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4044)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Destemindo.
 * @returns 
**/
export function createFearless(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4045)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Esforço Supremo.
 * @param {string} effortTrait Teste para o Esforço Supremo.
 * @returns {Advantage}
**/
export function createUltimateEffort(effortTrait: string = ''): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4051)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.traitText = effortTrait;
    return advantage;
}

/**
 * Cria uma nova vantagem de Esquiva Fabulosa.
 * @returns {Advantage}
**/
export function createUncannyDodge(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4052)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Iniciativa Aprimorada.
 * @param {number} rank Graduação da vantagem.
 * @returns {Advantage}
**/
export function createImprovedInitiative(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4061)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Inspirar.
 * @param {number} rank Graduação inicial.
 * @returns {Advantage}
**/
export function createInspire(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4062)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = (rank > 5) ? 5 : rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Interpor-se.
 * @returns {Advantage}
**/
export function createInterpose(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4063)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Inventor.
 * @returns {Advantage}
**/
export function createInventor(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4064)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Liderança.
 * @returns {Advantage}
**/
export function createLeadership(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4065)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Memória Eidética.
 * @returns {Advantage}
**/
export function createEideticMemory(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4069)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Quebrar Aprimorado.
 * @returns {Advantage}
**/
export function createImprovedSmash(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4077)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Rolamento Defensivo.
 * @param {number} rank Graduação inicial.
 * @returns {Advantage}
**/
export function createDefensiveRoll(rank: number = 1): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4083)!;
    let advantage: Advantage = new Advantage(listedAdv);
    advantage.rank = rank;
    return advantage;
}

/**
 * Cria uma nova vantagem de Sorte de Principiante.
 * @returns {Advantage}
**/
export function createBegginersLuck(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4087)!;
    let advantage: Advantage = new Advantage(listedAdv)
    return advantage;
}

/**
 * Cria uma nova vantagem de Tontear (Intimidação).
 * @returns {Advantage}
**/
export function createDazeIntimidation(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4090)!;
    let advantage: Advantage = new Advantage(listedAdv);
    return advantage;
}

/**
 * Cria uma nova vantagem de Trabalho em Equipe.
 * @returns {Advantage}
**/
export function createTeamwork(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4092)!;
    let advantage: Advantage = new Advantage(listedAdv)
    return advantage;
}

/**
 * Cria uma nova vantagem de Zombar.
 * @returns {Advantage}
**/
export function createTaunt(): Advantage {
    let listedAdv: ListedFeat = _AllAdvantagesList.find(elem => elem.id === 4097)!;
    let advantage: Advantage = new Advantage(listedAdv)
    return advantage;
}