import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { makeAdvByID, makeEffectOption, makeModByID, makePowerByID, makeSkill } from "../CreationFactory";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { QuizChoices } from "../../Types/QuizChoices";


export function makeMystic(choices: QuizChoices, character: Character){
    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;

    // Apenas por garantia.
    character.extraSkills = [];
    // Base: For 0, Vig 3, Agi 2, Des 4, Lut 3, Int 4, Pro 6, Pre 4.
    // 0- Força
    character.abilities[0].rank = 0;
    // 1- Vigor 
    character.abilities[1].rank = 3;
    // 2- Agilidade
    character.abilities[2].rank = 2;
    // 3- Destreza
    character.abilities[3].rank = 4;
    // 4- Luta
    character.abilities[4].rank = 3;
    // 5- Intelecto
    character.abilities[5].rank = 4;
    // 6- Prontidão
    character.abilities[6].rank = 6;
    // 7- Presença
    character.abilities[7].rank = 4;

    // Esquiva
    character.defenses[0].rank = 6;
    // Aparar
    character.defenses[1].rank = 5;
    // Fortitude
    character.defenses[3].rank = 4;
    // Vontade
    character.defenses[4].rank = 6;

    // 0- Acrobacias
    // 1- Atletismo
    // 2- Enganação
    // 3- Furtividade
    // 4- Intimidação
    // 5- Intuição
    character.skills[5].rank = 4;
    // 6- Investigação
    // 7- Percepção
    // 8- Persuasão
    // 9- Prestidigitação
    // 10- Tecnologia
    // 11- Tratamento
    // 12- Veículos

    // Especialidade em Magia
    let expertiseMagic: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
    expertiseMagic.name += ': Magia';
    expertiseMagic.trait = "Magia";
    expertiseMagic.rank = 10;

    character.extraSkills.push(expertiseMagic);

    /**
     * Experiente: Removi Agilidade
     * Florescer Tardio: Removi Agilidade
     * Prodígio: Removi 1 de Intelecto
     */
    switch(ability) {
        default: break;
        // Experiente
        case 0: 
            // 0- Força
            character.abilities[0].rank += 1;
            // 7- Presença
            character.abilities[7].rank += 1;
        break;
        // Florescer Tardio
        case 1: 
            // 6- Prontidão
            character.abilities[6].rank += 1;
            // 7 - Presença
            character.abilities[7].rank += 1;
        break;
        // Prodígio
        case 2: 
            // 5- Intelecto
            character.abilities[5].rank += 1;
            // 6- Prontidão
            character.abilities[6].rank += 1;
        break;
    }

    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Artista - Persuasão 4, Prestidigitação 4
            case 0: 
                // 8- Persuasão
                character.skills[8].rank += 4;
                // 9- Prestidigitação
                character.skills[9].rank += 4;
            break;
            // Briguento - Combate Corpo-a-corpo (Desarmado), Intimidar 2
            case 1: 
                // 4- Intimidação
                character.skills[4].rank += 2;
                // Combate Desarmado
                let closeUnarmed: CombatSkill = makeSkill(3) as CombatSkill;
                closeUnarmed.chosenAttacks.list = [0];
                closeUnarmed.name += ": Desarmado";
                closeUnarmed.rank = 6;
                character.extraSkills.push(closeUnarmed);
            break;
            // Influente - Enganação 4, Persuasão 4.
            case 2: 
                // 2- Enganação
                character.skills[2].rank += 4;
                // 8- Persuasão
                character.skills[8].rank += 4;
            break;
            // Investigador - Investigação 4, Intuição 4
            case 3: 
                // 5- Intuição
                character.skills[5].rank += 4;
                // 6- Investigação
                character.skills[6].rank += 4;
            break;
            // Médico - Especialidade Medicina 4, Tratamento 4
            case 4: 
                // 11- Tratamento
                character.skills[11].rank += 4;
                // Especialidade
                let medicineSkill: ExpertiseSkill = makeSkill(3) as ExpertiseSkill;
                medicineSkill.name += ": Medicina";
                medicineSkill.trait = "Medicina";
                medicineSkill.rank = 4;
                character.extraSkills.push(medicineSkill);
            break;
            // Evasivo - Enganação 2, Furtividade 6
            case 5: 
                // 2- Enganação
                character.skills[2].rank += 2;
                // 3- Furtividade
                character.skills[3].rank += 6;
            break;
        }
    }

    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Acadêmico - Bem-Informado, Memória Eidética
            case 0: 
                character.advantages.push(makeAdvByID(4027))
                character.advantages.push(makeAdvByID(4069))
            break;
            // Charmoso - Bem Relacionado, Fascinar.
            case 1: 
                character.advantages.push(makeAdvByID(4028))
                character.advantages.push(makeAdvByID(4055))
            break;
            // Controlado - Ataque Acurado, Ataque Poderoso
            case 2: 
                character.advantages.push(makeAdvByID(4012))
                character.advantages.push(makeAdvByID(4019))
            break;
            // Corajoso - Destemido, Esforço Supremo (Vontade)
            case 3: 
                character.advantages.push(makeAdvByID(4045))
                let ultimateEffortWill: Advantage = makeAdvByID(4051);
                ultimateEffortWill.traitText = "Vontade";
                character.advantages.push(ultimateEffortWill);
            break;
            // Tático - Inspirar, Liderança
            case 4: 
                character.advantages.push(makeAdvByID(4062))
                character.advantages.push(makeAdvByID(4065))
            break;
        }
    }

    // Se Feiticeiro, mais acerto à distância.
    if(powerKit === 1) {
        let rangedAttack: Advantage = makeAdvByID(4011);
        rangedAttack.rank = 5;    
        character.advantages.push(rangedAttack);
    }

    return mysticFix(character, powerKit);
}

export function mysticFix(character: Character, powerKit: number): Character {
    switch(powerKit) {
        default: return character;
        // Psíquico
        case 0: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Místico Psíquico";
            }
            character.powers = makeMysticPowers(powerKit);
        return character;
        // Feiticeiro
        case 1: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Místico Feiticeiro";
            }
            character.powers = makeMysticPowers(powerKit);
        return character;
        // Hospedeiro
        case 2: 
            if(character.name === 'Personagem nº 1') {
                character.name = 
                character.personalInfo.heroicName 
                = "Místico Hospedeiro";
            }
            character.powers = makeMysticPowers(powerKit);
        return character;
    }
}

function makeMysticPowers(powerKit: number): Power[] {
    let ranged: Modifier = makeModByID(10017);
    let flight: Power = makePowerByID(5040);
    flight.name = "Levitação";
    let visualEffectOption: EffectOption = makeEffectOption(500407)
    visualEffectOption.traitText = "Visão Normal";

    switch(powerKit){
        default: return [];
        /**
         * PSÍQUICO
         * • Levitação : Voo 4
         * • Precognição: Esquiva Aumentada 4, Aparar Aumentado 4, 
         * Rolamento Defensivo Aumentado 5.
         * • Sexto Sentido: Sentidos 2 (Percepção Psíquica, Sentido de Perigo)
         * • Arranjo de Poderes Psíquicos
         * → Limpar Memória: Aflição 10 (Tonto, Atordoado, Mentalmente Transformado).
         * → Rajada Psíquica: Dano Alcance Percepção 8, Salvamento Vontade
         * → Telecinese: Mover Objetos em Percepção 10.
         * → Telepatia: Leitura Mental 10 (Elo Sensorial).
         */
        case 0: 
            // Voo
            flight.rank = 3;
            // Precognição
            let precogDefense: EnhancedTrait = makePowerByID(5006) as EnhancedTrait;
            precogDefense.name = "Precognição";
            //      Esquiva Aumentada
            let enhancedDodge = new TraitEnhancement(2001, 'Esquiva');
            enhancedDodge.rank = 4;
            //      Aparar Aumentado
            let enhancedParry = new TraitEnhancement(2002, 'Aparar');
            enhancedParry.rank = 4;
            //      Rolamento Defensivo Aumentado
            let defRoll: Advantage = makeAdvByID(4083);
            defRoll.rank = 5;

            precogDefense.enhancedTraits = [enhancedDodge, enhancedParry];
            precogDefense.enhancedAdvantages = [defRoll];
            // Sexto Sentido
            let sixthSense: PowerOptions = makePowerByID(5035) as PowerOptions;
            sixthSense.name = "Sexto Sentido";
            let psychAwareness: EffectOption = makeEffectOption(503515);
            psychAwareness.traitText = "Psíquico";
            sixthSense.powerOptions = [makeEffectOption(503525), psychAwareness];
            // Poderes Psíquicos - Arranjo
            let psychArray: PowerArray = makePowerByID(5042) as PowerArray;
            psychArray.name =  "Poderes Psíquicos";
            //      Limpar Memória: Aflição 10 (Tonto, Atordoado, Mentalmente Transformado).
            let mindClean: Affliction = makePowerByID(5001) as Affliction;
            mindClean.name = "Limpar Memória";
            mindClean.rank = 10;
            mindClean.conditions.firstDegree = "Tonto";
            mindClean.conditions.secondDegree = "Atordoado";
            mindClean.conditions.thirdDegree = "Mentalmente Transformado";
            mindClean.resistedBy = "Vontade";
            mindClean.overcomedBy = "Vontade";
            mindClean.rangeID = 3;
            mindClean.extras = [{...ranged, rank: 2}];
            mindClean.isAlternateEffect = true;

            psychArray.alternateEffects.push(mindClean);
            //      Rajada Psíquica: Dano Alcance Percepção 8, Salvamento Vontade
            let mindBlast: Damage = makePowerByID(5013) as Damage;
            mindBlast.name = "Rajada Mental";
            mindBlast.rank = 8;
            mindBlast.rangeID = 3;
            let altSave: Modifier = makeModByID(10030);
            altSave.traitText = "Vontade";
            mindBlast.extras = [{...ranged, rank: 2}, altSave];
            mindBlast.isAlternateEffect = true;
            
            mindBlast.isActive = false;
            psychArray.alternateEffects.push(mindBlast);
            //      Telecinese: Mover Objetos em Percepção 10.
            let telekinesis: Power = makePowerByID(5026);
            telekinesis.name = "Telecinese";
            telekinesis.rank = 10;
            telekinesis.rangeID = 3;
            telekinesis.extras = [{...ranged, rank: 1}];
            telekinesis.isAlternateEffect = true;
            
            telekinesis.isActive = false;
            psychArray.alternateEffects.push(telekinesis);
            //      Telepatia: Leitura Mental 10 (Elo Sensorial).
            let telepathy: Power = makePowerByID(5023);
            telepathy.name = "Telepatia";
            telepathy.rank = 10;
            telepathy.rangeID = 3;
            telepathy.extras = [makeModByID(502302)];
            telepathy.isAlternateEffect = true;
            
            telepathy.isActive = false;
            psychArray.alternateEffects.push(telepathy);
        return [flight, precogDefense, sixthSense, psychArray];
        /**
         * FEITICEIRO
         * • Levitação: Voo 5
         * • Scan Mágico: Sentidos 4 (Detectar Magia À Distância, Analítico e Aguçado).
         * • Proteção Mágica: Campo de Força 9
         * • Feitiços
         * → Conjurar: Criar 7 Móvel
         * → Invisibilidade: Camuflagem 2 (Visão)
         * → Amarras Místicas: Armadilha 11
         * → Rajada Mística: Dano a Distância 11.
         * → Portão Místico: Teleporte 5 (Estendido, Portal).
         * → Fantasmas: Ilusão 4 (Todos Sentidos)
         */
        case 1: 
            // Voo
            flight.rank = 5;
            // Scan Mágico
            let magicScan: PowerOptions = makePowerByID(5035) as PowerOptions;
            magicScan.name = "Scan Mágico";
            //      Detectar Magia
            let detect: EffectOption = makeEffectOption(503510);
            detect.traitText = "Magia";
            //      A Distância
            let rangedOpt: EffectOption = makeEffectOption(503503);
            rangedOpt.traitText = "Detectar Magia";
            //      Analítico
            let analytical: EffectOption = makeEffectOption(503506);
            analytical.traitText = "Detectar Magia";
            //      Aguçado
            let acuteDetect: EffectOption = makeEffectOption(503504);
            acuteDetect.traitText = "Detectar Magia";

            magicScan.powerOptions = [detect, rangedOpt, analytical, acuteDetect];
            // Proteção Mágica
            let forceField: Power = makePowerByID(5030);
            forceField.name = "Campo de Força";
            forceField.rank = 9;
            forceField.extras = [makeModByID(10034)];

            /* • Feitiços
            * → Conjurar: Criar 7 Móvel
            * → Invisibilidade: Camuflagem 2 (Visão)
            * → Amarras Místicas: Armadilha 11
            * → Rajada Mística: Dano a Distância 11.
            * → Portão Místico: Teleporte 5 (Estendido, Portal).
            * → Fantasmas: Ilusão 4 (Todos Sentidos)
            */
            // Arranjo Feitiços
            let sorcery: PowerArray = makePowerByID(5042) as PowerArray;
            sorcery.name = "Feitiçaria";

            //      Invisibilidade: Camuflagem 2 (Visão)
            let invisibility: PowerOptions = makePowerByID(5004) as PowerOptions;
            invisibility.name = "Invisibilidade";
            invisibility.powerOptions = [visualEffectOption];
            invisibility.isAlternateEffect = true;
            invisibility.isActive = false;

            sorcery.alternateEffects.push(invisibility);
            //      Amarras Místicas: Armadilha 11
            let mysticSnare: Affliction = makePowerByID(5001) as Affliction;
            mysticSnare.name = "Amarras Místicas";
            mysticSnare.rank = 8;
            mysticSnare.conditions.firstDegree = "Impedido e Vulnerável";
            mysticSnare.conditions.secondDegree = "Imobilizado e Indefeso";
            mysticSnare.resistedBy = "Esquiva";
            mysticSnare.overcomedBy = "Dano ou Prestidigitação";
            //          A Distância, Cumulativo
            mysticSnare.extras = [{...ranged}, makeModByID(500103)];
            //          Grau Limitado
            mysticSnare.flaws = [makeModByID(500105)];
            mysticSnare.rangeID = 2;
            mysticSnare.isAlternateEffect = true;
            mysticSnare.isActive = false;

            sorcery.alternateEffects.push(mysticSnare);
            //      Rajada Mística: Dano a Distância 11.
            let mysticRay: Damage = makePowerByID(5013) as Damage;
            mysticRay.name = "Rajada Mística";
            mysticRay.rank = 11;
            mysticRay.extras = [{...ranged}];
            mysticRay.rangeID = 2;
            mysticRay.isAlternateEffect = true;

            sorcery.alternateEffects.push(mysticRay);
            //      Portão Místico: Teleporte 5 (Estendido, Portal).
            let mysticGate: Power = makePowerByID(5036);
            mysticGate.name = "Portão Místico";
            mysticGate.rank = 4;
            mysticGate.extras = [makeModByID(503602), makeModByID(503607)]
            mysticGate.isAlternateEffect = true;
            mysticGate.isActive = false;

            sorcery.alternateEffects.push(mysticGate);
            //      Fantasmas: Ilusão 4 (Todos Sentidos)
            let mysticIllusion: Power = makePowerByID(5018);
            mysticIllusion.name = "Fantasmas";
            mysticIllusion.baseCost = 5;
            mysticIllusion.rank = 4;
            mysticIllusion.isAlternateEffect = true;
            mysticIllusion.isActive = false;

            sorcery.alternateEffects.push(mysticIllusion);
        return [flight, magicScan, forceField, sorcery];
        /**
         * Hospedeiro
         * • Forma de Fera: 
         *  → Dano 4 baseado em Força
         *  → Vantagem Aumentada 7: Ataque Corpo-a-corpo
         *  → Força Aumentada 4
         *  → Saltar 4
         *  → Proteção 9 Impenetrável
         * • Feitiços: Arranjo
         *  → Aportação: Teleporte 6
         *  → Véu da Escuridão: Ataque de Camuflagem Visual.
         */
        case 2: 
            let beastForm: MultiplePowers = makePowerByID(5048) as MultiplePowers;
            beastForm.name = "Forma de Fera";
            //      Garras
            let claws: Damage = makePowerByID(5013) as Damage;
            claws.name = "Garras";
            claws.rank = 4;
            claws.strengthBased = true;

            beastForm.powers.push(claws);
            // Combate Monstro
            let combatMonster: EnhancedTrait = makePowerByID(5006) as EnhancedTrait;
            combatMonster.name = "Monstro de Combate";
            //      Força Aumentada 4
            let enhancedStrength = new TraitEnhancement(1001, 'Força');
            enhancedStrength.rank = 4;
            //      Ataque Corpo-a-corpo Aumentado
            let closeCombatEnh: Advantage = makeAdvByID(4013);
            closeCombatEnh.rank = 7;

            combatMonster.enhancedTraits = [enhancedStrength];
            combatMonster.enhancedAdvantages = [closeCombatEnh];

            beastForm.powers.push(combatMonster);
            //      Saltar 4
            let leap: Power =  makePowerByID(5033);
            leap.rank = 4;

            beastForm.powers.push(leap);
            //      Proteção Impenetrável 9
            let protectiveHide: Power = makePowerByID(5030);
            protectiveHide.rank = 9;
            let imperviousHide: Modifier = makeModByID(10021);
            imperviousHide.rank = 9;
            protectiveHide.flats = [imperviousHide];

            beastForm.powers.push(protectiveHide);
            //  Arranjo 
            let spells: PowerArray = makePowerByID(5042) as PowerArray;
            spells.name =  "Feitiços";
            //      Teleporte 6
            let teleport: Power = makePowerByID(5036);
            teleport.rank = 6;
            teleport.isAlternateEffect = true;

            spells.alternateEffects.push(teleport);
            //      Escuridão.
            let darkness: PowerOptions = makePowerByID(5004) as PowerOptions;
            darkness.powerOptions = [visualEffectOption];
            let attackMod: Modifier = makeModByID(10011);
            attackMod.traitText = "Esquiva";
            let burstArea: Modifier = makeModByID(10010);
            burstArea.traitText = "Explosão";
            darkness.extras = [attackMod, burstArea];
        
            darkness.isAlternateEffect = true;
            darkness.isActive = false;
            spells.alternateEffects.push(darkness);
        return [beastForm, spells];
    }
}