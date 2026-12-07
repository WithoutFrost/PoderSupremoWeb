import Character from "../../Types/Character";
import { Affliction, Damage, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import { QuizChoices } from "../../Types/QuizChoices";
import { makeSkill } from "../CreationFactory";
import { modifiersTreatment } from "../CharacterTreatment/ModifierTreatment";
import { increaseSkill } from "../CharacterTreatment/UpdateCharacter";
import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as OptFactory from '../Builders-Factories/EffectOptionsFactory';
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as AdvFactory from "../Builders-Factories/AdvantageFactory";
import { CharacterManager } from "../Builders-Factories/CharacterManager";

var _EnergyController: CharacterManager;

export function makeEnergyController(choices: QuizChoices, character: Character): Character {

    _EnergyController = new CharacterManager(character);

    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;
    
    // Base: For 0, Vig 2, Agi 3, Des 3, Lut 3, Int 1, Pro 1, Pre 2.
    // Aumentei Luta de 3 para 4, diminui Agilidade para 3, Destreza para 3, Int +1
    _EnergyController.setAbilities([0, 2, 3, 3, 4, 1, 1, 2]);

    // Se for Destruidor, tenho que fazer os ajustes aqui.
    if(powerKit === 1) {
        // DEF: ESQ 6, APA 6, FORT 5, VON 10
        _EnergyController.setDefenses([6, 6, 5, 10]);
    }
    else {
        // DEF: ESQ 4, APA 3, FORT 5, VON 6
        _EnergyController.setDefenses([4, 3, 5, 6]);
    }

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
        // Cabeça-Quente (For +1, Pre +1)
        case 0: 
            _EnergyController.addStrength(1);
            _EnergyController.addPresense(1);
        break;
        // Confiante (Pre +2)
        case 1: _EnergyController.addPresense(2); break;
        // Disciplinado (Pro +2)
        case 2: _EnergyController.addAwareness(2); break;
    }

    /**
     * Nas perícias abaixo, vou por Enganação 4 e Intimidação 3.
     * E depois aumento no Blaster
    */
    // 2- Enganação
    _EnergyController.addToSkill('ENGA', 4);
    // 4- Intimidação
    _EnergyController.addToSkill('INTI', 3);

    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Atlético (Acrobacias 4, Atletismo 4)
            case 0: 
                // 0- Acrobacias
                increaseSkill('Acro', 4, character);
                // 1- Atletismo
                increaseSkill('Atle', 4, character);
            break;
            // Charmoso (Intuição 4, Persua são 4)
            case 1: 
                // 5- Intuição
                increaseSkill('Intu', 4, character);
                // 8- Persuasão
                increaseSkill('Pers', 4, character);
            break;
            // Evasivo (Furtividade 4, Prestidigitação 4)
            case 2: 
                // 3- Furtividade
                increaseSkill('Furt', 4, character);
                // 9- Prestidigitação
                increaseSkill('Pres', 4, character);
            break;
            // Investigador (Furtividade 4, Investigação 4)
            case 3: 
                // 3- Furtividade
                increaseSkill('Furt', 4, character);
                // 6- Investigação
                increaseSkill('Inve', 4, character);
            break;
            // Piloto (Tecnologia 4, Veículos 4)
            case 4: 
                // 10- Tecnologia
                increaseSkill('Tecn', 4, character);
                // 12- Veículos
                increaseSkill('Veic', 4, character);
            break;
            // Observador (Especialidade [Eventos Atuais] 4, Percepção 4)
            case 5: 
                let currentEvents = makeSkill(1);
                (currentEvents as ExpertiseSkill).trait = "Eventos Atuais";
                currentEvents.name += ': Eventos Atuais';
                currentEvents.rank = 4;
                character.extraSkills.push(currentEvents);
                // 7- Percepção
                increaseSkill('Perc', 4, character);
            break;
        }

    }

    let extraAdvs: number[] = [];
    // Se for Blaster, põe mais vantagens
    if(powerKit === 1){
        do { 
            extraAdvs = [];
            while(extraAdvs.length < 2) extraAdvs.push(Math.floor(Math.random() * 6));
        } while(advantages.some(elem => extraAdvs.includes(elem)));
        advantages = advantages.concat(extraAdvs);
    }
    appendAdvantages(advantages, character);

    return energyControllerFix(character, powerKit);
}

export function energyControllerFix(character: Character, powerKit: number): Character {
    let rangedBlastSkill: CombatSkill = makeSkill(2) as CombatSkill;
    rangedBlastSkill.rank = 5;
    
    switch(powerKit){
        default: break;
        // Avatar
        case 0: character.powers = energyControllerPowers(powerKit); 
        break;
        // Destruidor
        case 1: 
            character.powers = energyControllerPowers(powerKit);
            // +2 em Acerto da Perícia de Acerto de Rajada.
            rangedBlastSkill.rank = 7
            
            // Aumentar em +4 uma Área das Perícias
            // Vou por no Enganação e Intimidação 
            // Por mais um campo de Perícias. Então são mais 8 pontos.
            // Voltar a investir no enganação e intimidação para ir a 7
            // 02/07: Aumentei +2 ainda por causa de não fechar pontos.
            // 2- Enganação
            _EnergyController.addToSkill('ENGA', 3);
            
            // 4- Intimidação
            _EnergyController.addToSkill('INTI', 5);
            
            // Depois disso, selecionar mais uma Área de Skills
            // Vou por um pouco em Tech.
            // 02/07 Aumentei mais +2
            // 10- Tecnologia
            _EnergyController.addToSkill('TECN', 5);
            // E o resto em Percepção
            // 7- Percepção
            _EnergyController.addToSkill('PERC', 5);
            // +3 Rolamento Defensivo
            _EnergyController.addAdvantage(AdvFactory.createDefensiveRoll(3));
        break;
        // Elementalista
        case 2: character.powers = energyControllerPowers(powerKit); break;
    }

    rangedBlastSkill.chosenAttacks.list = [character.powers[0].id];
    rangedBlastSkill.name += `: ${character.powers[0].name}`;
    character.extraSkills.push(rangedBlastSkill);
    
    return character;
}

function appendAdvantages(advantages: number[], character: Character): void {
    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Agressivo: Ataque Imprudente, Ataque Poderoso
            case 0: 
                _EnergyController.addAdvantage(AdvFactory.createAllOutAttack());
                _EnergyController.addAdvantage(AdvFactory.createPowerAttack());
            break;
            // Comandante: Inspirar, Liderança
            case 1: 
                _EnergyController.addAdvantage(AdvFactory.createInspire());
                _EnergyController.addAdvantage(AdvFactory.createLeadership());
            break;
            // Cooperativo: Armação, Trabalho em Equipe
            case 2: 
                _EnergyController.addAdvantage(AdvFactory.createSetUp());
                _EnergyController.addAdvantage(AdvFactory.createTeamwork());
            break;
            // Intimidador: Assustar, Tontear (Intimidação)
            case 3: 
                _EnergyController.addAdvantage(AdvFactory.createStartle());
                _EnergyController.addAdvantage(AdvFactory.createDazeIntimidation());
            break;
            // Móvel: Ação em Movimento, Ataque Defensivo
            case 4: 
                _EnergyController.addAdvantage(AdvFactory.createMoveByAction());
                _EnergyController.addAdvantage(AdvFactory.createDefensiveAttack());
            break;
            // Preciso: Ataque Acurado, Ataque Preciso (À Distância, Cobertura)
            case 5: 
                _EnergyController.addAdvantage(AdvFactory.createAccurateAttack());
                _EnergyController.addAdvantage(AdvFactory.createPreciseAttackRangedCover());
            break;
            // Espertalhão: Destemido, Zombar
            case 6: 
                _EnergyController.addAdvantage(AdvFactory.createFearless());
                _EnergyController.addAdvantage(AdvFactory.createTaunt());
            break;
        }
    }
}

function energyControllerPowers(powerKit: number): Power[] {

    switch(powerKit){
        default: return [];
        /**
         * Avatar
         * 
         * Forma de Energia: Aura 2 (Dano de Reação), Voo 9,
         * Imunidade 5 (Condições Ambientais, Doenças?), Proteção 10
         * Arranjo: Rajada de Energia
         * • Rajada de Energia: Dano 12 À Distância.
         * • Flash de Energia: Pasmar 12 (Aflição À Distância, Resistido por Fortitude)
         * • Explosão: Dano 10 em Área Explosão
        */
        case 0: 
            // Forma de Energia
            // Aura de Dano
            let damageAura: Damage = PowerBuilder.createDamage('Aura de Energia', 1, 2);
            damageAura.extras.push(ModFactory.createReaction('Ao ser acertado ou acertar com dano desarmado ou agarrado'));
            modifiersTreatment(damageAura, ...damageAura.extras);
            
            let energyForm: MultiplePowers = PowerBuilder.createMultiplePowers('Forma de Energia',
                damageAura,
                PowerBuilder.createFlight('Voo', 9),
                PowerBuilder.createProtection('Proteção', 10),
                // Tudo Ambiental e Doenças.
                PowerBuilder.createImmunity('Imunidades', OptFactory.immunityAllEnvironment(), OptFactory.immunityDiseases())
            );

            /* Arranjo: Rajada de Energia
                * • Rajada de Energia: Dano 12 À Distância.
                * • Flash de Energia: Pasmar 12 (Aflição À Distância, Resistido por Fortitude)
                * • Explosão: Dano 10 em Área Explosão
            **/
            // Rajada
            let avatarBlast: Damage = PowerBuilder.createDamage('Rajada', 2, 12);
            avatarBlast.isAlternateEffect = true;

            // Pasmar
            let avatarDazzle: Affliction = PowerBuilder.createAffliction('Pasmar', 2, 12, 'Fortitude', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
            avatarDazzle.extras.push(ModFactory.createCumulative());
            avatarDazzle.flaws.push(ModFactory.createLimited(1, 'Limitado a Visão'));
            avatarDazzle.isAlternateEffect = true;
            avatarDazzle.isActive = false;
            
            // Explosão
            let avatarExplosion: Damage = PowerBuilder.createDamage('Explosão', 1, 10);
            avatarExplosion.isAlternateEffect = true;
            avatarExplosion.isActive = false;

            let avatarArray: PowerArray = PowerBuilder.createArray('Poderes de Energia', avatarBlast, avatarDazzle, avatarExplosion);
            
            let avatarEnergyImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Energia', OptFactory.immunityCommonDescriptor('Energia...'));
        return [avatarArray, energyForm, avatarEnergyImmunity];
        /** 
         * Destruidor
         * Traje de Armadura: Proteção 4 (Removível)
         * Maestria em Rajadas Arranjo
         * • Rajada de Energia: Dano 10 À Distância, Penetrante, Ricochete 3.
         * • Rajada em Cone: Dano 10 em Área Cone.
         * • Lança de Energia: Dano 10 em Área Linha.
        */
        case 1: 
            // Traje de Armadura
            let blasterArmor: Power = PowerBuilder.createProtection('Traje de Armadura', 5);
            blasterArmor.flats.push(ModFactory.createRemovable());
            modifiersTreatment(blasterArmor, ...blasterArmor.flats);
            
            // Para fechar os pontos, precisei por Voo
            let blastFlight: Power = PowerBuilder.createFlight('Voo', 6);

            // Arranjo
            // Rajada
            let blasterBlast: Damage = PowerBuilder.createDamage('Rajada', 2, 10);
            blasterBlast.flats.push(ModFactory.createRicochet(3), ModFactory.createPenetrating());
            blasterBlast.isAlternateEffect = true;
            blasterBlast.isActive = true;

            // Cone
            let blasterConeBlast: Damage = PowerBuilder.createDamage('Rajada em Cone', 1, 10);
            blasterConeBlast.extras.push(ModFactory.createArea(1, 'Cone'));
            blasterConeBlast.isAlternateEffect = true;
            blasterConeBlast.isActive = false;
            
            // Linha
            let blasterLineBlast: Damage = PowerBuilder.createDamage('Lança de Energia', 1, 10);
            blasterLineBlast.extras.push(ModFactory.createArea(1, 'Cone'));
            blasterLineBlast.isAlternateEffect = true;
            blasterLineBlast.isActive = false;
            
            let blasterImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Energia', OptFactory.immunityCommonDescriptor('Energia...'));

            let blasterArray: PowerArray = PowerBuilder.createArray('Poderes de Energia', blasterBlast, blasterConeBlast, blasterLineBlast);

        return [blasterArray, blasterArmor, blasterImmunity, blastFlight];
        /**
         * Elementalista
         * 
         * Arranjo de Controle de Energia 
         * • Rajada de Energia: Rajada 12 (Indireto 3).
         * • Bomba de Energia: Dano em Área Explosão 8.
         * • Controle de Energia: Mover Objetos 12.
         * • Formas de Energia: Criar 8 (Móvel).
         * Movimento de Energia: Voo 7 ou Teleporte 7.
         * Sentido de Energia: Sentido 4 (Percepção de Energia Exata e Analítica)
         * Campo de Força: Proteção 10 Impenetrável
        */
        case 2: 
            // Movimento de Energia
            let elementalistFlight: Power = PowerBuilder.createFlight('Voo de Energia', 7);
            let elementalistTeleport: Power = PowerBuilder.createTeleport('Teleporte', 7);
            let elementalistMovements: PowerArray = PowerBuilder.createArray('Movimentos de Energia', elementalistFlight, elementalistTeleport);

            // Campo de Força
            let elementalistForceField: Power = PowerBuilder.createProtection('Campo de Força', 10);
            elementalistForceField.extras.push(ModFactory.createImpervious(), ModFactory.createSustained());
            modifiersTreatment(elementalistForceField, ...elementalistForceField.extras);
            
            // Sentido de Energia
            let elementalistEnergySense: PowerOptions = PowerBuilder.createSenses('Sentidos de Energia',
                OptFactory.sensesAwareness('Descreva o descritor de energia...'),
                OptFactory.sensesAccurate('Percepção de Energia'),
                OptFactory.sensesAcute('Percepção de Energia'),
                OptFactory.sensesAnalytic('Percepção de Energia'),
            );

            /* Arranjo de Controle de Energia 
            * • Rajada de Energia: Rajada 12 (Indireto 3).
            * • Bomba de Energia: Dano em Área Explosão 8.
            * • Controle de Energia: Mover Objetos 12.
            * • Formas de Energia: Criar 8 (Móvel).
            **/
           let elementalistBlast: Damage = PowerBuilder.createDamage('Rajada', 2, 12);
           elementalistBlast.flats.push(ModFactory.createIndirect(3, 'Defina direcionamento...'));
           elementalistBlast.isAlternateEffect = true;
           
           // Bomb
           let elementalistExplosion: Damage = PowerBuilder.createDamage('Míssil de Energia', 2, 8);
           elementalistExplosion.isAlternateEffect = true;
           elementalistExplosion.isActive = false;
           
           // Energy Control
           let elementalistMoveObjects: Power = PowerBuilder.createMoveObjects('Projeção de Energia', 12);
           elementalistMoveObjects.isAlternateEffect = true;
           elementalistMoveObjects.isActive = false;

           // Formas de Energia
           let elementalistCreateObjects: Power = PowerBuilder.createCreate('Formas de Energia', 8);
           elementalistCreateObjects.extras.push(ModFactory.createCreateMovable());
           elementalistCreateObjects.isAlternateEffect = true;
           elementalistCreateObjects.isActive = false;
           
           let elementalistArray: PowerArray = PowerBuilder.createArray('Poderes de Energia',
            elementalistBlast, elementalistExplosion,
            elementalistMoveObjects, elementalistCreateObjects
           );

           let elementalistImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidade a Energia', OptFactory.immunityCommonDescriptor('Energia...'));

        return [elementalistArray, elementalistMovements, elementalistForceField, elementalistEnergySense, elementalistImmunity];
    }
}