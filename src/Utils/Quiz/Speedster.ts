import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { QuizChoices } from "../../Types/QuizChoices";
import { makeAdvByID, makeEffectOption, makeModByID, makePowerByID, makeSkill } from "../CreationFactory";

export function makeSpeedster(choices: QuizChoices, character: Character){
    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;

    // Base: For 1, Vig 2, Agi 4, Des 3, Lut 4, Int 1, Pro 2, Pre 2.
    // Força
    character.abilities[0].rank = 1;
    // Vigor
    character.abilities[1].rank = 2;
    // Agilidade
    character.abilities[2].rank = 4;
    // Destreza
    character.abilities[3].rank = 3;
    // Luta
    character.abilities[4].rank = 4;
    // Intelecto
    character.abilities[5].rank = 1;
    // Prontidão
    character.abilities[6].rank = 2;
    // Presença
    character.abilities[7].rank = 2;

    // Base: Esq 11, Apa 10, Fort 7, Von 6.
    // Esquiva
    character.defenses[0].rank = 11;
    // Aparar
    character.defenses[1].rank = 10;
    // Fortitude
    character.defenses[3].rank = 7;
    // Vontade
    character.defenses[4].rank = 6;

    // 0- Acrobacias
    // 1- Atletismo
    // 2- Enganação
    // 3- Furtividade
    // 4- Intimidação
    // 5- Intuição
    // 6- Investigação
    // 7- Percepção
    // 8- Persuasão
    // 9- Prestidigitação
    // 10- Tecnologia
    // 11- Tratamento
    // 12- Veículos

    switch(ability) {
        default: break;
        // Entusiasmado
        case 0: 
            // Tirei Força +1 por +1 em Pre
            // Pro +1
            character.abilities[6].rank += 1;
            // Pre +2
            character.abilities[7].rank += 2;
        break;
        // Experiente
        case 1: 
            // Luta +1
            character.abilities[4].rank += 1;
            // Int +1
            character.abilities[5].rank += 1;
            // Pro +1
            character.abilities[6].rank += 1;
        break;
        // Intelectual
        case 2: 
            // Luta +1
            character.abilities[4].rank += 1;
            // Int +2
            character.abilities[5].rank += 2;
        break;
    }

    /**
     * Combate Corpo-a-corpo 4 (Desarmado ou Arma)
     * Deixando só arma
     */

    let unarmedAttack: CombatSkill = makeSkill(3) as CombatSkill;
    unarmedAttack.name += ": Desarmado";
    unarmedAttack.chosenAttacks.list = [0];
    unarmedAttack.rank = 2;
    character.extraSkills.push(unarmedAttack);

    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Cientista
            case 0: 
                // Especialidade Ciência 8
                let expSkillScience: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expSkillScience.name += ': Ciência';
                expSkillScience.trait = "Ciência";
                expSkillScience.rank = 8;
                character.extraSkills.push(expSkillScience);
                // 10- Tecnologia 6
                character.skills[10].rank += 6;
            break;
            // Charmoso
            case 1: 
                // 5- Intuição 6
                character.skills[5].rank += 6;
                // 8- Persuasão 8
                character.skills[8].rank += 8;
            break;
            // Esportista
            case 2: 
                // 0- Acrobacias 4
                character.skills[0].rank += 4;
                // 1- Atletismo 6
                character.skills[1].rank += 6;
                // 7- Percepção 4
                character.skills[7].rank += 4;
            break;
            // Gracioso → Troquei Combate com Espada por Enganação e Persuasão
            case 3: 
                // 0- Acrobacias 6
                character.skills[0].rank += 6;
                // 3- Enganação 4
                character.skills[3].rank += 4;
                // 8- Persuasão 4
                character.skills[8].rank += 4;
            break;
            // Instigador
            case 4: 
                // 2- Enganação 8
                character.skills[2].rank += 8;
                // 7- Percepção 6
                character.skills[7].rank += 6;
            break;
            // Músico
            case 5: 
                // 2- Enganação 4
                character.skills[2].rank += 4;
                // Especialidade Música 6
                let expSkillMusic: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expSkillMusic.name += ': Música';
                expSkillMusic.trait = "Música";
                expSkillMusic.rank = 6;
                character.extraSkills.push(expSkillMusic);
                // 8- Persuasão 4
                character.skills[8].rank += 4;
            break;
        }
    }

    // BASE: Evasão, Iniciativa Aprimorada 2, Rolamento Defensivo 3.
    let improvedIniciative: Advantage = makeAdvByID(4061);
    improvedIniciative.rank = 2;
    let defensiveRoll: Advantage = makeAdvByID(4083);
    defensiveRoll.rank = 3;
    //                              Evasão
    character.advantages.push(makeAdvByID(4054), improvedIniciative, defensiveRoll);

    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Cauteloso
            case 0: 
                // Ataque Defensivo 4016
                character.advantages.push(makeAdvByID(4016));
                // Esquiva Fabulosa 4052
                character.advantages.push(makeAdvByID(4052));
            break;
            // Combatente
            case 1: 
                // Ataque Corpo-a-corpo 2 4013
                let closeCombatAdv: Advantage = makeAdvByID(4013) as Advantage;
                closeCombatAdv.rank = 2;
                character.advantages.push(closeCombatAdv);
                
            break;
            // Incansável
            case 2: 
                // Ataque Dominó 4017
                character.advantages.push(makeAdvByID(4017));
                // Oponente Favoritos (Capangas Humanos) 4072
                let favoredOponents: Advantage = makeAdvByID(4072);
                favoredOponents.name = "Capangas Humanos";
                character.advantages.push(favoredOponents);
            break;
            // Jovial
            case 3: 
                // Ação em Movimento 4001
                character.advantages.push(makeAdvByID(4001));
                // De Pé 4040
                character.advantages.push(makeAdvByID(4040));
            break;
            // Pacifista
            case 4: 
                // Desarme Aprimorado 4044
                character.advantages.push(makeAdvByID(4044));
                // Fascinar 4055
                character.advantages.push(makeAdvByID(4055));
            break;
            // Parceiro
            case 5: 
                // Armação 4006
                character.advantages.push(makeAdvByID(4006));
                // Trabalho em Equipe 4092
                character.advantages.push(makeAdvByID(4092));
            break;
            // Sortudo
            case 6: 
                // Sorte 4086
                character.advantages.push(makeAdvByID(4086));
                // Sorte de Principiante 4087
                character.advantages.push(makeAdvByID(4087));
            break;
            // Traiçoeiro
            case 7: 
                // Redirecionar 4080
                character.advantages.push(makeAdvByID(4080));
                // Zombar 4097
                character.advantages.push(makeAdvByID(4097));
            break;
        }
    }

    return speedsterFix(character, powerKit);
}

export function speedsterFix(character: Character, powerKit: number): Character {
    switch(powerKit) {
        default: break;
        case 0: 
            if(character.name === 'Personagem nº 1') {
                character.name = character.personalInfo.heroicName = "Velocistas Corsel";
            } 
        break;
        case 1: 
            if(character.name === 'Personagem nº 1') {
                character.name = character.personalInfo.heroicName = "Velocistas Cronomancer";
            } 
        break;
        case 2: 
            if(character.name === 'Personagem nº 1') {
                character.name = character.personalInfo.heroicName = "Velocistas Teleportador";
            } 
        break;
    }
    character.powers = speedsterPowers(powerKit); 
    return character
}

function speedsterPowers(powerKit: number): Power[] {
    let quickness: Power = makePowerByID(5031);
    let speed: Power = makePowerByID(5039);
    let areaModifier: Modifier = makeModByID(10010);
    let selective: Modifier = makeModByID(10033);

    switch(powerKit) {
        default: return [];
        /**
         * CORSEL
         * 
         * • Super-velocidade: 
         *  → Imunidade 2 (Fricção)
         *  → Movimento 3 (Andar nas paredes 2, andar na água), limitado quando correndo
         *  → Rapidez 10
         *  → Velocidade 15
         * • Arranjo de Poderes
         *  → Soco de Super-Velocidade: Dano baseado em Força 4, Penetrante 6
         *  → Socar Todo Mundo: Dano 4, Baseado em Força, Área Explosão, Seletivo
         *  → Tornado: Mover Objetos 7 (Perto, Área Cone).
         */
        case 0: 
            // SuperVelocidade
            let superSpeed: MultiplePowers = makePowerByID(5046) as MultiplePowers;
            superSpeed.name = "Super-Velocidade";
            //      Imunidade a Fricção             Descritor Incomum
            let frictionImmunity: PowerOptions = makePowerByID(5020) as PowerOptions;
            frictionImmunity.name = "Imunidade a Fricção";
            let frictionOption: EffectOption = makeEffectOption(502006);
            frictionOption.traitText = "Fricção";
            frictionImmunity.powerOptions = [frictionOption];
            //     Correr na Água e Correr nas Paredes
            let runningMovement: PowerOptions = makePowerByID(5027) as PowerOptions;
            runningMovement.name = "Super-Movimento";
            //          Correr nas Paredes 502705
            let wallCrawling: EffectOption = makeEffectOption(502705);
            wallCrawling.rank = 2;
            //              Limitado a Correr.
            let limitedRunning: Modifier = makeModByID(11014);
            limitedRunning.traitText = "Apenas Correndo";
            //                                          Correr na Água 502702
            runningMovement.powerOptions = [wallCrawling, makeEffectOption(502702)];
            runningMovement.flaws = [limitedRunning];
            //      Rapidez
            quickness.rank = 10;
            //      Velocidade
            speed.rank = 14;
            // Juntando
            superSpeed.powers.push(frictionImmunity, runningMovement, quickness, speed);

            //  Arranjo de Super-Velocidade
            let superSpeedAttacks: PowerArray = makePowerByID(5042) as PowerArray;
            superSpeedAttacks.name = "Ataques de Super-Velocidade";
            //      Soco em Velocidade Total
            let fullSpeedPunch: Damage = makePowerByID(5013) as Damage;
            fullSpeedPunch.name = "Soco em Velocidade Total";
            fullSpeedPunch.strengthBased = true;
            fullSpeedPunch.rank = 4;
            fullSpeedPunch.isAlternateEffect = true;
            fullSpeedPunch.isActive = false;
            //          Penetrante
            let penetrating: Modifier = makeModByID(10027);
            penetrating.rank = 5;
            fullSpeedPunch.flats = [penetrating];
            //      Socar Todo Mundo +1 em Força
            let punchEveryone: Damage = makePowerByID(5013) as Damage;
            punchEveryone.name = "Socar Todo Mundo";
            punchEveryone.rank = 4;
            punchEveryone.isAlternateEffect = true;
            //          Área Explosão (+1 de Força)            
            areaModifier.parcial += 1;
            //          Seletivo (+1 de Força)
            selective.parcial += 1;
            punchEveryone.extras = [{...areaModifier, traitText: "Explosão"}, selective];
            //      Tornado
            let tornado: Power = makePowerByID(5026);
            tornado.name = "Tornado";
            tornado.rank = 8;
            tornado.extras = [{...areaModifier, traitText: "Cone", parcial: 0}];
            tornado.isAlternateEffect = true;
            tornado.isActive = false;
            //                  Distância Reduzida
            tornado.flaws = [makeModByID(11007)];

            superSpeedAttacks.alternateEffects.push(fullSpeedPunch, punchEveryone, tornado);        
        return [superSpeed, superSpeedAttacks];
        /**
         * CRONOMANCER
         * 
         * • Parar o Tempo: Camuflagem 2 (Visual), Rapidez 12, Velocidade 6.
         * • Armadilhas Temporais: Dano 8 (Área Explosão, Seletivo).
         */
        case 1: 
            // Parar o Tempo
            let stopTime: MultiplePowers = makePowerByID(5046) as MultiplePowers;
            stopTime.name = "Parar o Tempo";
            //      Invisibilidade
            let concealment: PowerOptions = makePowerByID(5004) as PowerOptions;
            concealment.name = "Invisibilidade";
            //                          Visual (Um Sentido)
            let visualEffectOption: EffectOption = makeEffectOption(500407)
            visualEffectOption.traitText = "Visão Normal";
            concealment.powerOptions = [visualEffectOption];
            //      Rapidez
            quickness.rank =12;
            //      Velocidade
            speed.rank = 6;
            
            stopTime.powers.push(concealment, quickness, speed);
            //  Ataques Temporais
            let timeAttacks: PowerArray = makePowerByID(5042) as PowerArray;
            timeAttacks.name = "Ataques Temporais";
            //      Armadilhas Temporais
            let timeTrap: Damage = makePowerByID(5013) as Damage;
            timeTrap.name = "Armadilhas Temporais";
            timeTrap.rank = 8;
            timeTrap.extras = [{...areaModifier, traitText: "Explosão", parcial: 0},
            {...selective, parcial: 0}];
            timeTrap.isAlternateEffect = true;

            //      Congolear Alvo
            let timeSnare: Affliction = makePowerByID(5001) as Affliction;
            timeSnare.name = 'Congelar no Tempo';
            timeSnare.resistedBy = timeSnare.overcomedBy = 'Vontade';
            timeSnare.isAlternateEffect = true;
            timeSnare.conditions = { 
                firstDegree: "Tonto", secondDegree: "Atordoado", thirdDegree: "Paralisado"
            };

            timeAttacks.alternateEffects.push(timeTrap, timeSnare);
        return [stopTime, timeAttacks];
        /**
         * TELEPORTADOR
         * 
         * • Sentido Teleguiado: Sentidos 2  (Sentido de Direção, Sentido de Distância).
         * • Teleportador de Arranjo
         *  → Teleporte Pessoal: Teleporte 10 (Estendido, Fácil, Giro, Mudar Velocidade)
         *  → Enjoo de Teleporte: Aflição 10 (Tonto e Fadigado, Atordaodo e Exausto,
         *  Incapacitado e Paralizado; Resistido por Fortitude, Condição Extra)
         *  → Teleporte em Grupo: Teleporte 10 (Estendido, Massa Aumente 6)
         */
        case 2: 
            //  Sentido Teleguiado
            let superSense: PowerOptions = makePowerByID(5035) as PowerOptions;
            superSense.name = "Sentido Guiado";
            //          Sentido de Direção
            //      07/04: Adicionei Sentido de Distãncia para fechar a conta.
            superSense.powerOptions = [makeEffectOption(503523), makeEffectOption(503524)];
            //  Teleportação
            let teleporting: PowerArray = makePowerByID(5042) as PowerArray;
            teleporting.name = "Teleportação";
            //      Teleporte Pessoal
            let personalTeleport: Power = makePowerByID(5036);
            personalTeleport.name = "Teleporte Pessoal";
            personalTeleport.rank = 10;
            //  Estendido 503602, Fácil 503603
            personalTeleport.extras = [makeModByID(503602), makeModByID(503603)];
            //  Giro 503604, Mudar Velocidade 503606
            personalTeleport.flats = [makeModByID(503604), makeModByID(503606)];
            personalTeleport.isAlternateEffect = true;
            
            //      Enjoo de Teleporte
            let teleportSickness: Affliction = makePowerByID(5001) as Affliction;
            teleportSickness.name = "Enjoo de Teleporte";
            teleportSickness.isAlternateEffect = true;
            teleportSickness.rank = 10;
            teleportSickness.resistedBy = "Fortitude";
            teleportSickness.overcomedBy = "Fortitude";
            teleportSickness.conditions.firstDegree     = "Tonto e Fadigado";
            teleportSickness.conditions.secondDegree    = "Atordoado e Exausto";
            teleportSickness.conditions.thirdDegree     = "Incapacitado e Paralizado";
            teleportSickness.extras = [makeModByID(500101)];
            teleportSickness.isActive = false;
            teleportSickness.isAlternateEffect = true;
            //      Teleporte em Equipe
            let teamTeleport: Power = makePowerByID(5036);
            teamTeleport.name = "Teleporte em Equipe";
            teamTeleport.rank = 10;
            //  Estendido 503602
            teamTeleport.extras = [makeModByID(503602)];
            //  Aumentar Massa 10012
            let increasedMass: Modifier = makeModByID(10012);
            increasedMass.rank = 6;
            teamTeleport.flats = [increasedMass];
            teamTeleport.isActive = false;
            teamTeleport.isAlternateEffect = true;

            teleporting.alternateEffects.push(personalTeleport, teleportSickness, teamTeleport);
        return [superSense, teleporting];
    }
}