import Character from "../../Types/Character";
import { Advantage, MinionSideKick } from "../../Types/CharactersTraits/Advantage";
import { Damage, Morph, Power, StrengthEffect, Summon } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { makeAdvByID, makeSkill } from "../CreationFactory";
import { filterCombatSkills } from "../FindInCharacter/FindBonus";
import { findEnhancedAdvantage } from "../FindInCharacter/FindEnhancements";
import { findAllPowerEquipments } from "../FindInCharacter/FindEquipment";
import { findPowersByEffect, findPowerByID } from "../FindInCharacter/FindPower";
import { findAdvantage, FindAllAttacks, findExtraCharacters, getEnhancedAbilityByID } from "../FindInCharacter/FindTrait";
import { getPowerLevel, getFullPoints } from "../NPCCalculation";
import { alienHunterComplications, alienHunterPowers, alienHybridComplications, alienHybridPowers, alienInfiltratorComplications, alienInfiltratorPowers, angelComplications, angelPowers, bastetComplications, bastetPowers, beastComplications, beastPowers, brainlessZombieComplications, brainlessZombiePowers, classicVampireComplications, classicVampirePowers, constructComplications, constructPowers, demonComplications, demonPowers, doppelgangerComplications, doppelgangerPowers, familiarComplications, familiarPowers, ghostComplications, ghostPowers, golemComplications, golemPowers, immortalComplications, immortalPowers, lycanthropeComplications, lycanthropePowers, metroVampireComplications, metroVampirePowers, mummyComplications, mummyPowers, possessorComplications, possessorPowers, robotComplications, robotPowers, scientificExperimentComplications, scientificExperimentPowers, swarmerComplications, swarmerPowers, zombieComplications, zombiePowers } from "../PowerLists/TemplatesPowers";
import { typeOfPower } from "../TraitRendering/PowerRendering";
import { getSkillName } from "../TraitRendering/TraitsRendering";

/**
 * Atualiza Invocação de um personagem.
 * @param {Character} character Personagem que contém a invocação.
 * @param {Character} upSummon Ficha alterada da Invocação.
 * @returns {Character[]} Lista de Invocações atualizados.
**/
export function updateSummonsPoints(character: Character): void {
    let ppPerPL, powerLevel: number;
    
    let summonList: Summon[] = findPowersByEffect(5022, character.powers, false) as Summon[];

    powerLevel = getPowerLevel(character);
    for(let summonPower of summonList) {
        for(let i = 0; i < summonPower.summons.length; i++) {
            ppPerPL = summonPower.summons[i].pointsPerLevel;
            powerLevel = powerLevel;
            summonPower.summons[i].totalPoints = ppPerPL * summonPower.rank;
        }
    }
}

/**
 * Atualiza Invocação de um personagem.
 * @param {Character} character Personagem que contém a invocação.
 * @param {Character} upSummon Ficha alterada da Invocação.
 * @returns {Character[]} Lista de Invocações atualizados.
**/
export function updateMorphPoints(character: Character): void {
    let morphList: Morph[] = findPowersByEffect(5025, character.powers, false) as Morph[];

    let charTotalPoints: number = getFullPoints(character);
    for(let morphPower of morphList) {
        for(let i = 0; i < morphPower.characters.length; i++) {
            morphPower.characters[i].powerLevel = getPowerLevel(character);
            morphPower.characters[i].totalPoints = charTotalPoints;
        }
    }
}

/**
 * Atualiza Invocação de um personagem.
 * @param {Character} character Personagem que contém a invocação.
 * @param {Character} upSummon Ficha alterada da Invocação.
 * @returns {Character[]} Lista de Invocações atualizados.
**/
export function updateSummons(character: Character, upSummon: Character): Character[] {
    let summonList: Summon[] = findPowersByEffect(5022, character.powers, false) as Summon[];
    for(let summonPower of summonList) {
        for(let i = 0; i < summonPower.summons.length; i++) {
            if(summonPower.summons[i].id === upSummon.id) {
                summonPower.summons[i] = upSummon;
            }
        }
    }

    let summons: Character[] = [];
    for(let effect of summonList) {
        for(let summon of effect.summons) {
            summons.push(summon);
        }
    }

    return summons;
}

/**
 * Atualiza Metamorfo de um personagem.
 * @param {Character} character Personagem que contém Metamorfos.
 * @param {Character} upMetamorph Ficha de Metamorfose alterada. 
 * @returns {Character[]} Lista de Metamorofos atualizados.
**/
export function updateMorphs(character: Character, upMetamorph: Character): Character[] {
    let morphList: Morph[] = findPowersByEffect(5025, character.powers, false) as Morph[];
    for(let morphPower of morphList) {
        for(let i = 0; i < morphPower.characters.length; i++) {
            if(morphPower.characters[i].id === upMetamorph.id) {
                morphPower.characters[i] = upMetamorph;
            }
        }
    }


    let metamorphs: Character[] = [];
    for(let effect of morphList) {
        for(let metamorph of effect.characters) {
            metamorphs.push(metamorph);
        }
    }

    return metamorphs;
}

/**
 * Atualiza Capanga/Parceiro de um personagem.
 * @param {Character} character Personagem que contém Capanga/Parceiro.
 * @param {Character} upMinionSide Ficha de Capanga alterado.
 * @param {boolean} isMinion Se é Capanga ou Parceiro.
 * @returns {Character[]} Lista de Capangas e Parceiros atualizada.
**/
export function updateMinionSidekick(character: Character, upMinionSide: Character, isMinion: boolean): Character[] {
    let minionSideList: Character[] = [];
    let advID: number = (isMinion) ? 4037 : 4074;

    let advList: MinionSideKick[] = [findAdvantage(advID, character.advantages)].concat(findEnhancedAdvantage(advID, character.powers)) as MinionSideKick[];

    advList = advList.filter(elem => elem !== undefined);

    for(let adv of advList) {
        if(adv.character.id === upMinionSide.id) {
            adv.character = upMinionSide;
        }
    }

    return minionSideList;
}

/**
 * Atualizo a Força em todos efeitos de dano.
 * @param {Character} character Personagem a atualizar.
**/
export function updateStrength(character: Character): void {
    let damages: Damage[] = findPowersByEffect(5013, character.powers) as Damage[];
    let strEffects: StrengthEffect[] = findPowersByEffect(5047, character.powers) as StrengthEffect[];
    let equipPowers: Power[] = findAllPowerEquipments(character.equipment);
    let equipDamages: Damage[] = equipPowers.filter(elem => typeOfPower(elem.effectID) === Damage) as Damage[];
    let equipStrengthEffect: StrengthEffect[] = equipPowers.filter(elem => typeOfPower(elem.effectID) === StrengthEffect) as StrengthEffect[];

    let strengthPowers: Power[] = [];
    strengthPowers = strengthPowers.concat(damages, strEffects, equipDamages, equipStrengthEffect);

    let strength: number = getEnhancedAbilityByID(1001, character);
    for(let strPower of strengthPowers) {
        (strPower as (Damage|StrengthEffect)).strengthRanks = strength;
    }
}

/**
 * Atualizo Pontuação e Nível de Poder para personagens extras de um personagem.
 * @param {Character} character Personagem.
 * @param {number} powerLevel Nível de Poder novo.
**/
export function updateExtraSheetsPowerLevel(character: Character, powerLevel: number): void {
    let extraCharacters: Character[] = findExtraCharacters(character);
    for(let extraChar of extraCharacters) {
        extraChar.powerLevel = powerLevel;
        extraChar.totalPoints = powerLevel * extraChar.pointsPerLevel;
    }
}

/**
 * Esta função tem a funcionalidade de remover IDs de poderes de 
 * perícias de combate. 
 * Ainda em desenvolvimento.
 * @param {Power[]} powers Lista de Poderes
 * @param {Skill[]} skills Perícias
**/
export function updateCombatSkills(character: Character): void {
    let combatSkills: CombatSkill[] = filterCombatSkills(character.extraSkills);
    let closeSkills: CombatSkill[] = combatSkills.filter((elem: CombatSkill) => !elem.isRanged);
    let rangedSkills: CombatSkill[] = combatSkills.filter((elem: CombatSkill) => elem.isRanged);

    let closeList: any[] = FindAllAttacks(character, false);
    let rangedList: any[] = FindAllAttacks(character, true);
    let attackList: any[] = closeList.concat(rangedList);

    let attack: (any|undefined) = undefined; 
    let index: number;
    for(let close of closeSkills) {
        for(let listedAttack of close.chosenAttacks.list) {
            if(listedAttack === 0 || listedAttack === 1) continue;
            attack = findPowerByID(listedAttack, character.powers);
            if(attack) {
                if(attack.rangeID === 2 || attack.rangeID === 3) {
                    index = close.chosenAttacks.list.findIndex((elem: number) => elem === attack.id);
                    close.chosenAttacks.list.splice(index, 1);
                }
            }
            else {
                index = close.chosenAttacks.list.findIndex((elem: number) => elem === listedAttack);
                close.chosenAttacks.list.splice(index, 1);
            }
        }
        close.name = getSkillName(attackList, close);
    }

    for(let ranged of rangedSkills) {
        for(let listedAttack of ranged.chosenAttacks.list) {
            if(listedAttack === 2) continue;
            attack = findPowerByID(listedAttack, character.powers);
            if(attack) {
                if(attack.rangeID === 1 || attack.rangeID === 3) {
                    index = ranged.chosenAttacks.list.findIndex((elem: number) => elem === attack.id);
                    ranged.chosenAttacks.list.splice(index, 1);
                }
            }
            else {
                index = ranged.chosenAttacks.list.findIndex((elem: number) => elem === listedAttack);
                ranged.chosenAttacks.list.splice(index, 1);
            }
            ranged.name = getSkillName(attackList, ranged);
        }
    }
}

/**
 * Adiciona Poderes, Complicações e faz ajuste a fichas de 
 * acordo com o modelo selecionado para o personagem.
 * @param {number} templateID 
 * @param {character} character 
**/
export function addTemplate(templateID: number, character: Character) {
    switch(templateID) {
        default: return;
        // Construto
        case 1: 
            // Zero Vigor.
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            // Adiciono Poderes.
            character.powers = constructPowers();
            // Adiciono Complicações.
            character.complications = constructComplications();
        break;
        // 2 Alien Caçador
        case 2:
            //+2 For, +2 Agi, +2 Des, +2 Lut, +1 Int
            increaseAbility('for', 2, character);
            increaseAbility('agi', 2, character);
            increaseAbility('des', 2, character);
            increaseAbility('lut', 2, character);
            increaseAbility('int', 1, character);
            // Avaliação e Equipamento => Sem Equipamento.
            character.advantages = [makeAdvByID(4025)];
            // Especialidade Sobrevivência +5, Especialidade Tática +5, Intimidação +4
            let expertiseSurvival: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            expertiseSurvival.trait = "Sobrevivência";
            expertiseSurvival.rank = 5;
            character.extraSkills.push(expertiseSurvival);
            let expertiseTatics: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            expertiseTatics.trait = "Táticas";
            expertiseTatics.rank = 5;
            character.extraSkills.push(expertiseTatics);
            setSkill('inti', 4, character);
            // Poderes
            character.powers = alienHunterPowers();
            character.complications = alienHunterComplications();
        break;
        // 3 Alien Híbrido
        case 3:
            //+2 VIG, +2 AGI
            increaseAbility('vig', 2, character);
            increaseAbility('agi', 2, character);
            // Duro de Matar
            character.advantages = [makeAdvByID(4046)];
            // Intimidação +4
            setSkill('inti', 4, character);
            // Poderes
            character.powers = alienHybridPowers();
            character.complications = alienHybridComplications();
        break;
        // 4 Alien Infiltrador
        case 4:
            //+3 INT
            increaseAbility('int', 3, character);
            // Faz Tudo
            character.advantages = [makeAdvByID(4056)];
            // Enganação +4, Investigação +4
            setSkill('enga', 4, character);
            setSkill('inve', 4, character);
            // Poderes
            character.powers = alienInfiltratorPowers();
            character.complications = alienInfiltratorComplications();
        break;
        // 5 Anjo
        case 5:
            // Presença +3
            increaseAbility("pre", 3, character);
            // Atraente, Tontear (intimidação), Fascinar (Intimidação)
            let fascinateInti: Advantage = makeAdvByID(4055);
            fascinateInti.traitText = "Intimidação";
            character.advantages = [makeAdvByID(4024), makeAdvByID(4090), fascinateInti];
            // Intuição +2, Intimidação +6
            increaseSkill('intu', 2, character);
            increaseSkill('inti', 6, character);
            // Poderes
            character.powers = angelPowers();
            // Complicações
            character.complications = angelComplications();
        break;
        // 6 Bastet
        case 6:
            // Agi +3, Des +3
            increaseAbility('agi', 3, character);
            increaseAbility('des', 3, character);
            // Agarrar Aprimorado, Evasão, Finta Ágil
            character.advantages = [makeAdvByID(4002), makeAdvByID(4054), makeAdvByID(4058)];
            // Acrobacia 5, Furtividade 5
            increaseSkill('acro', 5, character);
            increaseSkill('furt', 5, character);
            // Poderes
            character.powers = bastetPowers();
            // Complicação
            character.complications = bastetComplications();
        break;
        // 7 Demônio
        case 7:
            // Pre +3
            increaseAbility('pre', 3, character);
            // Atraente, Tontear (Enganação), Fascinar (Enganação)
            let fascinateDeception: Advantage = makeAdvByID(4055);
            fascinateDeception.traitText = "Enganação";
            character.advantages = [makeAdvByID(4024), makeAdvByID(4089), fascinateDeception];
            // Enganação +4, Intuição +4, Persuasão +4
            increaseSkill('enga', 4, character);
            increaseSkill('intu', 4, character);
            increaseSkill('persu', 4, character);
            // Poderes
            character.powers = demonPowers();
            // Complicações
            character.complications = demonComplications();
        break;
        // 8 Doppelganger
        case 8:
            // Int +2
            increaseAbility('int', 2, character);
            // Fascinar Enganação, Faz Tudo, Memória Eidética, Tontear Enganação, Zombar
            let fascinateDoppel: Advantage = makeAdvByID(4055);
            fascinateDoppel.traitText = "Enganação";
            character.advantages = [fascinateDoppel, makeAdvByID(4056), makeAdvByID(4069), makeAdvByID(4089), makeAdvByID(4097)];
            // Enganação +4
            increaseSkill('enga', 4, character);
            // Poderes
            character.powers = doppelgangerPowers();
            // Complicações
            character.complications = doppelgangerComplications();
        break;
        // 9 Drone
        case 9:
            // AGI +4, LUT +2
            increaseAbility('agi', 4, character);
            increaseAbility('lut', 2, character);
            // Ação em Movimento, Ataque Imprudente, Ataque Poderoso, Evasão
            character.advantages = [makeAdvByID(4001), makeAdvByID(4018), makeAdvByID(4019), makeAdvByID(4054)];
            // Intimidação +4
            increaseSkill('inti', 4, character);
            // Poderes
            character.powers = swarmerPowers();
            // Complicações
            character.complications = swarmerComplications();
        break;
        // 10 Experimento Científico Maluco
        case 10:
            // For +2, Vig +2, Agi +3, Pro +1
            increaseAbility('for', 2, character);
            increaseAbility('vig', 2, character);
            increaseAbility('agi', 3, character);
            increaseAbility('pro', 1, character);
            // Ação em Movimento, Esconder-se a Plena Vista, Iniciativa Aprimorada.
            character.advantages = [makeAdvByID(4001), makeAdvByID(4049), makeAdvByID(4061)];
            // Percepção +6
            increaseSkill('perc', 6, character);
            // Poderes
            character.powers = scientificExperimentPowers();
            // Complicações
            character.complications = scientificExperimentComplications();
        break;
        // 11 Fantasma
        case 11:
            // Vig -
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            // Poderes
            character.powers = ghostPowers();
            // Complicações
            character.complications = ghostComplications();
        break;
        // 12 Fera
        case 12:
            // For +3, Vig +3, Agi +2, Pro +1
            increaseAbility('for', 3, character);
            increaseAbility('vig', 3, character);
            increaseAbility('agi', 2, character);
            increaseAbility('pro', 1, character);
            // Ação em Movimento, Ataque Poderoso
            character.advantages = [makeAdvByID(4001), makeAdvByID(4019)];
            // Percepção +4
            increaseSkill('perc', 4, character);
            // Poderes
            character.powers = beastPowers();
            // Complicações
            character.complications = beastComplications();
        break;
        // 13 Golem
        case 13:
            // For +2, Vig +2
            increaseAbility('for', 2, character);
            increaseAbility('vig', 2, character);
            // Duro de Matar
            character.advantages = [makeAdvByID(4046)];
            // Poderes
            character.powers = golemPowers();
            // Complicações
            character.complications = golemComplications();
        break;
        // 14 Imortal
        case 14:
            // Int +2, Pro +2
            increaseAbility('int', 2, character);
            increaseAbility('pro', 2, character);
            // Destemido, Faz Tudo
            character.advantages = [makeAdvByID(4045), makeAdvByID(4056)];
            // Especialidade História 6, Especialidade Magia 6, Especialidade Teologia 6
            let historyExpertise: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            historyExpertise.rank = 6;
            historyExpertise.trait = "História";
            let magicExpertise: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            magicExpertise.rank = 6;
            magicExpertise.trait = "Magia";
            let teologyExpertise: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            teologyExpertise.rank = 6;
            teologyExpertise.trait = "Teologia";

            character.extraSkills = [historyExpertise, magicExpertise, teologyExpertise];
            // Poderes
            character.powers = immortalPowers();
            // Complicações
            character.complications = immortalComplications();
        break;
        // 15 Licantropo
        case 15:
            // For +2, Vig +3
            increaseAbility('for', 2, character);
            increaseAbility('vig', 3, character);
            // Ataque Corpo-a-corpo, Iniciativa Aprimorada 2
            let improvedInitiative: Advantage = makeAdvByID(4061);
            improvedInitiative.rank = 2;
            character.advantages = [improvedInitiative, makeAdvByID(4014)];
            // Intimidação 4, Percepção 4
            increaseSkill('inti', 4, character);
            increaseSkill('perc', 4, character);
            // Poderes
            character.powers = lycanthropePowers();
            // Complicações
            character.complications = lycanthropeComplications();
        break;
        // 16 Múmia
        case 16:
            // For +2, Vig +2, Agi -2, Des -2
            increaseAbility('for', 2, character);
            increaseAbility('vig', 2, character);
            increaseAbility('agi', -2, character);
            increaseAbility('des', -2, character);
            // Duro de Matar
            character.advantages = [makeAdvByID(4046)];
            // Intimidação 4
            increaseSkill('inti', 4, character);
            // Poderes
            character.powers = mummyPowers();
            // Complicações
            character.complications = mummyComplications();
        break;
        // 17 Possessor
        case 17:
            // Vig -, Int +2
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            increaseAbility('int', 2, character);
            // Poderes
            character.powers = possessorPowers();
            // Complicações
            character.complications = possessorComplications();
        break;
        // 18 Robô
        case 18:
            // For +1, Vig -, Des +1, Int +1
            increaseAbility('for', 1, character);
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            increaseAbility('des', 1, character);
            increaseAbility('int', 1, character);
            // Memória Eidética
            character.advantages = [makeAdvByID(4069)];
            // Tecnologia +6
            increaseSkill('tecn', 6, character);
            // Poderes
            character.powers = robotPowers();
            // Complicações
            character.complications = robotComplications();
        break;
        // 19 Vampiro Clássico
        case 19:
            // For +2, Vig -, Agi +1, Des +1, Pre +2
            increaseAbility('for', 2, character);
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            increaseAbility('agi', 1, character);
            increaseAbility('des', 1, character);
            increaseAbility('pre', 2, character);
            // Destemido, Empatia com Animais, Fascinar (Intimidação)
            let classicVFascinate: Advantage = makeAdvByID(4055);
            classicVFascinate.traitText = "Intimidação";
            character.advantages = [makeAdvByID(4045), makeAdvByID(4047), classicVFascinate];
            // Intuição +6
            increaseSkill('inti', 6, character);
            // Poderes
            character.powers = classicVampirePowers();
            // Complicações
            character.complications = classicVampireComplications();
        break;
        // 20 Vampiro Metrosexual
        case 20:
            // For +1, Vig -, Agi +2, Des +2, Pre +2
            increaseAbility('for', 1, character);
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            increaseAbility('agi', 2, character);
            increaseAbility('des', 2, character);
            increaseAbility('pre', 2, character);
            // Atraente, Destemido, Fascinar (Persuasão)
            let metroVFascinate: Advantage = makeAdvByID(4055);
            metroVFascinate.traitText = "Persuasão";
            character.advantages = [makeAdvByID(4024), makeAdvByID(4045), metroVFascinate];
            // Persuasão +6
            increaseSkill('pers', 6, character);
            // Poderes
            character.powers = metroVampirePowers();
            // Complicações
            character.complications = metroVampireComplications();
        break;
        // 21 Zumbi
        case 21:
            // Vig -, Pre -1
            setAbility('vig', -5, character);
            setNull('vig', true, character);
            increaseAbility('pre', -1, character);
            // Assustar
            character.advantages = [makeAdvByID(4010)];
            // Intimidação 4
            increaseSkill('inti', 4, character);
            // Poderes
            character.powers = zombiePowers();
            // Complicações
            character.complications = zombieComplications();
        break;
        // 22 Familiar
        case 22:
            // For +2, Des +1
            increaseAbility('for', 2, character);
            increaseAbility('des', +1, character);

            // Artífice, Idiomas (Magia) Não adicionar, Zombar
            character.advantages = [makeAdvByID(4008), makeAdvByID(4097)];

            // Enganação +4, Especialidade: Magia +8
            increaseSkill("enga", 4, character);
            let expertiseMagic: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            expertiseMagic.trait = 'Magia';
            expertiseMagic.rank = 8;
            character.extraSkills.push(expertiseMagic);

            // Poderes
            character.powers = familiarPowers();

            // Complicações
            character.complications = familiarComplications();
        break;
        // 23 Zumbi Desmiolado
        case 23:
            // Vig -, Int -, Pre -
            setAbility('vig', -5, character);
            setAbility('int', -5, character);
            setAbility('pre', -5, character);
            setNull('vig', true, character);
            setNull('int', true, character);
            setNull('pre', true, character);
            // Poderes
            character.powers = brainlessZombiePowers();
            // Complicações
            character.complications = brainlessZombieComplications();
        break;
    }
}

/**
 * Define o valor de uma Habilidade pelo seu nome.
 * Cansei de ficar decorando qual é a Habilidade de cada coisa, então 
 * criei uma função.
 * Lembrete: Usar abreviação (Ex: For, Vig, Agi...)
 * @param {string} abiName Nome da Habilidade.
 * @param {Character} character Personagem
**/
export function setAbility(abiName: string, value: number, character: Character) {
    abiName = abiName.toUpperCase();
    switch(abiName) {
        default: return;
        // 0 - Força
        case 'FOR': character.abilities[0].rank = value; break;
        // 1 - Vigor
        case 'VIG': character.abilities[1].rank = value; break;
        // 2 - Agilidade
        case 'AGI': character.abilities[2].rank = value; break;
        // 3 - Destreza
        case 'DES': character.abilities[3].rank = value; break;
        // 4 - Luta
        case 'LUT': character.abilities[4].rank = value; break;
        // 5 - Intelecto
        case 'INT': character.abilities[5].rank = value; break;
        // 6 - Prontidão
        case 'PRO': character.abilities[6].rank = value; break;
        // 7 - Presença
        case 'PRE': character.abilities[7].rank = value; break;
    }
}

/**
 * Define uma Habilidade ausente pelo seu nome.
 * Cansei de ficar decorando qual é a Habilidade de cada coisa, então 
 * criei uma função.
 * Lembrete: Usar abreviação (Ex: For, Vig, Agi...)
 * @param {string} abiName Nome da Habilidade.
 * @param {Character} character Personagem
**/
export function setNull(abiName: string, value: boolean, character: Character) {
    abiName = abiName.toUpperCase();
    switch(abiName) {
        default: return;
        // 0 - Força
        case 'FOR': character.abilities[0].isNull = value; break;
        // 1 - Vigor
        case 'VIG': character.abilities[1].isNull = value; break;
        // 2 - Agilidade
        case 'AGI': character.abilities[2].isNull = value; break;
        // 3 - Destreza
        case 'DES': character.abilities[3].isNull = value; break;
        // 4 - Luta
        case 'LUT': character.abilities[4].isNull = value; break;
        // 5 - Intelecto
        case 'INT': character.abilities[5].isNull = value; break;
        // 6 - Prontidão
        case 'PRO': character.abilities[6].isNull = value; break;
        // 7 - Presença
        case 'PRE': character.abilities[7].isNull = value; break;
    }
}

/**
 * Aumenta uma Habilidade pelo seu nome.
 * @param {string} abiName Nome ou abreviação da Habilidade (Ex: For, Int, etc.).
 * @param {Character} character Personagem
**/
export function increaseAbility(abiName: string, amount: number, character: Character) {
    abiName = abiName.toUpperCase();
    switch(abiName) {
        default: return;
        // 0 - Força
        case ('FOR' || 'FORÇA'):     character.abilities[0].rank += amount; break;
        // 1 - Vigor
        case ('VIG' || 'VIGOR'):     character.abilities[1].rank += amount; break;
        // 2 - Agilidade
        case ('AGI' || 'AGILIDADE'): character.abilities[2].rank += amount; break;
        // 3 - Destreza
        case ('DES' || 'DESTREZA'):  character.abilities[3].rank += amount; break;
        // 4 - Luta
        case ('LUT' || 'LUTA'):      character.abilities[4].rank += amount; break;
        // 5 - Intelecto
        case ('INT' || 'INTELECTO'): character.abilities[5].rank += amount; break;
        // 6 - Prontidão
        case ('PRO' || 'PRONTIDÃO'): character.abilities[6].rank += amount; break;
        // 7 - Presença
        case ('PRE' || 'PRESENÇA'):  character.abilities[7].rank += amount; break;
    }
}

/**
 * Aumenta uma perícia por seu nome.
 * @param {string} skillName Nome abreviado da Perícia, sem acento (Ex: Acro, Veic, etc.)
 * @param {number} value Valor novo para Perícia.
 * @param {Character} character Personagem a ser editado a perícia
**/
export function increaseSkill(skillName: string, ammount: number, character: Character): void {
    skillName = skillName.toUpperCase();
    switch(skillName) {
        default: return;
        case ('ACRO' || 'ACROBACIAS'): 		character.skills[0].rank = ammount; break;
        case ('ATLE' || 'ATLETISMO'): 		character.skills[1].rank = ammount; break;
        case ('ENGA' || 'ENGANAÇÃO'): 		character.skills[2].rank = ammount; break;
        case ('FURT' || 'FURTIVIDADE'): 	character.skills[3].rank = ammount; break;
        case ('INTI' || 'INTIMIDAÇÃO'): 	character.skills[4].rank = ammount; break;
        case ('INTU' || 'INTUIÇÃO'): 		character.skills[5].rank = ammount; break;
        case ('INVE' || 'INVESTIGAÇÃO'): 	character.skills[6].rank = ammount; break;
        case ('PERC' || 'PERCEPÇÃO'): 		character.skills[7].rank = ammount; break;
        case ('PERS' || 'PERSUASÃO'): 		character.skills[8].rank = ammount; break;
        case ('PRES' || 'PRESTIDIGITAÇÃO'): character.skills[9].rank = ammount; break;
        case ('TECN' || 'TECNOLOGIA'): 		character.skills[10].rank = ammount; break;
        case ('TRAT' || 'TRATAMENTO'): 		character.skills[11].rank = ammount; break;
        case ('VEIC' || 'VEÍCULOS'): 		character.skills[12].rank = ammount; break;
    }
}

/**
 * Define valor de uma perícia por seu nome.
 * @param {string} skillName Nome abreviado da Perícia, sem acento (Ex: Acro, Veic, etc.)
 * @param {number} value Valor novo para Perícia.
 * @param {Character} character Personagem a ser editado a perícia
**/
export function setSkill(skillName: string, value: number, character: Character): void {
    skillName = skillName.toUpperCase();
    switch(skillName) {
        default: return;
        case ('ACRO' || 'ACROBACIAS'): 		character.skills[0].rank = value; break;
        case ('ATLE' || 'ATLETISMO'): 		character.skills[1].rank = value; break;
        case ('ENGA' || 'ENGANAÇÃO'): 		character.skills[2].rank = value; break;
        case ('FURT' || 'FURTIVIDADE'): 	character.skills[3].rank = value; break;
        case ('INTI' || 'INTIMIDAÇÃO'): 	character.skills[4].rank = value; break;
        case ('INTU' || 'INTUIÇÃO'): 		character.skills[5].rank = value; break;
        case ('INVE' || 'INVESTIGAÇÃO'): 	character.skills[6].rank = value; break;
        case ('PERC' || 'PERCEPÇÃO'): 		character.skills[7].rank = value; break;
        case ('PERS' || 'PERSUASÃO'): 		character.skills[8].rank = value; break;
        case ('PRES' || 'PRESTIDIGITAÇÃO'): character.skills[9].rank = value; break;
        case ('TECN' || 'TECNOLOGIA'): 		character.skills[10].rank = value; break;
        case ('TRAT' || 'TRATAMENTO'): 		character.skills[11].rank = value; break;
        case ('VEIC' || 'VEÍCULOS'): 		character.skills[12].rank = value; break;
    }
}