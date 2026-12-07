import * as CharBuilder from "../Builders-Factories/CharacterBuilder";
import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as AdvFactory from '../Builders-Factories/AdvantageFactory';
import * as OptionFactory from '../Builders-Factories/EffectOptionsFactory';
import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions, TraitEnhancement } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { QuizChoices } from "../../Types/QuizChoices";
import { CharacterManager } from "../Builders-Factories/CharacterManager";
import { makeAdvByID, makeEffectOption, makeModByID, makePowerByID, makeSkill } from "../CreationFactory";
import { typeOfPower } from "../TraitRendering/PowerRendering";

const charManager = new CharacterManager();

export function makePowerhouse(choices: QuizChoices, character: Character): Character {
    charManager.setCharacter(character);

    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;

    // Base: For 4, Vig 4, Agi 0, Des 1, Lut 6, Int -1, Pro 1, Pre 1.
    charManager.setAbilities([4, 4, 0, 1, 6, -1, 1, 1]);
    
    // Vigor
    // Se for Constructo.
    if(powerKit === 1) {
        // Vigor Nulo
        charManager.setVigor(-5);
        charManager.setNullVigor(true);
    }

    // Intelecto
    if(powerKit === 2) charManager.setIntellect(1);
    // Prontidão
    if(powerKit === 2) charManager.setAwareness(3);
    // Presença
    if(powerKit === 2) charManager.setPresense(3);

    // Base: Esq 8, Apa 2, Fort 0, Von 5.
    charManager.setDefenses([8, 2, 0, 5]);

    switch(ability) {
        default: break;
        // Cuidadoso
        case 0: 
            // Intelecto
            charManager.addIntellect(1);
            // Mudei de Luta para Prontidão
            // Prontidão
            charManager.addAwareness(2);
        break;
        // Gentil
        case 1: 
            // Prontidão
            charManager.addAwareness(1);
            // Presença
            charManager.addPresense(2);
        break;
        // Grande
        case 2: 
            // Força
            charManager.addStrength(1);
            // Intelecto
            charManager.addIntellect(1);
            // Presença
            charManager.addPresense(1);
        break;
    }

    // Base: Combate Corpo-a-corpo Desarmado 2
    let unarmedSkill: CombatSkill = CharBuilder.createCloseCombat(2, [0], 'Desarmado');
    character.extraSkills.push(unarmedSkill);
    
    appendSkills(skills, character);
    
    // Base: Ataque Poderoso 4019
    charManager.addAdvantage(AdvFactory.createPowerAttack())

    appendAdvantages(advantages, character);

    // Se Constructo, se sou golem, seria especialidade em Magia 5, Se for Robo, Tecnologia 5
    if(powerKit === 1) {
        // Aleatório
        if(Math.round(Math.random()) === 1) {
            let expSkillMagic: ExpertiseSkill = CharBuilder.createExpertiseSkill(5, 'Magia');
            character.extraSkills.push(expSkillMagic);
        }
        // 10- Tecnologia +5
        else charManager.addToSkill('TECN', 5);
    }
    // Se metamorfo, se adiciona mais uma Skill e mais uma Vantagem
    else if(powerKit === 2) {
        let extraSkill: number;
        // Adiciona um campo de perícia aleatório
        do { extraSkill = Math.floor(Math.random() * 5); } while(skills.includes(extraSkill));
        appendSkills([extraSkill], character);

        let extraAdv: number
        // Adiciona um campo de perícia aleatório
        do { extraAdv = Math.floor(Math.random() * 5); } while(advantages.includes(extraAdv));
        appendAdvantages([extraAdv], character);
    }

    return powerhouseFix(character, powerKit);
}

export function powerhouseFix(character: Character, powerKit: number): Character {
    switch(powerKit) {
        default: return character;
        /**
         * TIJOLÃO
        */
        case 0: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Titânico Tijolão";
            }
            character.powers = powerhousePowers(powerKit); 
        return character;
        /**
         * Constructo
         * 
         * Sem Vigor. Combate A Distância de Sistema de Armas 9
         * Um entre Especialidade em Magia ou Tecnologia 5.
        */
        case 1:
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Titânico Constructo";
            }
            character.powers = powerhousePowers(powerKit);
            let rangedCombat: CombatSkill = makeSkill(2) as CombatSkill;
            let weaponSystem: PowerArray = character.powers.find(elem => 
                typeOfPower(elem.effectID) === PowerArray) as PowerArray;
            if(weaponSystem === undefined) return character;
            rangedCombat.rank = 9;
            rangedCombat.name += `: ${weaponSystem.name}`;
            rangedCombat.chosenAttacks.list = [weaponSystem.id];
            character.extraSkills.push(rangedCombat);
        return character;
        /**
         * Metamorfo
         * 
         * +2 em Int, +2 em Pro, +2 em Pre, já feitos.
         * +1 Skill Area, já feito.
         * +1 Advantage Area, já feito.
         */
        case 2: 
                if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Titânico Metamorfo";
                }
            character.powers = powerhousePowers(powerKit); 
            // 06/04: Botando Ataque Imprudente para fechar a conta.
            charManager.addAdvantage(AdvFactory.createAllOutAttack());
        return character;
    }
}

function powerhousePowers(powerKit: number): Power[] {
    // Habilidades Aumentadas
    let enhancedAbilities: EnhancedTrait = PowerBuilder.createEnhancedTrait('Habilidades Aumentadas');
    
    let enhancedStrength: TraitEnhancement = new TraitEnhancement(1001, 'Força');
    let enhancedVigor: TraitEnhancement = new TraitEnhancement(1002, 'Vigor');
    // Salto
    let leaping: Power = PowerBuilder.createLeaping();
    // Resistência Impenetrável
    let imperviousToughness: Power = PowerBuilder.createImperviousDefense('Resistência Impenetráve', 12, 'Resistência');
    // Proteção
    let protection: Power = PowerBuilder.createProtection();
    // Impenetrável
    let impervious: Modifier = makeModByID(10021);

    switch(powerKit) {
        default: return [];
        /**
         * TIJOLÃO
         * 
         * • Invulnerabilidade: Vigor Aumentado 8, Imunidade 15 (Dano de Fogo, Dano de Frio, Fadiga), Resistência Impenetrável 12, Regeneração 5.
         * • Salto 9
         * • Arranjo de Poderes de Força
         *      • Força Extraordinária: Força Aumentadad 7, Levantamento de Peso 6
         *      • Onda de Choque: Aflição 10 (Vulnerável, Caído. Resistido por Fortitude, Área Explosão, Grau Limitado)
         *      • Plama de Trovão: Dano 10 em Área Cone
        */
       case 0: 
            // Invulnerabilidade
            let invulnerability: MultiplePowers = PowerBuilder.createMultiplePowers('Invulnerabilidade',
                PowerBuilder.createEnhancedTrait('Habilidades Aumentadas', new TraitEnhancement(1002, 'Vigor', 8)),
                PowerBuilder.createImmunity('Imunidade', 
                    OptionFactory.immunityDamageType('Calor'), 
                    OptionFactory.immunityDamageType('Frio'), 
                    OptionFactory.immunityFatigue()
                ), 
                PowerBuilder.createImperviousDefense(
                    'Resistência Impenetráve', 12, 'Resistência'
                ),
                PowerBuilder.createRegeneration('Regeneração', 5)
            );

            // Salto
            leaping.rank = 9;

            // Arranjo
            /* • Arranjo de Poderes de Força
            *      • Força Extraordinária: Força Aumentadad 7, Levantamento de Peso 6
            *      • Onda de Choque: Aflição 10 (Vulnerável, Caído. Resistido por Fortitude, Área Explosão, Grau Limitado)
            *      • Plama de Trovão: Dano 10 em Área Cone
            */
            let strengthPowers: PowerArray = makePowerByID(5042) as PowerArray;
            strengthPowers.name = "Poderes de Força";
            //      Força Extraordinária
            let enhancedStrengthPower: EnhancedTrait = makePowerByID(5006) as EnhancedTrait;
            enhancedStrengthPower.name = "Força Aumentada";
            enhancedStrength.rank = 7;
            enhancedStrengthPower.enhancedTraits = [enhancedStrength];
            let powerLifting: Power = PowerBuilder.createPowerLifting('Levantamento de Carga', 6);

            let extraordinaryStrength: MultiplePowers = makePowerByID(5045) as MultiplePowers;
            extraordinaryStrength.name = "Força Extraordinária";
            extraordinaryStrength.powers.push(enhancedStrengthPower, powerLifting);
            extraordinaryStrength.isAlternateEffect = true;
            extraordinaryStrength.isActive = true;
            //      Onda de Choque
            let sismicWave: Affliction = makePowerByID(5001) as Affliction;
            sismicWave.name = "Onda Sísmica";
            sismicWave.rank = 10;
            sismicWave.resistedBy   = "Esquiva";
            sismicWave.overcomedBy  = "Fortitude";
            sismicWave.conditions.firstDegree = "Vulnerável";
            sismicWave.conditions.secondDegree = "Caído";
            // Área 10010
            let areaMod: Modifier = makeModByID(10010);
            sismicWave.extras = [{...areaMod, traitText: "Explosão"}];
            //          Grau Limitado
            sismicWave.flaws = [makeModByID(500105)];
            sismicWave.isAlternateEffect = true;
            sismicWave.isActive = false;
            //      Palmas de Trovão
            let thunderClap: Damage = makePowerByID(5013) as Damage;
            thunderClap.name = "Palmas de Trovão";
            thunderClap.rank = 10;
            thunderClap.extras = [{...areaMod, traitText: "Cone"}];
            thunderClap.isAlternateEffect = true;
            thunderClap.isActive = false;

            strengthPowers.alternateEffects.push(extraordinaryStrength, sismicWave, thunderClap);
       return [invulnerability, strengthPowers, leaping];
       /**
         * Constructo
         * 
         * Imunidade a Fortitude, Proteção 12 Impenetrável, Força Aumentada 6,
         * Sentidos 4 (Visão na Penumbra, Sentido de Tempo, Rádio e Ultravisão)
         * Arranjo de Armas: Rajada 10.
         * Um entre Especialidade em Magia ou Tecnologia 5.
        */
        case 1: 
            //  Imunidade a Fortitude
            let fortitudeImmunity: PowerOptions = makePowerByID(5020) as PowerOptions;
            fortitudeImmunity.name = "Imunidade a Fortitude";
            fortitudeImmunity.powerOptions = [makeEffectOption(502013)];
            // Proteção Impenetrável
            protection.rank = 12;
            protection.extras = [impervious];
            // Força Aumentada
            enhancedAbilities.enhancedTraits = [{...enhancedStrength, rank: 6}];
            // Super-Sentidos
            let robotSenses: PowerOptions = makePowerByID(5035) as PowerOptions;
            robotSenses.name = "Super-Sentidos";
            // Rádio 503518, Sentido de Tempo 503526, Ultravisão 503528, 
            // Visão na Penumbra 503530
            robotSenses.powerOptions = [makeEffectOption(503518), makeEffectOption(503526),
            makeEffectOption(503528), makeEffectOption(503530)];
            // Arranjo de Armas
            let weaponArray: PowerArray = makePowerByID(5042) as PowerArray;
            weaponArray.name = "Sistema de Armas";
            // Rajada 10
            let blast: Damage = makePowerByID(5013) as Damage;
            blast.name = "Rajada de Energia";
            blast.rank = 10
            blast.rangeID = 2;
            blast.extras = [makeModByID(10017)];
            blast.isAlternateEffect = true;
            weaponArray.alternateEffects.push(blast);
        return [fortitudeImmunity, protection, enhancedAbilities, robotSenses, weaponArray];
        /**
         * Metamorfo
         * 
         * Forma Alternativa: Força Aumentada 8, Vigor Aumentado 7, Imunidade 10 Suporte Vital, Resistência Impenetrável 12, Salto OU Velocidade 4.
        */
        case 2:
            // Forma Alternativa
            let alternateForm: MultiplePowers = makePowerByID(5048) as MultiplePowers;
            alternateForm.name = "Forma Alternativa";
            /**
             * 06/04: Reduzi o Vigor porque sempre batia com a Vontade.
             * Comprei Proteção para cobrir a Resistência.
             */
            //      Proteção 
            protection.rank = 2;
            protection.extras = [];
            //      Habilidades Aumentadas
            enhancedAbilities.enhancedTraits = [{...enhancedVigor, rank: 6}, 
            {...enhancedStrength, rank: 7}];
            //      Imunidade A Suporte Vital
            let lifeSupport: PowerOptions = makePowerByID(5020) as PowerOptions;
            lifeSupport.name = "Suporte Vital";
            lifeSupport.powerOptions = [makeEffectOption(502025)];
            //      Resistência Impenetrável 12 OK
            //      Salto e Velocidade.
            leaping.rank = 4;
            let speed: Power = makePowerByID(5039);
            speed.rank = 4;
            alternateForm.powers.push(enhancedAbilities, imperviousToughness, lifeSupport,
                leaping, speed, protection);
        return [alternateForm];
    }
}

function appendSkills(skills: number[], character: Character) {
    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Acadêmico
            case 0: 
                // Vou por Ciência e História 4
                let expSkillHistory: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expSkillHistory.name += ': Ciência';
                expSkillHistory.trait = "Ciência";
                expSkillHistory.rank = 4;
                let expSkillScience: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expSkillScience.name += ': História';
                expSkillScience.trait = "História";
                expSkillScience.rank = 4;
                character.extraSkills.push(expSkillHistory, expSkillScience);
                // 7- Percepção 4
                character.skills[7].rank += 4;
            break;
            // Esportista
            case 1: 
                // 1- Atletismo 6
                character.skills[1].rank += 6;
                // Combate A Distância (Arremesso) 6
                let throwSkill: CombatSkill = makeSkill(2) as CombatSkill;
                throwSkill.name += ": Arremesso";
                throwSkill.chosenAttacks.list = [2];
                throwSkill.rank = 6;
                character.extraSkills.push(throwSkill);
            break;
            // Interrogador
            case 2:
                // 4- Intimidação 8
                character.skills[4].rank += 8;
                // 5- Intuição 4
                character.skills[5].rank += 4;
            break;
            // Jogador
            case 3: 
                // 7- Percepção 4
                character.skills[7].rank += 4;
                // 10- Tecnologia 4
                character.skills[4].rank += 4;
                // 12- Veículos 4
                character.skills[4].rank += 4;
            break;
            // Piloto
            case 4: 
                // 7- Percepção 4
                character.skills[7].rank += 4;
                // 12- Veículos 8
                character.skills[8].rank += 8;
            break;
            // Observador
            case 5: 
                // 5- Intuição 4
                character.skills[5].rank += 4;
                // 7- Percepção 8
                character.skills[7].rank += 8;
            break;
        }
    }
}

function appendAdvantages(advantages: number[], character: Character) {
    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Arrogante
            case 0: 
                // Assustar
                character.advantages.push(makeAdvByID(4010));
                // Tomar Iniciativa
                character.advantages.push(makeAdvByID(4091));
            break;
            // Imparavel
            case 1:
                //  Ataque Dominó
                character.advantages.push(makeAdvByID(4017));
                // Quebrar Aprimorado
                character.advantages.push(makeAdvByID(4077));
            break;
            // Obstinado
            case 2: 
                // Esforço Supremo (Testes de Resistência)
                let ultimateEffortToughness: Advantage = makeAdvByID(4051);
                ultimateEffortToughness.traitText = "Testes de Resistência";
                character.advantages.push(ultimateEffortToughness);
                // Iniciativa Aprimorada
                character.advantages.push(makeAdvByID(4061));
            break;
            // Preciso
            case 3: 
                // Agarrar Aprimorado
                character.advantages.push(makeAdvByID(4002));
                // Ataque Acurado
                character.advantages.push(makeAdvByID(4012));
            break;
            // Protetor
            case 4: 
                // Interpor-se
                character.advantages.push(makeAdvByID(4063));
                // Trabalho em Equipe
                character.advantages.push(makeAdvByID(4092));
            break;
            // Sortudo
            case 5: 
                // Sorte
                character.advantages.push(makeAdvByID(4086));
                // Sorte de Principiante
                character.advantages.push(makeAdvByID(4087));
            break;
        }
    }
}