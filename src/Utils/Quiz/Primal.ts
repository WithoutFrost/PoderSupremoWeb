import Character from "../../Types/Character";
import { Advantage, ImprovedCritical } from "../../Types/CharactersTraits/Advantage";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedTrait, TraitEnhancement, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { QuizChoices } from "../../Types/QuizChoices";
import { makeAdvByID, makeEffectOption, makeModByID, makePowerByID, makeSkill } from "../CreationFactory";
import { typeOfPower } from "../TraitRendering/PowerRendering";

export function makePrimal(choices: QuizChoices, character: Character){
    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;

    // Base: For 3, Vig 4, Agi 5, Des 5, Lut 6, Int 0, Pro 2, Pre 0.
    // 06/04: Diminuí 1 de Força para fechar na conta com Carnívoro, caso fosse Experimento.
    // Força
    character.abilities[0].rank = 2;
    // Vigor
    character.abilities[1].rank = 4;
    // Agilidade
    character.abilities[2].rank = 5;
    // Destreza
    character.abilities[3].rank = 2;
    // Luta
    character.abilities[4].rank = 6;
    // Intelecto
    character.abilities[5].rank = 0;
    // Prontidão
    character.abilities[6].rank = 2;
    // Presença
    character.abilities[7].rank = 0;

    // Base: Esq 5, Apa 4, Fort 5, Von 5
    // Esquiva
    character.defenses[0].rank = 5;
    // Aparar
    character.defenses[1].rank = 4;
    // Fortitude
    character.defenses[3].rank = 5;
    // Vontade
    character.defenses[4].rank = 5;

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
        // Experimento
        case 0: 
            // Luta 
            character.abilities[4].rank += 1;
            // Prontidão
            character.abilities[6].rank += 2;
        break;
        // Galante
        case 1: 
            // Força
            character.abilities[1].rank += 1;
            // Prontidão
            character.abilities[6].rank += 1;
            // Presença
            character.abilities[7].rank += 1;
        break;
        // Hiper
        case 2: 
            // Agilidade
            character.abilities[2].rank += 1;
            // Intelecto
            character.abilities[5].rank += 1;
            // Presença
            character.abilities[7].rank += 1;
        break;
    }

    /**
     * Base:
     * • Combate Corpo-a-corpo (Desarmado) 6 -> Empurrado para o Fix, Percepção 6.
    */

    // 06/04: Adicionei Atletismo e Diminuí Percepção.
    // 1- Atletismo
    character.skills[1].rank += 4;
    // 7- Percepção
    character.skills[7].rank += 2;

    appendSkills(skills, character);

    // Se for Carnívoro ou Rapino, adiciona mais um campo de Perícia
    if(powerKit > 0) {
        // 4- Intimidação <- Botei para fechar pontos
        character.skills[4].rank += 4;

        let extraSkill: number
        // Adiciona um campo de perícia aleatório
        do { extraSkill = Math.floor(Math.random() * 6); } while(skills.includes(extraSkill));
        appendSkills([extraSkill], character);
    }

    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Alerta
            case 0: 
                // Esquiva Fabulosa
                character.advantages.push(makeAdvByID(4052));
                // Iniciativa Aprimorada 4061
                character.advantages.push(makeAdvByID(4061));
            break;
            // Aterrorizador
            case 1: 
                // Assustar 4010
                character.advantages.push(makeAdvByID(4010));
                // Tontear (Intimidação) 4090
                character.advantages.push(makeAdvByID(4090));
            break;
            // Brutal
            case 2: 
                // Ataque Dominó 4017
                character.advantages.push(makeAdvByID(4017));
                // Ataque Poderoso 4019
                character.advantages.push(makeAdvByID(4019));
            break;
            // Defensivo
            case 3: 
                // Ataque Defensivo 4016
                character.advantages.push(makeAdvByID(4016));
                // De Pé 4040
                character.advantages.push(makeAdvByID(4040));
            break;
            // Evasivo
            case 4: 
                // Ação em Movimento 4001
                character.advantages.push(makeAdvByID(4001));
                // Evasão 4054
                character.advantages.push(makeAdvByID(4054));
            break;
            // Sombra
            case 5: 
                // Esconder-se a Plena Vista 4049
                character.advantages.push(makeAdvByID(4049));
                // Maestria em Perícia (Furtividade) 4068
                let stealthMastery: Advantage = makeAdvByID(4068);
                stealthMastery.traitText = "Furtividade";
                character.advantages.push(stealthMastery);
            break;
            // Traiçoeiro
            case 6: 
                // Redirecionar 4080
                character.advantages.push(makeAdvByID(4080));
                // Zombar 4097
                character.advantages.push(makeAdvByID(4097));
            break;
            // Urbano
            case 7: 
                // Ambiente Favorito (Ruas da Cidade) 4005
                let favoredEnviroment: Advantage = makeAdvByID(4005);
                favoredEnviroment.traitText = "Ruas da Cidade";
                character.advantages.push(favoredEnviroment);
                // Bem-Informado 4027
                character.advantages.push(makeAdvByID(4027));
            break;
        }
    }

    // Se for Rapino, tem mais vantagens:
    if(powerKit === 2) {
        let favoredAirbone: Advantage = makeAdvByID(4005);
        favoredAirbone.traitText = "Aéreo";
        character.advantages.push(favoredAirbone, makeAdvByID(4083));
    }
    
    return primalFix(character, powerKit);
}

export function primalFix(character: Character, powerKit: number): Character {
    
    let closeCombatSk: CombatSkill = makeSkill(3) as CombatSkill;
    closeCombatSk.rank = 6;

    if(powerKit === 0) {
        closeCombatSk.name += ": Desarmado";
        closeCombatSk.chosenAttacks.list = [0];
        character.extraSkills.push(closeCombatSk);
    }

    switch(powerKit) {
        default: return character;
        /**
         * ARACNÍDEO.
         * 
         * Combate a Distância no Arremesso de Teia +8
         */
        case 0: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Feral Aracnídeo";
            }
            character.powers = primalPowers(powerKit);
            let webArray = character.powers.find(elem => 
                typeOfPower(elem.effectID) === PowerArray)!;
            let rangedWeb: CombatSkill = makeSkill(2) as CombatSkill;
            rangedWeb.name += `: ${webArray.name}`;
            rangedWeb.chosenAttacks.list = [webArray.id];
            rangedWeb.rank = 8;
            character.extraSkills.push(rangedWeb);
        return character;
        /**
         * CARNÍVORO
         * 
         * Campo de Perícia Adicional (Já feito no início).
         */
        case 1: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Feral Carnívoro";
            }
            character.powers = primalPowers(powerKit); 
            let clawsWeapon = character.powers.find(elem => typeOfPower(elem.effectID) === Damage)!;
            closeCombatSk.name += `: ${clawsWeapon.name}`;
            closeCombatSk.chosenAttacks.list = [clawsWeapon.id];
            character.extraSkills.push(closeCombatSk);
        return character;
        /**
         * RAPINO
         * 
         * • Campo de Perícias Adicionais (já feito no início)
         * • Mais vantagens, como Crítico Aprimorado
         */
        case 2: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Feral Rapino";
            }

            // 06/04: Aumentando Intelecto para fechar pontuação
            character.abilities[5].rank += 1;

            character.powers = primalPowers(powerKit);
            let improvedTalonCrit: ImprovedCritical = makeAdvByID(4039) as ImprovedCritical;
            let talons = character.powers.find(elem => typeOfPower(elem.effectID) === Damage)!;
            improvedTalonCrit.chosenAttacks.list = [talons.id];
            character.advantages.push(improvedTalonCrit);

            closeCombatSk.name += `: ${talons.name}`;
            closeCombatSk.chosenAttacks.list = [talons.id];
            character.extraSkills.push(closeCombatSk);
        return character;
    }
}

function primalPowers(powerKit: number): Power[] {
    let enhancedAbilities: EnhancedTrait = makePowerByID(5006) as EnhancedTrait;
    enhancedAbilities.name = "Físico Aprimorado";
    let enhancedAgility = new TraitEnhancement(1003, 'Agilidade');
    let enhancedStamina = new TraitEnhancement(1002, 'Vigor');
    let enhancedStrength = new TraitEnhancement(1001, 'Força');
    let leaping: Power = makePowerByID(5033);
    let speed: Power = makePowerByID(5039);
    let claws: Damage = makePowerByID(5013) as Damage;
    claws.name = "Garras";
    claws.strengthBased = true;
    let penetrating: Modifier = makeModByID(10027);

    let acuteScent: EffectOption = makeEffectOption(503504);
    acuteScent.traitText = "Olfato Normal";

    // Para garantir.
    enhancedAbilities.enhancedTraits = [];

    switch(powerKit) {
        default: return [];
        /**
         * Aracnídeo
         * 
         * Combate À Distância: Disparo de Teia 8
         * 
         * Físico de Aranha:
         * • Agulidade Aumentada 2, Vigor Aumentado 2, Força Aumentada 4, 
         * Salto 6, Movimento 1 (Escalar Paredes), Sentido 3 (Sentido de Perigo, 
         * Visão no Escuro)
         * 
         * Arranjo - Teia de Aranha
         * • Disparo de Teia: Armadilha 10 Dividido
         * Balançar de Teia: Movimento 2 (balançar-se, queda suave), Velocidade 6.
        */
        case 0:
            let spiderPhysical: MultiplePowers = makePowerByID(5046) as MultiplePowers;
            spiderPhysical.name = "Físico de Aranha";
            //      Habilidades Aumentadas
            enhancedAgility.rank = 2;
            enhancedStamina.rank = 2;
            enhancedStrength.rank = 4;
            enhancedAbilities.enhancedTraits = [enhancedAgility, enhancedStamina, enhancedStrength];

            //      Salto 6
            leaping.rank = 6;
            //      Movimento 1 (Escalar Paredes)
            let wallCrawling: PowerOptions = makePowerByID(5027) as PowerOptions;
            wallCrawling.name = "Escalar Paredes";
            wallCrawling.powerOptions = [makeEffectOption(502705)];

            //      Sentidos 2 (Sentido de Perigo, Visão no Escuro)
            let spiderSense: PowerOptions = makePowerByID(5027) as PowerOptions;
            spiderSense.powerOptions = [makeEffectOption(503525), makeEffectOption(503531)];

            spiderPhysical.powers.push(enhancedAbilities, leaping, wallCrawling, spiderSense);
            // Arranjo Teia de Aranha
            let webArray: PowerArray = makePowerByID(5042) as PowerArray;
            webArray.name = "Teia de Aranha";
            //      Armadilha
            let webSnare: Affliction = makePowerByID(5001) as Affliction;
            webSnare.name = "Amarras de Teia";
            webSnare.rank = 8;
            webSnare.conditions.firstDegree = "Impedido e Vulnerável";
            webSnare.conditions.secondDegree = "Imobilizado e Indefeso";
            webSnare.resistedBy = "Esquiva";
            webSnare.overcomedBy = "Dano ou Prestidigitação";
            webSnare.extras = [makeModByID(10017), makeModByID(500103)];
            //      Para fechar os pontos, botei Acurado e Dividido.
            webSnare.flats = [makeModByID(10001), makeModByID(10086)];
            webSnare.flaws = [makeModByID(500105)];
            webSnare.rangeID = 2;
            webSnare.isDynamicEffect = true;
            webSnare.isAlternateEffect = true;
            //      Efeitos Ligados
            let linkedWeb: MultiplePowers = makePowerByID(5045) as MultiplePowers;
            linkedWeb.name = "Balançar na Teia";
            //          Movimento Balançar-se
            let webMovement: PowerOptions = makePowerByID(5027) as PowerOptions;
            webMovement.powerOptions = [makeEffectOption(502703)];
            //          Velocidade 6
            speed.rank = 6;
            linkedWeb.isActive = false;
            linkedWeb.isDynamicEffect = true;
            
            linkedWeb.powers.push(webMovement, speed);
            linkedWeb.isAlternateEffect = true;

            webArray.alternateEffects.push(webSnare, linkedWeb);
        return [spiderPhysical, webArray];
        /**
         * CARNÍVORO
         * 
         * • Físico de Carnívoro: Força Aumentada 4, Vigor Aumentado 3, Salto 2
         * Proteção 2, Velocidade 5.
         * • Garras: Dano 1, Penetrante 8, baseado em Força
         * • Fator de Cura: Regeneração 10
         * • Sentidos de Predador: Sentidos 5 (Olfato Aguçado, Exato, Rastrear Olfato, Visão na Penumbra)
         */
        case 1:
            // Físico de Carnívoro
            let carnivorePhysique: MultiplePowers = makePowerByID(5046) as MultiplePowers;
            carnivorePhysique.name =  "Físico de Carnívoro";
            //      Habilidades Aumentadas
            enhancedStamina.rank = 2;
            enhancedStrength.rank = 4;
            enhancedAbilities.enhancedTraits = [enhancedStamina, enhancedStrength];
            //      Salto 2
            leaping.rank = 2;
            //      Proteção 2
            let protection: Power = makePowerByID(5030);
            protection.rank = 2;
            //      Velocidade 5
            speed.rank = 5;

            carnivorePhysique.powers.push(enhancedAbilities, leaping, protection, speed);
            // Garras
            claws.rank = 1;
            // 06/04: Diminuí de 8 graduações para 5.
            penetrating.rank = 5;
            //  Acurado, Crítico, Dividido e Penetrante.
            claws.flats = [makeModByID(501311), makeModByID(10086), penetrating];
            // Fator de Cura
            let healingFactor: Power = makePowerByID(5032);
            healingFactor.name = "Fator de Cura";
            healingFactor.rank = 10;
            // Sentidos de Predador
            let carnivoreSenses: PowerOptions = makePowerByID(5035) as PowerOptions;
            carnivoreSenses.name = "Sentidos Aguçados";
            //      Olfato Aguçado, Exato, Rastrear Olfato, Visão na Penumbra
            let accurateScent: EffectOption = makeEffectOption(503501);
            accurateScent.traitText = "Olfato Normal";
            let trackingScent: EffectOption = makeEffectOption(503522);
            trackingScent.traitText = "Olfato Normal";
            // Botei Estendido
            let extenderScent: EffectOption = makeEffectOption(503512);
            extenderScent.traitText = "Olfato Normal";
            carnivoreSenses.powerOptions = [acuteScent, accurateScent, trackingScent, extenderScent, makeEffectOption(503530)];

        return [carnivorePhysique, claws, healingFactor, carnivoreSenses];
        /**
         * RAPINO
         * 
         * • Físico Aviário: Agilidade Aumentada 2, Prontidão Aumentada 2, 
         * Aparar Aumentado 2, Presença Aumentada 2, Vigor Aumentado 2.
         * • Olhos de Águia: Sentidos 7 (Rastrear, Sentido de Direção, Sentido de Distância, Visão Estendida e Visão no Escuro)
         * • Voo da Rapina: Voo 7 (Asas).
         * • Garras: Dano 4, baseado em Força Penetrante 7;
         */
        case 2:
            // Físico de Rapina
            //      Habilidades Aumentadas
            let enhancedAwareness = new TraitEnhancement(1007, 'Prontidão', 2);
            let enhancedPresence  = new TraitEnhancement(1008, 'Presença', 2);
            let enhancedParry  = new TraitEnhancement(2002, 'Aparar', 2);
            // Força Aumentada
            enhancedStrength.rank = 1;
            // Agilidade Aumentada
            enhancedAgility.rank = 2;
            // Adicionei Vigor Aumentado
            // 06/04: Removi Vigor Aumentado
            enhancedAbilities.enhancedTraits = [enhancedAgility, enhancedAwareness, enhancedPresence, enhancedParry, enhancedStrength];
            //      Olhos de Águia
            let raptorSenses: PowerOptions = makePowerByID(5035) as PowerOptions;
            raptorSenses.name = "Visão Aguçada";
            let extenderVision: EffectOption = makeEffectOption(503512);
            extenderVision.traitText = "Visão Normal";
            let trackingVision: EffectOption = makeEffectOption(503522);
            trackingVision.traitText = "Visão Normal";
            //      Olfato Aguçado, Exato, Rastrear Olfato, Visão na Penumbra
            raptorSenses.powerOptions = [extenderVision, trackingVision, 
                acuteScent, makeEffectOption(503523), makeEffectOption(503524),
                makeEffectOption(503531)];
            // Voo da Rapina
            let flight: Power = makePowerByID(5040);
            flight.name = "Asas";
            flight.rank = 5;
            flight.flaws = [makeModByID(504002)];
            // Garras
            claws.rank = 4;
            penetrating.rank = 6;
            // Crítico, Dividido
            claws.flats = [makeModByID(501311), makeModByID(10086), penetrating];
        return [enhancedAbilities, raptorSenses, flight, claws];
    }
}

function appendSkills(skills: number[], character: Character) {
    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Acadêmico
            case 0: 
                // Especialidade, escolha uma.
                // Vou por 5 em História e 5 em ciência.
                let expertiseHistory: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expertiseHistory.name += ': História';
                expertiseHistory.trait = "História";
                expertiseHistory.rank += 5;
                let expertiseScience: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expertiseScience.name += ': Ciência';
                expertiseScience.trait = "Ciência";
                expertiseScience.rank += 5;
                character.extraSkills.push(expertiseHistory, expertiseScience);
                // 10- Tecnologia +6
                character.skills[10].rank += 6;
            break;
            // Ginasta
            case 1: 
                // 0- Acrobacia +8
                character.skills[0].rank += 8;
                // 1- Atletismo +4
                character.skills[1].rank += 4;
                // 7- Percepção +4
                character.skills[7].rank += 4;
            break;
            // Investigador
            case 2: 
                // 6- Investigação +6
                character.skills[6].rank += 6;
                // 7- Percepção +4
                character.skills[7].rank += 6;
                // 3- Furtividade +6
                character.skills[3].rank += 4;
            break;
            // Manipulador
            case 3: 
                // 2- Enganação +8
                character.skills[2].rank += 8;
                // 8- Persuação +8
                character.skills[8].rank += 8;
            break;
            // Místico
            case 4: 
                // Especialidade Magia +8
                let expertiseMagic: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expertiseMagic.name += ': Magia';
                expertiseMagic.trait = "Magia";
                expertiseMagic.rank += 8;
                character.extraSkills.push(expertiseMagic);
                // 5- Intuição +8
                character.skills[5].rank += 8;
            break;
            // Rastreador
            case 5: 
                // 1- Atletismo +4
                character.skills[1].rank += 4;
                // 3- Furtividade +8
                character.skills[3].rank += 8;
                // 7- Percepção +4
                character.skills[7].rank += 4;
            break;
        }
    }
}