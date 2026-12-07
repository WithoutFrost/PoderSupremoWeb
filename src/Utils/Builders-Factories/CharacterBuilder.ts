import _AllAdvantagesList from "../../Database/Advantages";
import Character from "../../Types/Character";
import { Advantage, ImprovedCritical, MinionSideKick } from "../../Types/CharactersTraits/Advantage";
import { ListedFeat } from "../../Types/CharactersTraits/Feature";
import { CombatSkill, ExpertiseSkill, Skill } from "../../Types/CharactersTraits/Skill";
import { IDSeed, _PortControl } from "../IDGenerator";
import { _NotificationHub } from "../TraitRendering/NotificationRendering";

/**
 * Cria um novo Personagem.
 * @param {string} name Nome do Personagem.
 * @param {string} playerName Nome do jogador.
 * @param {boolean} isPC Se o personagem é PJ ou PdM.
 * @param {number} powerLevel Nível de Poder.
 * @param {number} pointsPerLevel Pontos de Personagem.
 * @returns {Character}
**/
export function createCharacter(name?: string, playerName?: string, isPC?: boolean, powerLevel?: number, pointsPerLevel?: number): Character {
    let character: Character = new Character();
    character.name = character.personalInfo.heroicName = name || character.name;
    character.playerName        = playerName || character.playerName;
    character.isPC              = (isPC !== undefined) ? isPC : character.isPC;
    character.powerLevel        = powerLevel || character.powerLevel;
    character.pointsPerLevel    = pointsPerLevel || character.pointsPerLevel;
    character.totalPoints       = character.powerLevel * character.pointsPerLevel;
    return character;
}

/**
 * Monta um novo nome de Personagem
 * @param {string[]} portNames Lista de Nome de Personagens.
 * @param {string} dupName Nome base para o personage. Por padrão, 'Personagem'.
 * @returns {string} Novo nome do Personagem.
**/
export function createCharacterName(portNames: string[], dupName: string = 'Personagem'): string {
    if(portNames.length === 0) return `${dupName} nº 1`;

    // Quero agora separar só as que começam co o nome da duplicação.
    // Então pego o nome da duplicação.
    let cleanDupName: string = (dupName.indexOf('nº') === -1) ? dupName : dupName.substring(0, dupName.indexOf('nº') - 1);

    let numberList: number[] = [];

    // Encontra os números existentes para o nome fornecido
    for (var i = 0; i < portNames.length; i++) {
        let item: string = portNames[i];
        
        if (item.startsWith(cleanDupName)) {
            let match = item.match(/nº (\d+)$/);
            if (match && match[1]) {
                numberList.push(Number(match[1]));
            }
        }
    }

    if(numberList.length === 0) return `${cleanDupName} nº 1`;

    // Obtém o maior número
    let highestNum: number = Math.max(...numberList);

    // Adiciona um novo item com o número incrementado
    return cleanDupName + ' nº ' + (highestNum + 1);
}

/**
 * Cria uma Perícia extra nova.
 * @param {number} type Tipo de Perícia 
 * (1- Especialidade, 2- Combate À Distância, 3- Combate Corpo-a-corpo).
 * @returns {Skill} Nova Perícia.
**/
function createSkill(type: number, abilityID: number = 1006): (Skill | undefined) {
    switch(type){
        case 1: return new ExpertiseSkill(IDSeed(), "Especialidade", abilityID);
        case 2: return new CombatSkill(IDSeed(), "Combate À Distância", true);
        case 3: return new CombatSkill(IDSeed(), "Combate Corpo-a-corpo", false);
        default: return undefined;
    }
}

export function createExtraSkill(skillList: Skill[], type: number) {
    let skill: (Skill | undefined) = undefined;

    switch(type) {
        // Força 1001
        case 4: skill   = createSkill(1, 1001); break;
        // Vigor 1002
        case 5: skill   = createSkill(1, 1002); break;
        // Agilidade 1003
        case 6: skill   = createSkill(1, 1003); break;
        // Destreza 1004
        case 7: skill   = createSkill(1, 1004); break;
        // Luta 1005
        case 8: skill   = createSkill(1, 1005); break;
        // Prontidão 1007
        case 9: skill   = createSkill(1, 1007); break;
        // Presença 1008
        case 10: skill  = createSkill(1, 1008); break;
        default: skill  = createSkill(type); break;
    }
    
    if(!skill) throw "ID de Skill inválido.";

    skillList.push(skill);
    
    _NotificationHub.addedItemNotification('Perícia', skill.name, 'lista de Perícias');
}

/**
 * Cria uma perícia de Especialidade.
 * @param abilityID ID da Habilidade para Especialidade.
 * @param expertise Nome da especialidade.
 * @returns {ExpertiseSkill}
**/
export function createExpertiseSkill(rank: number = 0, expertise: string = "", abilityID: number = 1006): ExpertiseSkill {
    let expertiseSkill: ExpertiseSkill = createSkill(1, abilityID) as ExpertiseSkill;
    expertiseSkill.rank = rank;
    if(expertise) expertiseSkill.name += `: ${expertise}`;
    expertiseSkill.trait = expertise;
    return expertiseSkill;
}

/**
 * Cria uma perícia de Combate Corpo-a-corpo.
 * @param {number[]} attacks Lista de ID de ataques.
 * @returns {CombatSkill}
**/
export function createCloseCombat(rank: number = 0, attacks: number[] = [], name: string = ''): CombatSkill {
    let closeCombat: CombatSkill = createSkill(3) as CombatSkill;
    closeCombat.rank = rank;
    closeCombat.chosenAttacks.list = [...attacks];
    closeCombat.name += `: ${name}`;
    if(attacks.length === 0) closeCombat.chosenAttacks.descriptor = name;
    return closeCombat;
}

/**
 * Cria uma perícia de Combate À Distância.
 * @param {number[]} attacks Lista de ID de ataques.
 * @returns {CombatSkill}
**/
export function createRangedCombat(rank: number = 0, attacks: number[] = [], name: string = ''): CombatSkill {
    let rangedCombat: CombatSkill = createSkill(2) as CombatSkill;
    rangedCombat.rank = rank;
    rangedCombat.chosenAttacks.list = [...attacks];
    rangedCombat.name += `: ${name}`;
    if(attacks.length === 0) rangedCombat.chosenAttacks.descriptor = name;
    return rangedCombat;
}

/**
 * Cria uma Vantagem a partir de seu ID.
 * @param {number} advID ID da Vantagem.
 * @returns {Advantage | ImprovedCritical | MinionSideKick}
**/
export function createAdvantage(advID: number | string, rank: number = 1, traitText: string = ''): (Advantage | ImprovedCritical | MinionSideKick | undefined) {
    let listedAdv: (ListedFeat | undefined) = undefined;
    if(typeof advID === 'string') {
        listedAdv = _AllAdvantagesList.find(elem => elem.name === advID);
    }
    else listedAdv = _AllAdvantagesList.find(elem => elem.id === advID)!;

    if(!listedAdv) return undefined;

    let advantage: Advantage;

    switch(advID){
        default: advantage = new Advantage(listedAdv); break;
        case 4039: advantage = new ImprovedCritical(listedAdv);  break;
        // Capanga
        case 4037: advantage = createMinionSidekick(listedAdv, true); break;
        // Parceiro
        case 4074: advantage = createMinionSidekick(listedAdv, false); break;
    }

    advantage.rank = rank;
    if(advantage.hasTrait) advantage.traitText = traitText;

    return advantage;
}

/**
 * Cria uma nova vantagem de Capanga ou de Parceiro.
 * @param {ListedFeat} advantage Listagem de Vantagem com as informações da Vantagem.
 * @param {boolean} isMinion Se é Capanga ou Parceiro.
 * @returns {MinionSideKick}
**/
export function createMinionSidekick(advantage: ListedFeat, isMinion: boolean): MinionSideKick {
    let adv: MinionSideKick = new MinionSideKick(advantage); 
    adv.character.name = adv.character.personalInfo.heroicName = `${(isMinion) ? "Capanga" : "Parceiro"}`;
    adv.character.powerLevel = _PortControl.currentPowerLevel;
    adv.character.totalPoints = (isMinion) ? (adv.rank * 15) : (adv.rank * 5);
    return adv;
}