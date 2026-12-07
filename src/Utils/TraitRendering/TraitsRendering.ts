import Character from "../../Types/Character";
import { ImprovedCritical } from "../../Types/CharactersTraits/Advantage";
import ChosenAttacks from "../../Types/CharactersTraits/ChosenAttacks";
import { Power } from "../../Types/CharactersTraits/Power";
import { CombatSkill, Skill } from "../../Types/CharactersTraits/Skill";
import Trait from "../../Types/CharactersTraits/Trait";
import { containsModifier, findPowerByID } from "../FindInCharacter/FindPower";
import { findTraitByID } from "../FindInCharacter/FindTrait";
import { findDistance, findMass, findTime, findVolume } from "../FindRanksMeasures";
import { findAbilityBySkill, getTotalSkill } from "../GetRanks/Skills";
import { getBaseRank } from "./PowerRendering";

/**
 * Ordena lista por nome.
 * @param {any[]} list - Lista de Características.
 * @returns {any[]} - Lista de Características, ordenada por nome.
 */
export function sortTraitList(list: any[]): any[] {
    return list.sort((itemA, itemB) => {return itemA.name.localeCompare(itemB.name)});
}

/**
 * Informa o tipo de Perícia é a perícia em questão.
 * @param {Skill} skill Perícia a ser testada.
 * @returns {number} 1- Especialidade, 2- A Distância, 3- Corpo-a-corpo. 0-  Normal
**/
export function typeOfSkill(skill: Skill): number {
    
    // Especialidade
    if(skill.name.startsWith("Especialidade")) return 1;
    // Se sou de Combate
    if('isRanged' in skill) {
        // Combate A Distância = 1
        if((skill as CombatSkill).isRanged) return 2;
        // Combate Corpo-a-corpo
        if(!(skill as CombatSkill).isRanged) return 3;
    }
    // Normal
    return 0;
}

/**
 * Nomear a Perícia corretamente.
 * @param {SKill} skill Perícia a ser renomeada.
 * @returns {string} Novo nome da Perícia.
**/
export function getSkillName(attackList: any[], skill: Skill): string {
    if(typeOfSkill(skill) < 2) return skill.name;
    let skillName: string = '';
    let baseName: string = (typeOfSkill(skill) === 2) ? 'Combate À Distância' : `Combate Corpo-a-corpo`;

    let chosenList: ChosenAttacks = (skill as CombatSkill).chosenAttacks;
    let firstAtackID: number = chosenList.list[0]
    let foundAttack: (any|undefined);
    
    skillName = `${baseName}`;
    if(chosenList.descriptor.length <= 0) {
        foundAttack = attackList.find((elem: any) => elem.id === firstAtackID);
        if(foundAttack) skillName = `${baseName}: ${foundAttack.name}`;
    }
    else if(chosenList.descriptor.length > 0) skillName = `${baseName}: ${chosenList.descriptor}`;

    return skillName;
}

/**
 * Renderiza a Perícia para ser adicionado nas exportações de personagem
 * @param advantage - A Perícia em questão.
 * @param character - Personagem para conseguir o nome de ataques de Perícias de Combate.
 * @returns {string} - Perícia renderizada com suas informações.
**/
export function renderSkillText(skill: Skill, character: Character): string {
    let textSheet: string = "";

    textSheet += `${skill.name} `;
    // Se especialidade
    if(typeOfSkill(skill) === 1) {
        let abrev: string = findAbilityBySkill(skill, character).abrev;
        textSheet += `(${abrev})`;
    }
    textSheet += ` ${skill.rank}`;
    let total: number = getTotalSkill(skill, character);
    let totalText: string = (total > -1) ? `+${getTotalSkill(skill, character)}` 
    : `${getTotalSkill(skill, character)}`;
    textSheet += ` (Total ${totalText})`;

    // Para Skills de Combate.
    /**
     * Primeiro pergunto se é uma Perícia de Combate ao perguntar se ele
     * tem o ChosenAttacks
    **/
    if((skill as CombatSkill).chosenAttacks !== undefined) {
        // ListedAttack serve para pegar o nome do Ataque.
        let listedAttack: (Trait|undefined);
        /**
         * FilterList eu crio um Set (um Arranjo com elementos únicos) para evitar 
         * repetição e depois pergunto se:
         * → Tem ataques.
         * → Se não é uma lista de valores inexistentes, isto é, ter um elemento e ele ser -1.
         */
        let filterList = new Set((skill as CombatSkill).chosenAttacks.list);
        let openParenteses: boolean = (skill as CombatSkill).chosenAttacks.list.length > 0
        && ((filterList.size > 1) || (filterList.size === 1 && !filterList.has(-1)));

        let attacks: string = '';
        if(openParenteses) {
            for(let attack of (skill as CombatSkill).chosenAttacks.list) {
                listedAttack = findTraitByID(attack, character) || findPowerByID(attack, character.powers);
                if(listedAttack !== undefined) {
                    attacks += `${listedAttack.name}, `;
                }
            }
            attacks = attacks.replace(/..$/,"");

            if(attacks.length > 0) textSheet += ` [${attacks}]`;
        }
    }
    textSheet += ', ';
    return textSheet;
}

/**
 * Renderiza a vantagem para ser adicionado nas exportações de personagem
 * @param advantage - A Vantagem em questão.
 * @param character - Personagem para conseguir o nome de ataques de Crítico Aprimorado.
 * @returns {string} - Vantagem renderizada com suas informações.
**/
export function renderAdvantageText(advantage: any, character: Character): string {
    let textSheet: string = ``;
    if(advantage.rank === 0) return textSheet;
    
    textSheet += `${advantage.name}`;
    if(advantage.rank > 1) textSheet += ` ${advantage.rank}`;
    if(advantage.traitText !== "") textSheet += ` (${advantage.traitText})`;

    /**
     * Primeiro pergunto se é uma Perícia de Combate ao perguntar se ele
     * tem o ChosenAttacks
    **/
    if((advantage as ImprovedCritical).chosenAttacks !== undefined) {
        // ListedAttack serve para pegar o nome do Ataque.
        let listedAttack: (Trait|undefined);
        /**
         * FilterList eu crio um Set (um Arranjo com elementos únicos) para evitar 
         * repetição e depois pergunto se:
         * → Tem ataques.
         * → Se não é uma lista de valores inexistentes, isto é, ter um elemento e ele ser -1.
         */
        let filterList = new Set((advantage as ImprovedCritical).chosenAttacks.list);
        let openParenteses: boolean = (advantage as ImprovedCritical).chosenAttacks.list.length > 0
        && ((filterList.size > 1) || (filterList.size === 1 && !filterList.has(-1)));

        let attacks: string = '';
        if(openParenteses) {
            for(let attack of (advantage as ImprovedCritical).chosenAttacks.list) {
                listedAttack = findTraitByID(attack, character) || findPowerByID(attack, character.powers);
                if(listedAttack !== undefined) {
                    attacks += `${listedAttack.name}, `;
                }
            }
            attacks = attacks.replace(/..$/,"");
        }

        if(attacks.length > 0) textSheet += ` [${attacks}]`;
    }

    textSheet += `, `;
    return textSheet;
}

/**
 * Essa função serve para contabilizar as graduações de Vantagens
 * para definir se existe vantagens que valem ser listadas.
 * @param {any[]} advantageList - Lista de Vantagens
 * @returns {boolean}
**/
export function hasAdvantageRanks(advantageList: any[]): boolean {
    let total: number = advantageList.reduce((total, adv) => { return total + adv.rank; }, 0);
    return (total > 0);
}

/**
 * Informa os benefícios que o poder concede.
 * @param {Power} power - Poder em questão.
 * @returns {string} - Descrição dos benefícios do Poder.
**/
export function powerBenefits(power: Power): string {
    let itens: string;

    let effectID: number = power.effectID;
    let rank: number = getBaseRank(power);

    switch(effectID) {
        // Defesa Impenetrável
        case 5044: return `Você ignora efeitos com graduação menor ou igual a ${Math.ceil(rank / 2)}`;
        // Alongamento
        case 5002: 
            return `Distância de ${findDistance(rank)} e bônus de ${rank >= 5 ? 5 : rank} para agarrar.`;
        // Ambiente
        case 5003: return `Afeta uma distância de ${findDistance(rank - 1)}.`;
        // Comunicação
        case 5008: 
            switch(rank){
                default: return "";
                case 1: return "Perto: até 30 metros";
                case 2: return "Próximo: dentro de 1,5 quilômetros";
                case 3: return "Longo: Dentro do mesmo Estado (ou de uma nação pequena)";
                case 4: return "Mundial: qualquer lugar da Terra (ou planeta de tamanho parecido)";
                case 5: return "Ilimitado: na prática, qualquer lugar";
            }
        // Crescimento
        case 5010: 
            itens = ``;
            // Proteção
            let isVigorTxt: string = (containsModifier(power, 501002)) ? 'Proteção' : 'Vigor';
            // Densidade
            if(containsModifier(power, 501001)) {
                itens += `Força +${rank}, ${isVigorTxt} ${rank}, `;
                itens += `Intimidação +${Math.floor(rank/2)}`;
            }
            // Somente Aumentar Tamanho
            else if(containsModifier(power, 501003)) {
                itens += `Tamanho ${Math.floor(rank/4)}, Massa +${rank},`;
                itens += `Intimidação +${Math.floor(rank/2)},`;
                itens += `Defesas Ativas -${Math.floor(rank/2)}, Furtividade -${rank}.,`;
                itens += `Velocidade +${Math.floor(rank/8)}.`;
            }
            else {
                itens += `Tamanho ${Math.floor(rank/4)}, Massa +${rank},`;
                itens += `Força +${rank}, ${isVigorTxt} ${rank}, `;
                itens += `Intimidação +${Math.floor(rank/2)},`;
                itens += `Defesas Ativas -${Math.floor(rank/2)}, Furtividade -${rank},`;
                itens += `Velocidade +${Math.floor(rank/8)}.`;
            }
            return itens;
        // Criar
        case 5011: return `Total de volume igual a ${findVolume(rank)}.`;
        // Encolhimento
        case 5015: 
            itens = ``;
            let hasStrTxt: string = (containsModifier(power, 501502)) ? '' : '/Força';
            itens += `Tamanho${hasStrTxt} -${Math.floor(rank/4)} +  Massa -${rank}. \n`;
            itens += `Defesas Ativas +${Math.floor(rank/2)}, Furtividade +${rank}. \n`;
            itens += `Intimidação -${Math.floor(rank/2)}. \n`;
            itens += `Velocidade -${Math.floor(rank/8)}.`;
            return itens;
        // Escavação
        case 5017: return `Você se move através de terra e da areia a uma graduação de velocidade igual a ${findDistance(rank - 5)}/ação de movimento. `;
        // Ilusão
        case 5018: return `Área num total de volume igual a ${findVolume(rank)}.`;
        // Imortalidade
        case 5019: return `Volta a vida em ${findTime(19 - rank)}.`
        // Intangibilidade
        case 5021: 
            switch(rank){
                default: 
                case 1: return "Fluido";
                case 2: return "Gasoso";
                case 3: return "Energia";
                case 4: return "Espectral";
            }
        // Invocar
        case 5022: return `Capanga com ${(rank * 15)} pontos de poder.`;
        // Membros Extras
        case 5024: return `Bônus de ${(rank > 5) ? 5 : rank} para agarrar com todos braços.`;
        // Morfar
        case 5025: 
            switch(rank){
                default: 
                case 1: return "Uma única aparência.";
                case 2: return "Grupo Restrito.";
                case 3: return "Grupo Amplo.";
                case 4: return "Qualquer forma.";
            }
        // Mover Objetos
        case 5026: return `Levanta um total de ${findMass(rank)}.`;
        // Natação
        case 5028: return `Velocidade aquática de ${findDistance(rank)}/ação de movimento e ${findDistance(rank + 9)}/hora.`;
        // Regeneração 
        case 5032: 
            // toFixed(2)
            let value: number = (10 % rank === 0) ? (10 / rank) : parseFloat((10 / rank).toFixed(2));
            return `-1 Penalidade em Resistência a cada ${value} rodadas.`;
        // Salto
        case 5033: return `Salta um total de ${findDistance(rank - 2)}.`;
        // Sentido Remoto
        case 5034: return `Expande sentido em um local dentro de ${findDistance(rank)}.`;
        // Teleporte
        case 5036: 
            if(containsModifier(power, 503602)) {
                return `Teleporta dentro de ${findDistance(rank)} e Estendido ${findDistance(rank + 8)}.`
            }
            else return `Teleporta dentro de ${findDistance(rank)}.`;
        // Transformar
        case 5037: return `Afeta uma massa de ${findMass(rank - 7)}.`;
        // Variável
        case 5038: return `Efeitos até um total de ${(rank * 5)} pontos.`;
        // Velocidade
        case 5039: return `Velocidade terrestre de ${findDistance(rank)}/movimento e ${findDistance(rank + 9)}/hora.`;
        // Voo
        case 5040: return `Velocidade de voo de ${findDistance(rank)}/ação de movimento e ${findDistance(rank + 9)}/hora.`;
        // Levantamento de Carga
        case 5050: return `+${rank} de Força para apenas levantamento de carga.`;
        default: return "";
    }
}

/**
 * Informa os benefícios da Opção de Poder.
 * @param optionID - ID da Opção de Poder.
 * @param rank - Graduação da Opção de Poder.
 * @returns {string} - Descrição do Benefício.
**/
export function optionBenefits(optionID: number, rank: number): string {
    switch(optionID) {
        // Ambiente 5003 - Calor
        case 500301: 
            if(rank === 1) return "Calor Intenso";
			else return "Calor Extremo";
        // Ambiente - Frio
        case 500302: 
            if(rank === 1) return "Frio Intenso";
			else return "Frio Extremo";
        // Ambiente - Impedir Movimento
        case 500303:
            if(rank === 1) return "Velocidade de movimento na área reduzida em 1 graduação";
			else return "Velocidade de movimento na área reduzida em 2 graduações";
        // Ambiente - Luz
        case 500304: 
            if(rank === 1) return "Luz reduz camuflagem total de escuridão para parcial e parcial para nenhuma.";
			else return "Luz intensa quanto um dia ensolarado, eliminando toda camuflagem concedida por escuridão.";
        // Ambiente - Visibilidade
        case 500305: 
            if(rank === 1) return "Penalidade de –2 em testes de Percepção.";
            else return "Penalidade de –5 em testes de Percepção.";
        // Compreender - Animais
        case 500701:
            if(rank === 1) return "Compreender ou Falar Animais.";
            else return "Compreender e Falar com Animais.";
        // Compreender - Espíritos
        case 500702: 
            if(rank === 1) return "Você opera como um \"médium\", sendo capaz de perceber os espíritos e relatar o que ouve e vê.";
            else return "Você opera como um \"médium\", sendo capaz de perceber os espíritos e relatar o que ouve e vê. Você também é compreendido pelos habitantes do mundo espiritual.";
        // Compreender - Idiomas
        case 500703:
            switch(rank) {
				case 1: return "Você pode falar ou compreender todos os idiomas."
				case 2: return "Você pode falar e compreender todos os idiomas.";
				case 3: return "Você pode falar e compreender todos os idiomas. Qualquer um capaz de ouvir você pode compreender o que você diz, independente do idioma.";
				default: return "";
			}
        // Compreender - Ler todos idiomas
        case 500706: return 'Você é capaz de ler qualquer idioma que você compreenda.'
        // Compreender - Máquinas
        case 500704: return "Você pode se comunicar com dispositivos eletrônicos, fazendo indagações e compreendendo suas respostas.";            
        // Compreender - Plantas
        case 500705: return "Você pode se comunicar com plantas, tanto as normais quando criaturas-planta.";
        // Movimento - Andar na Água
        case 502702: 
            if(rank === 1) return "Você pode ficar em pé e se mover à sua graduação de velocidade terrestre sobre a superfície da água, areia movediça e outros líquidos sem afundar, mas afunda se cair.";
            else return "Você pode ficar em pé e se mover à sua graduação de velocidade terrestre sobre a superfície da água, areia movediça e outros líquidos sem afundar, e você só afunda caso assim escolha.";
        // Movimento - Estabilidade
        case 502706: return `Reduz em ${rank} a penalidade de velocidade por mover-se através de obstáculos.`;
        // Movimento - Escalar Paredes
        case 502705:
            if(rank === 1) return "Escalar vulnerável e em Velocidade terreste -1.";
			else return "Escala com sua velocidade total e não fica vulnerável.";
        // Movimento - Permear
        case 502707: 
            if(rank === 1) return "Você se move igual a sua graduação de velocidade –2 através de qualquer objeto físico";
            else if(rank === 2) return "Você se move igual a sua graduação de velocidade –1 através de qualquer objeto físico";
            else return "Você se move igual a sua graduação de velocidade normal através de qualquer objeto físico";
        // Movimento - Viagem Espacial
        case 502711: 
            switch(rank) {
                default: return 'Você pode viajar para outros planetas do sistema solar';
                case 2: return 'Você pode viajar para outros sistemas solares.';
                case 3: return 'Você pode viajar para sistemas estelares distantes, até outras galáxias.';
            }
        // Sentidos - Detecção
        case 503510: 
            if(rank === 1) return 'Detecta Perto.'
            return 'Detecta à Distância.';
        // Sentidos - Estendido
        case 503512: return `Alcance do sentido aumentado em x${Math.pow(10, rank)}.`;
        // Sentidos - Rápido
        case 503521: return `Captação com sentido em x${Math.pow(10, rank)}.`;
        // Sentidos - Rastrear
        case 503522: 
            if(rank ===1) 
            return `Você se move à sua graduação de velocidade –1 enquanto rastreia`; 
            else return `Você pode se mover à sua velocidade normal total enquanto rastreia.`;
        // Sentidos - Visão Microscópica
        case 503529: 
            switch(rank) {
                default: return ``;
                case 1: return `Você enxerga objetos do tamanho de poeira.`;
                case 2: return `Você enxerga objetos do tamanho de células.`;
                case 3: return `Você enxerga objetos do tamanho de DNA e moléculas complexas.`;
                case 4: return `Você enxerga objetos do tamanho de átomos.`;
            }
        
        default: return "";
    }
}

/**
 * Informa descrição do tipo de Poder.
 * @param typeID - ID do Tipo de Poder.
 * @returns {string} - Descrição do Tipo de Poder.
**/
export function powerTypeDescription(typeID: number): string {
    switch(typeID) {
        default: return '';
        // Geral
        case 0: return 'Os efeitos gerais não se encaixam em nenhuma outra categoria. Não são regidos por regras especiais além daquelas dadas na descrição do efeito.';
        // Ataque
        case 1: return 'Efeitos de ataque são usados ofensivamente. Exigem uma ação padrão, um teste de ataque e causam dano, atrapalham ou de alguma outra maneira interferem com o alvo. Sua duração é normalmente instantânea, embora seu resultado possa durar até que o alvo se recupere. Efeitos de ataque sempre permitem um teste de salvamento.';
        // Controle
        case 2: return 'Efeitos de controle concedem influência sobre alguma coisa, de objetos ao ambiente. Exigem uma ação padrão para serem ativados, mas então podem ser sustentados normalmente. Normalmente exigem um teste de ataque e permitem um teste de salvamento, pelo menos contra alvos que não estejam dispostos a cooperar.';
        // Defesa
        case 3: return 'Efeitos de defesa concedem um bônus em testes de salvamento ou imunidade contra condições e efeitos específicos. A maioria dos efeitos de defesa funciona apenas no usuário e é sutil e permanente. Alguns são ativados e sustentados, o que significa que podem ser ligados e desligados.';
        // Movimento
        case 4: return 'Efeitos de movimento permitem que os personagens se desloquem de diversas maneiras. Alguns fornecem graduações de velocidade com uma forma específica de movimento — como terrestre, aquático ou aéreo —, enquanto outros oferecem diferentes modos de movimento, como andar pelas paredes ou serpentear pelo chão. Embora ativar um efeito de movimento seja tipicamente uma ação livre, o personagem ainda deve usar uma ação de movimento para efetivamente se deslocar usando o efeito. Assim, a ação do efeito Voo é "livre" e ativá-lo concede ao personagem velocidade de voo igual à sua graduação no efeito, mas mover-se a essa graduação de velocidade continua exigindo uma ação de movimento.';
        // Sensorial
        case 5: return 'Efeitos sensoriais ampliam ou alteram os sentidos. Efeitos sensoriais normalmente exigem uma ação livre para serem ativados e sustentados, ou são permanentes e estão sempre em funcionamento.';
    }
}

/**
 * Informa o Tipo de Alcance.
 * @param {number} typeID - ID do Tipo de Alcance.
 * @returns {string} - Descrição do Alcance.
**/
export function rangeTypeDescription(typeID: number): string {
    switch(typeID) {
        default: return '';
        // Pessoal
        case 0: return 'O efeito funciona apenas em você, o usuário.';
        // Perto
        case 1: return 'O efeito pode visar qualquer coisa que você toque. Tocar um alvo contra sua vontade exige um teste de ataque desarmado contra o Aparar do alvo.';
        // À Distância
        case 2: return 'O efeito funciona à distância, limitado pela percepção e pela rota, e exige um teste de ataque à distância contra a defesa de Esquiva do alvo. Um efeito à distância tem alcance curto de (graduação x 7,5 metros), alcance médio de (graduação x 15 metros) e alcance longo de (graduação x 30 metros). Ataques à distância média sofrem uma penalidade de circunstância de –2, enquanto ataques à distância longa sofrem uma penalidade de circunstância de –5.';
        // Percepção
        case 3: return 'O efeito funciona em qualquer alvo que você possa perceber com um sentido Acurado, sem necessidade de um teste de ataque. Caso não possa perceber o alvo com precisão, você não pode afetá-lo.';
        // Graduação
        case 4: return 'O alcance ou área do efeito é determinado pela graduação, como dado em sua descrição.';
    }
}

/**
 * Informa a detalhe da duração do poder.
 * @param {number} typeID - ID da Duração.
 * @returns {string} - Descrição da Duração.
**/
export function durationTypeDescription(typeID: number): string {
    switch(typeID) {
        default: return '';
        // Instantâneo
        case 1: return 'Quando usado, o efeito ocorre e termina no mesmo turno, embora seu resultado permaneça.';
        // Concentração
        case 2: return 'Você pode manter um efeito de concentração usando uma ação padrão todo turno. Caso seja incapaz de usar a ação necessária, ou simplesmente escolha não fazê-lo, o efeito termina.';
        // Sustentado
        case 3: return 'Você pode manter um efeito sustentado usando uma ação livre todo turno. Caso seja incapaz de usar a ação necessária, ou simplesmente escolha não fazê-lo, o efeito termina.';
        // Contínuo
        case 4: return 'O efeito dura tanto quanto você quiser, sem que nenhuma ação de sua parte seja exigida. Uma vez ativo, continua assim até que você escolha desativá-lo (uma ação livre).';
        // Permanente
        case 5: return 'O efeito está sempre ativo e não pode ser desativado, mesmo que você queira. Um efeito permanente não pode ser melhorado com esforço extra.';
    }
}