import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { Damage, EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill } from "../../Types/CharactersTraits/Skill";
import TraitEnhancement from "../../Types/CharactersTraits/TraitEnhancement";
import { QuizChoices } from "../../Types/QuizChoices";
import { CharacterManager } from "../Builders-Factories/CharacterManager";
import { makeAdvByID, makePowerByID, makeSkill } from "../CreationFactory";
import { typeOfPower } from "../TraitRendering/PowerRendering";
import { getEnhancedAbilityByID } from "../FindInCharacter/FindTrait";
import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as OptFactory from '../Builders-Factories/EffectOptionsFactory';
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import * as AdvFactory from "../Builders-Factories/AdvantageFactory";

var _ParagonManager: CharacterManager;

export function makeParagon(choices: QuizChoices, character: Character){
    _ParagonManager = new CharacterManager(character);
    
    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;
    
    // Base: For 4, Vig 4, Agi 1, Des 0, Lut 6, Int 0, Pro 2, Pre 3.
    _ParagonManager.setAbilities([4, 4, 1, 0, 6, 0, 2, 3]);
    
    // Base Defesas: Def 6, Apa 1, Fort 5, Von 7
    _ParagonManager.setDefenses([6, 1, 5, 7]);
    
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
        // Inspirador
        case 0: 
        // Vigor +1
        _ParagonManager.addVigor(1);
        // Presença +1
        _ParagonManager.addPresense(1);
        break;
        // Firme
        case 1: 
        // Vigor +1
        _ParagonManager.addVigor(1);
        // Prontidão +1
        _ParagonManager.addAwareness(1);
        break;
        // Vigilante
        case 2: 
        // Agilidade +1
        _ParagonManager.addAgility(1);
        // Prontidão +1
        _ParagonManager.addAwareness(1);
        break;
    }
    
    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Acadêmico
            case 0: 
            // Especialidade +6
            // Vou por Ciência e História +3
            let expSkillHistory: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            expSkillHistory.name += ': Ciência';
            expSkillHistory.trait = "Ciência";
            expSkillHistory.rank = 3;
            let expSkillScience: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            expSkillScience.name += ': História';
            expSkillScience.trait = "História";
            expSkillScience.rank = 3;
            _ParagonManager.addExtraSkill(expSkillHistory);
            _ParagonManager.addExtraSkill(expSkillScience);
            
            // 7- Percepção +4
            _ParagonManager.addToSkill('PERC', 4);
            // 10- Tecnologia +2
            _ParagonManager.addToSkill('TECN', 2);
            break;
            // Atlético
            case 1: 
            // 0- Acrobacias +4
            _ParagonManager.addToSkill('ACRO', 4);
            // 1- Atletismo +4
            _ParagonManager.addToSkill('ATLE', 4);
            // 7- Percepção +4
            _ParagonManager.addToSkill('PERC', 4);
            break;
            // Comandante
            case 2: 
            // 5- Intuição +6
            _ParagonManager.addToSkill('INTI', 6);
            // 8- Persuasão +6
            _ParagonManager.addToSkill('PERS', 6);
            break;
            // Investigador
            case 3: 
            // 5- Intuição +6
            _ParagonManager.addToSkill('INTU', 6);
            // 6- Investigação +6
            _ParagonManager.addToSkill('INVE', 6);
            break;
            // Socorrista
            case 4: 
            // 8- Persuasão +6
            _ParagonManager.addToSkill('PERS', 6);
            // 11- Tratamento +6
            _ParagonManager.addToSkill('TRAT', 6);
            break;
            // Tático
            case 5: 
            // Especialidade (Táticas) +6
            let expSkillTatics: ExpertiseSkill = makeSkill(1) as ExpertiseSkill;
            expSkillTatics.name += ': Táticas';
            expSkillTatics.trait = "Táticas";
            expSkillTatics.rank = 6;
            character.extraSkills.push(expSkillTatics);
            // 4- Intimidação +6
            _ParagonManager.addToSkill('INTI', 6);
            break;
        }
    }
    
    /**
    * PATRIOTA
    * • Intuição 6, Percepção 6, Persuasão 6 e Combate A Distância (Adicionado em Fix).
    */
    if(powerKit === 1){
        // 5- Intuição 6
        _ParagonManager.addToSkill('INTU', 6);
        // 7- Percepção 6
        _ParagonManager.addToSkill('PERC', 6);
        // 8- Persuasão 6
        _ParagonManager.addToSkill('PERS', 6);
    }
    /**
    * Visitante
    * • Percepção +4, Combate À Distância: Arremesso 4.
    */
    else if(powerKit === 2) {
        let rangedSkillThrow: CombatSkill = makeSkill(2) as CombatSkill;
        rangedSkillThrow.name += ": Arremesso";
        rangedSkillThrow.rank = 4;
        rangedSkillThrow.chosenAttacks.list = [2];
        character.extraSkills.push(rangedSkillThrow);
        // 7- Percepção 6
        _ParagonManager.addToSkill('PERC', 4);
    }
    
    // Ataque Poderoso, Inspirar 2.
    let inspire: Advantage = makeAdvByID(4062);
    inspire.rank = 2;
    character.advantages.push(inspire, makeAdvByID(4019));
    
    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Compassivo - Interpor-se
            case 0: _ParagonManager.addAdvantage(AdvFactory.createInterpose()); break;
            // Controlado - Ataque Acurado
            case 1: _ParagonManager.addAdvantage(AdvFactory.createAccurateAttack()); break;
            // Encorajador - Trabalho em Equipe
            case 2: _ParagonManager.addAdvantage(AdvFactory.createTeamwork()); break;
            // Imparcial  Desarme Aprimorado
            case 3: _ParagonManager.addAdvantage(AdvFactory.createImprovedDisarm()); break;
            // Impaciente - Quebrar Aprimorado
            case 4: _ParagonManager.addAdvantage(AdvFactory.createImprovedSmash()); break;
            // Indomável - Esforço Supremo (Testes de Resistência)
            case 5: _ParagonManager.addAdvantage(AdvFactory.createUltimateEffort('Testes de Resistência')); break;
            // Rápido - Inicativa Aprimorada
            case 6: _ParagonManager.addAdvantage(AdvFactory.createImprovedInitiative()); break;
        }
    }
    
    /**
    * PATRIOTA
    * • Armação, Ataque Corpo-a-corpo 2, Ataque Dominó, Defesa Aprimorada, Liderança, Rolamento Defensivo, Sorte.
    */
    if(powerKit === 1) {
        _ParagonManager.addAdvantage(AdvFactory.createCloseCombat(2));
        // Armação, Ataque Dominó, Defesa Aprimorada, Liderança, Rolamento
        _ParagonManager.addAdvantage(AdvFactory.createSetUp());
        _ParagonManager.addAdvantage(AdvFactory.createTakedown());
        _ParagonManager.addAdvantage(AdvFactory.createImprovedDefense());
        _ParagonManager.addAdvantage(AdvFactory.createLeadership());
        _ParagonManager.addAdvantage(AdvFactory.createDefensiveRoll());
    }
    
    return paragonFix(character, powerKit);
}

export function paragonFix(character: Character, powerKit: number): Character {
    // Faltou Close Combat 2
    let closeCombat: CombatSkill = makeSkill(3) as CombatSkill;
    closeCombat.rank = 2;
    
    switch(powerKit) {
        default: return character;
        // Campeão
        case 0: 
        if(character.name === 'Personagem nº 1') {
            character.name = 
            character.personalInfo.heroicName 
            = "Original Campeão";
        }
        character.powers = paragonPowers(powerKit); 
        let weapon: MultiplePowers = character.powers[0] as MultiplePowers;            
        let weaponAttacks = weapon.powers.find(elem => typeOfPower(elem.effectID) === PowerArray);
        if(weaponAttacks === undefined) {
            return character;
        }
        closeCombat.name += `: ${weaponAttacks.name}`;
        closeCombat.chosenAttacks.list = [weaponAttacks.id];
        
        _ParagonManager.addExtraSkill(closeCombat);
        // Adicionando Ranged Combat
        let rangedHoly: CombatSkill = makeSkill(2) as CombatSkill;
        rangedHoly.rank = 6;
        
        rangedHoly.name += `: ${weaponAttacks.name}`;
        rangedHoly.chosenAttacks.list = [weaponAttacks.id];
        
        _ParagonManager.addExtraSkill(rangedHoly);
        return character;
        // Patriota
        case 1:
        if(character.name === 'Personagem nº 1') {
            character.name = 
            character.personalInfo.heroicName 
            = "Original Patriota";
        }
        character.powers = paragonPowers(powerKit);
        
        let rangedShield: CombatSkill = makeSkill(2) as CombatSkill;
        rangedShield.rank = 6;
        
        let shield: MultiplePowers = character.powers[1] as MultiplePowers;
        
        let shieldThrow = shield.powers.find(elem => typeOfPower(elem.effectID) === PowerArray);
        if(shieldThrow === undefined) {
            return character;
        }
        rangedShield.name += `: ${shieldThrow.name}`;
        rangedShield.chosenAttacks.list = [shieldThrow.id];
        
        _ParagonManager.addExtraSkill(rangedShield);
        // Desarmado
        closeCombat.name += ": Desarmado";
        closeCombat.chosenAttacks.list = [0];
        _ParagonManager.addExtraSkill(closeCombat);
        return character;
        // Visitante
        case 2: 
        if(character.name === 'Personagem nº 1') {
            character.name = 
            character.personalInfo.heroicName 
            = "Original Visitante";
        }
        character.powers = paragonPowers(powerKit); 
        // Desarmado
        closeCombat.name += ": Desarmado";
        closeCombat.chosenAttacks.list = [0];
        _ParagonManager.addExtraSkill(closeCombat);
        return character;
    }
}

function paragonPowers(powerKit: number): Power[] {
    
    switch(powerKit) {
        default: return [];
        /**
        * Campeão
        * 
        * • Arma Divina (Removível): Rajada 10, Dano 4 (baseado em Força), Voo 6.
        * • Constituição Divina: Presença Aumentada 1, Força Aumentada 4, imunidade 11 (Envelhecimento e Suporte Vital), Proteção 7 Impenetrável, Regeneração 5.
        */
        case 0:
        
        //      Arranjo
        let holyWeaponPowers: PowerArray = makePowerByID(5042) as PowerArray;
        holyWeaponPowers.name = "Armamento Divino";
        //          Rajada
        let holyBlast: Damage = PowerBuilder.createDamage('Rajada', 2, 10);
        holyBlast.isAlternateEffect = true;
        //          Golpe
        let holyStrike: Damage = PowerBuilder.createDamage('Golpe', 1, 4, true);
        holyStrike.isAlternateEffect = true;
        holyStrike.isActive = false;
        holyWeaponPowers.alternateEffects.push(holyBlast, holyStrike);
        
        // Arma Divina
        let holyWeapon: MultiplePowers = PowerBuilder.createDevice('Arma Divina', 1, holyWeaponPowers, PowerBuilder.createFlight('Voo', 6));
        
        // ********************
        // Constituição Divina
        //      Características Aumentadas: Presença Aumentada 1, Força Aumentada 4
        let divineConEnhancedAbilities: EnhancedTrait = PowerBuilder.createEnhancedTrait('Habilidades Aumentadas', new TraitEnhancement(1001, 'Força', 4), new TraitEnhancement(1008, 'Presença', 1));
        
        //      502025 Suporte Vital, 502018 Envelhecimento.
        let divineConImmunity: PowerOptions = PowerBuilder.createImmunity('Imunidades', OptFactory.immunityLifeSupport(), OptFactory.immunityAging());
        
        //      Proteção
        let divineConProtection: Power = PowerBuilder.createProtection('Proteção', 7);
        divineConProtection.extras.push(ModFactory.createImpervious());
        
        let holyConstitution: MultiplePowers = PowerBuilder.createMultiplePowers('Constituição Divina',
            divineConEnhancedAbilities,
            divineConImmunity,
            divineConProtection,
            PowerBuilder.createRegeneration('Regeneração', 4)
        );
        
        return [holyWeapon, holyConstitution];
        /**
        * Patriota
        * 
        * • Biologia Aprimorada: Agilidade Aumentada 3, Destreza Aumentada 5, Luta Aumentada 3, Força Aumentada 2, Imunidade 3 (Envelhecimento, Doenças e venenos), Salto 2, Proteção 2, Velocidade 2.
        * • Escudo Patriótico: Rajada 2 baseada em Força, Dano 2 baseado em Força, Esquiva Aumentada 2, Aparar Aumentado 1, Característica 2 (Indestrutível, Volta quando Arremessado)
        */
        case 1:
        // Biologia Aumentada • Habilidades Aumentadas
        let improvedBioEnhancedAbilities: EnhancedTrait = PowerBuilder.createEnhancedTrait('Habilidades Aumentadas',
            // Força, Agilidade
            new TraitEnhancement(1001, 'Força', 2), new TraitEnhancement(1003, 'Agilidade', 3),
            // Destreza • Aumentada para fechar pontuação, Luta
            new TraitEnhancement(1004, 'Destreza', 5), new TraitEnhancement(1005, 'Luta', 3)
        );
        
        //      Imunidades
        let improvedBiology: MultiplePowers = PowerBuilder.createMultiplePowers('Biologia Aprimorada',
            improvedBioEnhancedAbilities,
            PowerBuilder.createLeaping(),
            PowerBuilder.createProtection('Proteção', 2),
            PowerBuilder.createSpeed('Velocidade', 2),
            // 502009 Imunidade Doenças, 502018 Envelhecimento, 502026 Venenos
            PowerBuilder.createImmunity('Imunidades', 
            OptFactory.immunityDiseases(), 
            OptFactory.immunityAging(), 
            OptFactory.immunityPoison()
        )
        );
        
        // Escudo Patriota
        /* • Escudo Patriótico: 
        * Rajada 2 baseada em Força, 
        * Dano 2 baseado em Força, 
        * Esquiva Aumentada 2, 
        * Aparar Aumentado 1, 
        * Característica 2 (Indestrutível, Volta quando Arremessado)
        */
        
        //          Arremesso do Escudo
        let shieldThrow: Damage = PowerBuilder.createDamage('Arremesso do Escudo', 2, 2, true);
        shieldThrow.strengthRanks = 6;
        // shieldThrow.extras[0].parcial = (0);
        shieldThrow.flats.push(ModFactory.createRicochet(2));
        shieldThrow.isAlternateEffect = true;
        //          Golpe
        let shieldStrike: Damage = PowerBuilder.createDamage('Golpe com Escudo', 1, 2, true);
        shieldStrike.strengthRanks = getEnhancedAbilityByID(1001, _ParagonManager.character!);
        shieldStrike.isAlternateEffect = true;
        shieldStrike.isActive = false;
        
        //      Arranjo de Ataques
        let shieldAttacks: PowerArray = PowerBuilder.createArray('Ataques do Escudo');
        shieldAttacks.alternateEffects.push(shieldThrow, shieldStrike);
        
        //      Defesas Aprimoradas
        let enhancedDefenses: EnhancedTrait = PowerBuilder.createEnhancedTrait('defesas Aprimoradas', 
        new TraitEnhancement(2001, 'Esquiva', 2), new TraitEnhancement(2002, 'Aparar', 2)
        );
        
        //      Características
        let returnThrow: Power = PowerBuilder.createFeature('Característica • Retorno', 1, 'Retorna quando Arremessado');
        
        let patrioticShield: MultiplePowers = PowerBuilder.createDevice('Escudo Patriota',
        1, shieldAttacks, enhancedDefenses, returnThrow);
        patrioticShield.extras.push(ModFactory.createFeature(1, 'Indestrutível'));
        return [improvedBiology, patrioticShield];

        /**
        * Visitante
        * 
        * • Invulnerabilidade Alienígena: Força Aumentada 8, Voo 8, Imunidade 10 (Suporte Vital), Proteção 8 Impenetrável
        * • Super-Sentidos: Sentidos 7 (Visão Estendida, Penetra Cobertura, Visão Estendida, Visão Microscóptica).
        */
        case 2:
        // Invulnerabilidade Alienígena
        
        let alienPhysiqueEnhancedAbilities: EnhancedTrait = PowerBuilder.createEnhancedTrait('Habilidades Aumentadas', new TraitEnhancement(1001, 'Força', 8));
        let alienPhysiqueProtection: Power = PowerBuilder.createProtection('Proteção', 8);
        alienPhysiqueProtection.extras.push(ModFactory.createImpervious());
        
        let alienPhysique: MultiplePowers = PowerBuilder.createMultiplePowers('Fisiologia Alienígena',
        PowerBuilder.createFlight('Voo', 8),
        PowerBuilder.createImmunity('Suporte Vital', OptFactory.immunityLifeSupport()),
        alienPhysiqueEnhancedAbilities,
        alienPhysiqueProtection
        );
        
        //  SuperSentidos
        let superSenses: PowerOptions = PowerBuilder.createSenses('Super-Sentidos',
        OptFactory.sensesExtended('Visão'),
        OptFactory.sensesPenetratesCover('Visão'),
        OptFactory.sensesUltraHearing(),
        OptFactory.sensesMicroscopticVision()
        );
        
        return [alienPhysique, superSenses];
    }
}