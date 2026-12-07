import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { makeAdvByID, makeEffectOption, makeModByID, makePowerByID, makeSkill } from "../CreationFactory";
import { findBiggest, typeOfPower } from "../TraitRendering/PowerRendering";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";
import { QuizChoices } from "../../Types/QuizChoices";
import { CharacterManager } from "../Builders-Factories/CharacterManager";

const charManager: CharacterManager = new CharacterManager();

export function makeGadgeteer(choices: QuizChoices, character: Character): Character {
    charManager.setCharacter(character);

    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;

    // Base: For 1, Vig 2, Agi 2, Des 2, Lut 3, Int 4, Pro 3, Pre 1.
    charManager.setAbilities([1, 2, 2, 2, 3, 4, 3, 1]);

    // Base: Esq 6, Apa 4, Fort 7, Von 5.
    charManager.setDefenses([6, 4, 7, 5]);

    switch(ability) {
        default: break;
        // Agente (For +1, Lut +1, Pro +2, Pre +1)
        // Tirei 1
        case 0: 
            charManager.addStrength(1);
            charManager.addFighting(1);
            charManager.addAwareness(2);
        break;
        // Gênio (Int +5) -> Precisei reduzir 1 de Int porque quebraria o NP
        // Botei 1 em Presença porque é o que sobra.
        case 1: 
            charManager.addIntellect(3);
            charManager.addPresense(1);
        break;
        // Caçador de Emoções (For +1, Int +1, Lut +1, Pro +1, Pre +1)
        case 2: 
            charManager.addStrength(1);
            charManager.addIntellect(1);
            charManager.addAwareness(1);
            charManager.addPresense(1);
        break;
    }

    // 10- Tecnologia
    character.skills[10].rank = 4;

    appendSkills(skills, character);

    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Agressivo: Ataque Imprudente, Ataque Poderoso, Iniciativa Aprimorada.
            case 0:
                character.advantages.push(makeAdvByID(4018));
                character.advantages.push(makeAdvByID(4019));
                // Iniciativa Aprimorada
                if(character.advantages.findIndex(elem => elem.id === 4061) === -1)
                    character.advantages.push(makeAdvByID(4061));
                else {
                    let improvedIniative = character.advantages.find(elem => elem.id === 4061)!;
                    improvedIniative.rank += 1;
                }
            break;
            // Engenhoso: Faz-Tudo, Ferramentas Improvisadas, Sorte de Principiante.
            case 1: 
                character.advantages.push(makeAdvByID(4056));
                character.advantages.push(makeAdvByID(4057));
                character.advantages.push(makeAdvByID(4087));
            break;
            // Inspirador: Bem Relacionado, Sorte, Trabalho em Equipe.
            case 2: 
                character.advantages.push(makeAdvByID(4028));
                character.advantages.push(makeAdvByID(4086));
                character.advantages.push(makeAdvByID(4092));
            break;
            // Invetivo: Esforço Supremo (Tecnologia), Memória Eidética, Maestria em Perícia (Tecnologia).
            case 3: 
                let ultimateEffortTech: Advantage = makeAdvByID(4051);
                ultimateEffortTech.traitText = "Tecnologia";
                character.advantages.push(ultimateEffortTech);
                character.advantages.push(makeAdvByID(4069));
                let skillMasteryTech: Advantage = makeAdvByID(4068);
                skillMasteryTech.traitText = "Tecnologia";
                character.advantages.push(skillMasteryTech);
            break;
            // Leal: Ataque Defensivo, Defesa Aprimorada, Interpor-se.
            case 4: 
                character.advantages.push(makeAdvByID(4016));
                character.advantages.push(makeAdvByID(4041));
                character.advantages.push(makeAdvByID(4063));
            break;
            // Ligeiro: Esquiva Fabulosa, Evasão, Iniciativa Aprimorada.
            case 5: 
                character.advantages.push(makeAdvByID(4052));
                character.advantages.push(makeAdvByID(4054));
                // Iniciativa Aprimorada
                if(character.advantages.findIndex(elem => elem.id === 4061) === -1)
                    character.advantages.push(makeAdvByID(4061));
                else {
                    let improvedIniative = character.advantages.find(elem => elem.id === 4061)!;
                    improvedIniative.rank += 1;
                }
            break;
            // Tático: Armação, Ataque Acurado, Fascinar.
            case 6: 
                character.advantages.push(makeAdvByID(4006));
                character.advantages.push(makeAdvByID(4012));
                character.advantages.push(makeAdvByID(4055));
            break;
        }
    }
    
    // Se for Gimmicks, adiciona mais um campo de Perícia
    if(powerKit === 1) {
        let extraSkill: number
        // Adiciona um campo de perícia aleatório
        do { extraSkill = Math.floor(Math.random() * 6); } while(skills.includes(extraSkill));
        appendSkills([extraSkill], character);
    } 

    return gadgeteerFix(character, powerKit);
}

function appendSkills(skills: number[], character: Character): void {
    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Cientista (Especialidade [Ciência] 10, Tecnologia 6) Mudei para 12/4
            case 0: 
                let expScience: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expScience.name += ': Ciência';
                expScience.trait = "Ciência";
                expScience.rank = 12;
                character.extraSkills.push(expScience);
                // 10- Tecnologia
                character.skills[10].rank += 4;
            break;
            // Empresário (Especialidade [Negócios] 8, Persuasão 8)
            case 1: 
                let expBusiness: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expBusiness.name += ': Negócios';
                expBusiness.trait = "Negócios";
                expBusiness.rank = 8;
                character.extraSkills.push(expBusiness);
                // 8- Persuasão
                character.skills[8].rank += 8;
            break;
            // Esportista (Atletismo 6, Intimidar 4, Percepção 6)
            case 2: 
                // 1- Atletismo
                character.skills[1].rank += 6;
                // 4- Intimidação
                character.skills[4].rank += 4;
                // 7- Percepção
                character.skills[7].rank += 6;
            break;
            // Investigador (Intuição 6, Investigação 6, Percepção 4)
            case 3: 
                // 5- Intuição
                character.skills[5].rank += 6;
                // 6- Investigação
                character.skills[6].rank += 6;
                // 7- Percepção
                character.skills[7].rank += 4;
            break;
            // Místico (Especialidade [Magia] 10, Intuição 6)
            case 4: 
                let expMagic: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
                expMagic.name += ': Magia';
                expMagic.trait = "Magia";
                expMagic.rank = 10;
                character.extraSkills.push(expMagic);
                // 5- Intuição
                character.skills[5].rank += 6;
            break;
            // Mecânico (Tecnologia 6, Veículos 10)
            case 5: 
                // 10- Tecnologia
                character.skills[10].rank += 4;
                // 12- Veículos
                character.skills[12].rank += 12;
            break;
        }
    }
}

export function gadgeteerFix(character: Character, powerKit: number): Character {
    // Combate À Distância (Gadgets) 6
    let rangedGadget: CombatSkill = makeSkill(2) as CombatSkill;
    // Se Gimmick, mais acerto.
    if(powerKit === 1) rangedGadget.rank = 8;
    else rangedGadget.rank = 6;

    let closeCombat: CombatSkill = makeSkill(3) as CombatSkill;
    closeCombat.rank = 4;
    
    switch(powerKit){
        default: break;
        // Portador do Artefato
        case 0: 
            // Vontade +3 já adicionada.
            character.powers = gadgeteerPowers(powerKit); 
            // Combate Corpo-a-corpo Afeta Arranjo do Artefato
            let artifact: MultiplePowers = character.powers[0] as MultiplePowers;
            let array: PowerArray = artifact.powers.find(
                elem => typeOfPower(elem.effectID) === PowerArray)! as PowerArray;
            closeCombat.chosenAttacks.list = [array.id];
            closeCombat.name += `: ${array.name}`;
        break;
        // Bugigangas
        case 1: 
            closeCombat.name += ": Desarmado";
            closeCombat.chosenAttacks.list = [0];
            // 02/07/23: Aumentei para fechar os pontos.
            closeCombat.rank += 2;
            character.powers = gadgeteerPowers(powerKit); 
            break;
        // Traje de Batalha
        case 2: 
            closeCombat.name += ": Desarmado";
            closeCombat.chosenAttacks.list = [0];
            character.powers = gadgeteerPowers(powerKit); 
        break;
    }

    // Adiciona o nome do Arranjo para Combate A Distância
    if(powerKit === 1) {
        rangedGadget.chosenAttacks.list = [character.powers[0].id];
        rangedGadget.name += `: ${character.powers[0].name}`;
    }
    // Se for Portador do Artefato ou Traje de Batalha, o Arranjo ta dentro do primeiro poder.
    else {
        let device: MultiplePowers = character.powers[0] as MultiplePowers;
        let array: PowerArray = device.powers.find(
            elem => typeOfPower(elem.effectID) === PowerArray)! as PowerArray;
        rangedGadget.chosenAttacks.list = [array.id];
        rangedGadget.name += `: ${array.name}`;
    }
    character.extraSkills.push(rangedGadget, closeCombat);

    return character;
}

function gadgeteerPowers(powerKit: number): Power[] {
    let ranged: Modifier = makeModByID(10017);
    let burstArea: Modifier = makeModByID(10010);
    burstArea.traitText = "Explosão";
    let biggest: (Power | undefined);

    switch(powerKit){
        default: return [];
        /**
         * PORTADOR DO ARTEFATO 
         * 
         * → AUMENTOS DE ARTEFATO (Removível): Campo de Força 10, Imunidade 10 (Suporte Vital), Movimento 2 (Viagem Espacial 2), Voo 9.
         * 
         * → OFENSIVAS DO ARTEFATO (Arranjo, Removível):
         * • Raio de Energia: Rajada 12
         * • Formas de Energia: Criar 12
         * • Agarrão Energético: Mover Objetos 12.
         * • Arma de Energia: Dano 12.
         * 
        */
        case 0: 
            // Arranjo Primeiro pois é de onde pego minha Perícia
            let artifactArray: PowerArray = makePowerByID(5042) as PowerArray;
            artifactArray.name = "Ofensiva do Artefato";
            //      Rajada
            let blast: Damage = makePowerByID(5013) as Damage;
            blast.name = "Rajada de Energia";
            blast.rank = 12;
            blast.extras = [{...ranged}];
            blast.rangeID = 2;
            //      Criar
            let createShapes: Power = makePowerByID(5011);
            createShapes.name = "Formas de Energia";
            createShapes.rank = 12;
            //      Mover Objetos
            let energyGrab: Power = makePowerByID(5026);
            energyGrab.name = "Agarrar Energético";
            energyGrab.rank = 12;
            //      Arma de Energia
            let energyWeapon: Damage = makePowerByID(5013) as Damage;
            energyWeapon.name = "Arma de Energia";
            energyWeapon.rank = 12;
            // Adicionar e Desligar.
            artifactArray.alternateEffects = [blast, createShapes, energyGrab, energyWeapon];
            for(let alt of artifactArray.alternateEffects) { 
                alt.isActive = false;
                alt.isAlternateEffect = true;
            }
            // Deixo o maior ligado.
            biggest = findBiggest(artifactArray)!;
            biggest.isActive = true;

            // Artifact Augmentations - Dispositivo
            let artifact: MultiplePowers = makePowerByID(5043) as MultiplePowers;
            artifact.name = "Artefato";
            //      Voo
            let flight: Power = makePowerByID(5040);
            flight.rank = 7;
            //      Campo de Força
            let forceField: Power = makePowerByID(5030);
            forceField.name = "Campo de Força";
            forceField.rank = 10;
            forceField.extras = [makeModByID(10034)];
            //      Imunidade, Suporte Vital
            let lifeSupport: PowerOptions = makePowerByID(5020) as PowerOptions;
            lifeSupport.name = "Suporte Vital";
            lifeSupport.powerOptions = [makeEffectOption(502025)];
            //      Movimento Espacial
            let spaceMovement: PowerOptions = makePowerByID(5027) as PowerOptions;
            spaceMovement.name = "Viagem Espacial";
            let spaceOpt: EffectOption = makeEffectOption(502711);
            spaceOpt.rank = 2;
            spaceMovement.powerOptions = [spaceOpt];
            
            // Adicionar no Dispositivo
            artifact.powers = [artifactArray, flight, forceField, lifeSupport, spaceMovement];
        return [artifact];
        /**
         * ENGENHOCAS
         *      Tem que fechar 49 pontos
         * 
         * → TRAJE PROTEGIDO (Removível): Proteção 6 (Impenetrável)
         * → BOTAS ENGENHOCAS (Removível): Voo 6 ou Salto 6, Velocidade 6.
         * → ARMA ENGENHOCA (Removível): Rajada 10 ou Armadilha 10 ou Atordoar 10.
         * → MÁSCARA ENGENHOCA (Removível): Esquiva Aumentada 4, Aparar Aumentado 4, Imunidade 2 (Sufocamento), Sentidos 5 (Rádio, Ultravisão, Sentido de Distância, Visão no Escuro)
         * 
        */
        case 1: 
            // Device 5043
            let gadgetSuit: MultiplePowers = makePowerByID(5043) as MultiplePowers;
            gadgetSuit.name = "Bugi-Traje";
            //  Traje Protegido
            let protectiveSuit: Power = makePowerByID(5030);
            protectiveSuit.name = "Proteção Reforçada";
            protectiveSuit.rank = 6;
            /**
             * Removido para fechar a pontuação.
             * let impervious: Modifier = MakeModByID(10021);
             * impervious.rank = 6;
             * protectiveSuit.flats = [impervious];
             * 
             */

            // Máscara Protetiva
            let maskDevice: MultiplePowers = makePowerByID(5046) as MultiplePowers;
            maskDevice.name = "Máscara Hi-Tech";
            //      Esquiva Aumentada 4, Aparar Aumentado 4
            let computerCalculation: EnhancedTrait = makePowerByID(5006) as EnhancedTrait;
            computerCalculation.name = "Computador de Combate";

            let enhancedDodge = new TraitEnhancement(2001, 'Esquiva');
            enhancedDodge.rank = 4;
            let enhancedParry = new TraitEnhancement(2002, 'Aparar');
            enhancedParry.rank = 4;
            computerCalculation.enhancedTraits = [enhancedDodge, enhancedParry];

            //      Imunidade 2 (Sufocamento)
            let oxygenSupply: PowerOptions = makePowerByID(5020) as PowerOptions;
            oxygenSupply.name = "Suprimento de Oxigênio";
            oxygenSupply.powerOptions = [makeEffectOption(502024)]
            
            //      Sentidos 5 (Rádio, Ultravisão, Sentido de Distância, Visão no Escuro)
            let maskVisor: PowerOptions = makePowerByID(5035) as PowerOptions;
            maskVisor.name = "Visor";
            maskVisor.powerOptions = [makeEffectOption(503518), makeEffectOption(503528),
                makeEffectOption(503524), makeEffectOption(503526), makeEffectOption(503531)];
                
            maskDevice.powers.push(computerCalculation, oxygenSupply, maskVisor);

            // Botas Engenhocas
            let bootFlight: Power = makePowerByID(5040);
            bootFlight.name = "Bugi-Botas";
            bootFlight.rank = 4; // Diminuído para fechar a pontuação
            
            gadgetSuit.powers.push(protectiveSuit, maskDevice, bootFlight);

            // Arma Engenhocada
            let gadgetGun: PowerArray = makePowerByID(5042) as PowerArray;
            gadgetGun.removable = 1;
            gadgetGun.name = "Arma de Energia";
            let blastGun: Damage = makePowerByID(5013) as Damage;
            blastGun.name = "Modo de Dano";
            blastGun.rank = 10;
            blastGun.extras = [{...ranged}];            
            blastGun.rangeID = 2;
            /**
             * Como que com as alterações que fiz sobrou ponto
             * vou por um Stun junto
             */
            //      Stun gun.
            let stunGun: Affliction = makePowerByID(5001) as Affliction;
            stunGun.name = "Modo de Atordoamento";
            //                  À Distância - Cumulativo
            stunGun.extras = [{...ranged}, makeModByID(500103)];
            stunGun.rangeID = 2;
            stunGun.resistedBy = "Fortitude";
            stunGun.overcomedBy = "Fortitude";
            stunGun.conditions.firstDegree = "Tonto";
            stunGun.conditions.secondDegree = "Atordoado";
            stunGun.conditions.thirdDegree = "Incapacitado";
            stunGun.rank = 7;

            gadgetGun.alternateEffects.push(blastGun, stunGun);
            for(let alt of gadgetGun.alternateEffects) {
                alt.isActive = false;
                alt.isAlternateEffect = true;
            }
            biggest = findBiggest(gadgetGun)!;
            biggest.isActive = true;

        return [gadgetGun, gadgetSuit];
        /**
         * TRAJE DE BATALHA
         * 
         * → TRAJE DE BATALHA (Removível): Característica 1 (Luzes), Voo 8, Imunidade 10 (Suporte Vital), Proteção 10, Sentidos 2 (Visão na Penumbra, Rádio).
         * → ARMAS DO TRAJE (Arranjo, Removível): 
         * • Atuadores Braçais: Força Aumentada 8
         * • Disparadores de Energia: rajada 10.
         * • Mini-Mísseis: Explosão 6.
         * 
         */
        case 2: 
            // Arranjo do Traje
            let battleSuitArray: PowerArray = makePowerByID(5042) as PowerArray;
            battleSuitArray.name = "Armamentos do Traje";
            //      Atuadores Braçais
            let armAccuators: EnhancedTrait = makePowerByID(5006) as EnhancedTrait;
            armAccuators.name = "Atuadores Braçais";

            let enhancedStrength = new TraitEnhancement(1001, 'Força');
            enhancedStrength.rank = 8;
            armAccuators.enhancedTraits = [enhancedStrength];
            //      Rajada de Energia
            let suitBlaster: Damage = makePowerByID(5013) as Damage;
            suitBlaster.name = "Rajada de Energia";
            suitBlaster.rank = 10;
            suitBlaster.extras = [{...ranged}];
            suitBlaster.rangeID = 2;
            //      Mini-Mísseis
            let miniMisseles: Damage = makePowerByID(5013) as Damage;
            miniMisseles.name = "Mini-Mísseis";
            miniMisseles.rank = 6;
            miniMisseles.rangeID = 2;
            miniMisseles.extras = [{...ranged}, {...burstArea}];

            // Traje de Batalha
            let battleSuit: MultiplePowers = makePowerByID(5043) as MultiplePowers;
            battleSuit.name = "Traje de Batalha";
            //      Luzes
            let flashlights: Power = makePowerByID(5005);
            flashlights.name = "Luzes";
            //  Voo
            let suitFlight: Power = makePowerByID(5040);
            suitFlight.rank = 8;
            //  Suporte Vital
            let suitLifeSupport: PowerOptions = makePowerByID(5020) as PowerOptions;
            suitLifeSupport.name = "Suporte Vital";
            suitLifeSupport.powerOptions = [makeEffectOption(502025)];
            //  Proteção
            let suitProtection: Power = makePowerByID(5030);
            suitProtection.rank = 10;
            //  Sentidos
            let suitVisor: PowerOptions = makePowerByID(5035) as PowerOptions;
            // 06/04: Botei Sentido de Distância para fechar a Matemática.
            suitVisor.powerOptions = [makeEffectOption(503518), makeEffectOption(503526), makeEffectOption(503531), makeEffectOption(503524)];

            battleSuitArray.alternateEffects.push(armAccuators, suitBlaster, miniMisseles);
            for(let alt of battleSuitArray.alternateEffects) {
                alt.isActive = false;
                alt.isAlternateEffect = true;
            }
            biggest = findBiggest(battleSuitArray)!;
            biggest.isActive = true;

            battleSuit.powers = [battleSuitArray, flashlights, suitLifeSupport, suitProtection, suitVisor, suitFlight];
            
        return [battleSuit];
    }
}