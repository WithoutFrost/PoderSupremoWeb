import Character from "../../Types/Character";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { EffectOption } from "../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { CombatSkill, ExpertiseSkill, Skill } from "../../Types/CharactersTraits/Skill";
import { QuizChoices } from "../../Types/QuizChoices";
import { CharacterManager } from "../Builders-Factories/CharacterManager";
import * as CharacterBuilder from "../Builders-Factories/CharacterBuilder";
import * as PowerBuilder from "../Builders-Factories/PowerBuilder";
import * as ModFactory from "../Builders-Factories/ModifiersFactory";
import { findBiggest, typeOfPower } from "../TraitRendering/PowerRendering";
import { typeOfSkill } from "../TraitRendering/TraitsRendering";

var _CrimeFighterManager: CharacterManager;

export function makeCrimefighter(choices: QuizChoices, character: Character): Character {

    _CrimeFighterManager = new CharacterManager(character);

    let ability: number = choices.abilities;
    let skills: number[] = choices.skills;
    let advantages: number[] = choices.advantages;
    let powerKit: number = choices.powerKit;

    // Base: For 3, Vig 3, Agi 4, Des 4, Lut 8, Int 4, Pro 2, Pre 1.
    _CrimeFighterManager.setAbilities([3, 3, 4, 4, 8, 3, 2, 1]);

    // Base Defesas: Def 8, Apa 5, Fort 4, Von 8
    _CrimeFighterManager.setDefenses([8, 5, 4, 8]);

    switch(ability) {
        default: break;
        // Esperto (Agi +1, Des +1, Int +3)
        case 0: 
            // Agilidade +1
            _CrimeFighterManager.addAgility(1);
            // Destreza +1
            _CrimeFighterManager.addDexterity(1);
            // Intelecto +3
            _CrimeFighterManager.addIntellect(3);
        break;
        // Rígido (For +1, Agi +1, Des +1, Pre +2)
        case 1: 
            // Força +1
            _CrimeFighterManager.addStrength(1);
            // Agilidade +1
            _CrimeFighterManager.addAgility(1);
            // Destreza +1
            _CrimeFighterManager.addDexterity(1);
            // Presença +2
            _CrimeFighterManager.addPresense(2);
        break;
        // Observador (For +1, Int +1, Pro +2, Pre +1)
        case 2: 
            // Força +1
            _CrimeFighterManager.addStrength(1);
            // Intelecto +1
            _CrimeFighterManager.addIntellect(1);
            // Prontidão +2
            _CrimeFighterManager.addAwareness(2);
            // Presença +1
            _CrimeFighterManager.addPresense(1);
        break;
    }

    // 0- Acrobacias
    // 1- Atletismo
    // 2- Enganação
    // 3- Furtividade
    _CrimeFighterManager.setSkill('FURT', 4);
    // 4- Intimidação
    // 5- Intuição
    // 6- Investigação
    // 7- Percepção
    // 8- Persuasão
    // 9- Prestidigitação
    // 10- Tecnologia
    // 11- Tratamento
    // 12- Veículos

    // Especialidade
    let streetwise: ExpertiseSkill = CharacterBuilder.createExpertiseSkill(0, "Manha das Ruas");
    let streetSkill: (Skill | undefined);
    let expertiseList: ExpertiseSkill[] = [];

    for(let skill of skills) {
        switch(skill) {
            default: break;
            // Acadêmico (Percepção 8, Tecnologia 8, Tratamento 4)
            case 0: 
                // 7- Percepção
                _CrimeFighterManager.addToSkill('PERC', 8);
                // 10- Tecnologia
                _CrimeFighterManager.addToSkill('TECN', 8);
                // 11- Tratamento
                _CrimeFighterManager.addToSkill('TRAT', 4);
            break;
            // Atlético (Acrobacias 8, Atletismo 6, Intimidação 6)
            case 1: 
                // 0- Acrobacias
                _CrimeFighterManager.addToSkill('ACRO', 8);
                // 1- Atletismo
                _CrimeFighterManager.addToSkill('ATLE', 6);
                // 4- Intimidação
                _CrimeFighterManager.addToSkill('INTI', 6);
            break;
            // Barra Pesada (Especialidade [Manha das Ruas] 6, Intimidação 8, Veículos 6)
            case 2: 
                // Vejo se tem a Perícia. Se não, 
                expertiseList = character.extraSkills.filter(elem => typeOfSkill(elem) === 1) as ExpertiseSkill[];
                streetSkill = expertiseList.find(elem => elem.trait === "Manha das Ruas");
                if(streetSkill === undefined) {
                    streetwise.rank += 6;
                    character.extraSkills.push(streetwise);
                }
                else streetSkill.rank += 6;
                // 4- Intimidação
                _CrimeFighterManager.addToSkill('INTI', 8);
                // 12- Veículos
                _CrimeFighterManager.addToSkill('VEIC', 6);
            break;
            // Empresário (Especialidade [Negócios] 8, Intimidação 4, Persuasão 8)
            case 3: 
                // Especialidade
                character.extraSkills.push(CharacterBuilder.createExpertiseSkill(8, 'Negócios'));
                // 4- Intimidação
                _CrimeFighterManager.addToSkill('INTI', 4);
                // 8- Persuasão
                _CrimeFighterManager.addToSkill('PERS', 8);
            break;
            // Investigador (Especialidade 4 [Manha das Ruas], Intuição 5, Investigação 6, Percepção 5)
            case 4: 
                // Vejo se tem a Perícia. Se não, 
                expertiseList = character.extraSkills.filter(elem => typeOfSkill(elem) === 1) as ExpertiseSkill[];
                streetSkill = expertiseList.find(elem => elem.trait === "Manha das Ruas");
                if(streetSkill === undefined) {
                    streetwise.rank += 4;
                    character.extraSkills.push(streetwise);
                }
                else streetwise.rank += 4;
                // 5- Intuição
                _CrimeFighterManager.addToSkill('INTU', 5);
                // 6- Investigação
                _CrimeFighterManager.addToSkill('INVE', 6);
                // 7- Percepção
                _CrimeFighterManager.addToSkill('PERC', 5);
            break;
            // Ladrão (Enganação 6, Furtividade 8, Prestidigitação 6)
            case 5: 
                // 2- Enganação
                _CrimeFighterManager.addToSkill('ENGA', 6);
                // 3- Furtividade
                _CrimeFighterManager.addToSkill('FURT', 8);
                // 9- Prestidigitação
                _CrimeFighterManager.addToSkill('PRES', 6);
            break;
        }
    }

    /** 
     * Ataque Poderoso
     * Ataque À Distância 7
     * Bem Informado
     * Faz Tudo
     * Iniciativa Aprimorada
     * Rolamento Defensivo 4
     */
    // Ataque À Distância
    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4011, 7)!);

    // Rolamento Defensivo
    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4083, 4)!);
    
    // Ataque Poderoso
    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4019)!);
    // Bem Informado
    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4027)!);
    // Faz Tudo
    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4056)!);
    // Iniciativa Aprimorada
    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4061)!);

    let extraAdvs: number[] = [];
    // Se eu for Artista Marcial, ponho mais duas palavras.
    if(powerKit === 2){
        do { 
            extraAdvs = [];
            while(extraAdvs.length < 2) extraAdvs.push(Math.floor(Math.random() * 6));
        } while(advantages.some(elem => extraAdvs.includes(elem)));
        advantages = advantages.concat(extraAdvs);
    }

    appendAdvantages(character, advantages);
    
    return crimefighterFix(character, powerKit);
}

export function crimefighterFix(character: Character, powerKit: number): Character {
    
    // Base: Combate Corpo-a-corpo 6 (Desarmado ou Arma), Furtividade 4
    let closeCombatSk: CombatSkill = CharacterBuilder.createCloseCombat(6);

    switch(powerKit){
        default: return character;
        // Arqueiro
        case 0: 
            character.powers = crimefighterPowers(powerKit);
            // Desarmado
            closeCombatSk.name += ": Desarmardo";
            closeCombatSk.chosenAttacks.list = [0];
            _CrimeFighterManager.addExtraSkill(closeCombatSk);

            let rangedArrow: CombatSkill = CharacterBuilder.createRangedCombat(4);
            let arrowQuiverArray = character.powers.find(elem => elem.effectID === 5042);
            if(arrowQuiverArray === undefined) return character;
            
            rangedArrow.chosenAttacks.list = [arrowQuiverArray.id];
            rangedArrow.name += `: ${arrowQuiverArray.name}`;
            character.extraSkills.push(rangedArrow);
        return character;
        // Detetive
        case 1: 
            // 3- Furtividade +2
            _CrimeFighterManager.addToSkill('FURT', 2);
            // 5- Intuição +4
            _CrimeFighterManager.addToSkill('INTU', 4);
            // 6- Investigação +4
            _CrimeFighterManager.addToSkill('INVE', 4);
            // Poderes
            character.powers = crimefighterPowers(powerKit);

            // Bônus Corpo-a-corpo para Fighting Staff
            let utilityPowers = character.powers.find(elem => elem.effectID === 5042);
            if(utilityPowers === undefined) return character;
            let fightingStaff: Damage = utilityPowers.alternateEffects.find(
                elem => typeOfPower(elem.effectID) === Damage 
                && elem.rangeID === 1)! as Damage;
            closeCombatSk.name += `: ${fightingStaff.name}`;
            closeCombatSk.chosenAttacks.list = [fightingStaff.id];
            character.extraSkills.push(closeCombatSk);

        return character;
        // Artista Marcial
        case 2: 
            // Em vez de três palavras extras, fiz só duas.
            // Adicionando Ataque Dominó
            _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4017)!);

            // Adicionando Oponente Favorito
            let favoredOponent: Advantage = CharacterBuilder.createAdvantage(4072, 1, 'Capangas Humanos')!;
            character.advantages.push(favoredOponent);

            // Tolerância Maior
            _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4088)!);

            // Poderes
            character.powers = crimefighterPowers(powerKit);

            // Combate Corpo-a-corpo de Punho de Ferro
            let ironPunch: Damage = character.powers.find(elem => typeOfPower(elem.effectID) === Damage)! as Damage;
            
            closeCombatSk.name += `: ${ironPunch.name}`;
            closeCombatSk.chosenAttacks.list = [ironPunch.id];
            character.extraSkills.push(closeCombatSk);
        return character;
    }
}

function crimefighterPowers(powerKit: number): Power[] {
    let biggest: (Power | undefined);

    switch(powerKit){
        default: return [];
        /**
         * ARQUEIRO
         * Perícias: Adicione Combate À Distância (Arco) 4.
         * 
         * → ARCO & FLECHAS ESPECIAIS (Arranjo, Removível)
         * • Flecha: Rajada 5.
         * • Flecha de Armadilha: Armadilha 3.
         * • Flecha Explosiva: Rajada 3, Área Explosão.
         * • Flecha de Luz: Pasmar 3, Área Explosão; Resistido por Fortitude.
         * • Flecha de Corda: Movimento 2 (Balançar-se, Queda Suave).
         * 
         */
        // Criar o Poder primeiro antes de por na Perícia
        case 0: 
            // Arranjo Removível
            let arrowQuiver: PowerArray = PowerBuilder.createArray('Arco e Flechas') as PowerArray;
            arrowQuiver.removable = 1;

            //      Flecha: Rajada 5.
            let blast: Damage = PowerBuilder.createDamage('Flecha Perfurante', 2, 4);

            //      Flecha de Armadilha: Armadilha 3.
            let snare: Affliction = PowerBuilder.createAffliction('Flecha Armadilha', 2, 3, 'Esquiva', 'Dano ou Prestidigitação', 'Impedido e Vulnerável', 'Indefeso e Imobilizado');
            //                À Distância - Condição Extra - Cumulativo
            snare.extras = [...snare.extras, ModFactory.createExtraCondition(), ModFactory.createCumulative()];
            snare.flaws = [ModFactory.createLimitedDegree()];

            // Flecha Explosiva: Rajada 3, Área Explosão.
            let explosiveBlast: Damage = PowerBuilder.createDamage('Flecha Explosiva', 2, 3);
            explosiveBlast.extras = [...explosiveBlast.extras, ModFactory.createArea(1, 'Explosão')];
            
            // Flecha de Luz: Pasmar 3, Área Explosão; Resistido por Fortitude.
            let dazzle: Affliction = PowerBuilder.createAffliction('Flecha de Luz', 2, 3, 'Fortitude', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
            dazzle.name = "Flecha de Luz";
            //                À Distância       Área        Cumulativo
            dazzle.extras = [...dazzle.extras, ModFactory.createArea(1, 'Explosão'), ModFactory.createCumulative()];
            dazzle.flaws = [ModFactory.createLimited(1, 'Limitado a Visão')];

            // Flecha de Corda: Movimento 2 (Balançar-se, Queda Suave).
            let ropeArrow: PowerOptions = PowerBuilder.createMovement('Flecha de Corda');
            //                          Balançar-se 502703         Queda Suave 502708
            ropeArrow.powerOptions = [PowerBuilder.createEffectOption(502703), PowerBuilder.createEffectOption(502708)];

            arrowQuiver.alternateEffects.push(blast, snare, explosiveBlast, dazzle, ropeArrow);

            for(let power of arrowQuiver.alternateEffects) {
                power.isActive = false;
                power.isAlternateEffect = true;
            }
            biggest = findBiggest(arrowQuiver)!;
            biggest.isActive = true;
            
        return [arrowQuiver];
        /**
         * DETETIVE
         * • Perícias: Adicione Furtividade 4, Investigação 4 e Intuição 4.
         * 
         * → Cinto de Utilidades (Arranjo, Removível)
         * • Bastão: Dano 2, baseado em Força.
         * • Arma de Gancho: Movimento 2 (Balançar-se, Queda Suave)
         * • Granadas de Fumaça: Camuflagem 2 (Visual, Ataque, Área Explosão).
         * • Shurikens: Rajada 1, baseado em Força.
         * 
        **/
        case 1: 
            // Arranjo Removível
            let utilityBelt: PowerArray = PowerBuilder.createArray('Cinto de Utilidades');
            utilityBelt.removable = 1;

            //      Bastão
            let fightingStaff: Damage = PowerBuilder.createDamage('Bastão de Combate', 1, 2, true);

            //      Arma de Gancho: Movimento 2 (Balançar-se, Queda Suave).
            let grapplingGun: PowerOptions = PowerBuilder.createMovement('Arma de Gancho');
            //                          Balançar-se 502703         Queda Suave 502708
            grapplingGun.powerOptions = [PowerBuilder.createEffectOption(502703), PowerBuilder.createEffectOption(502708)];

            // Granada de Fumaça
            let smokeBombs: PowerOptions = PowerBuilder.createConcealment('Granada de Fumaça');
            //                          Visual (Um Sentid) 500407
            let visualEffectOption: EffectOption = PowerBuilder.createEffectOption(500407, 'Visão Normal');
            smokeBombs.powerOptions = [visualEffectOption];
            
            let attackMod: Modifier = ModFactory.createAttack('Esquiva');
            smokeBombs.extras = [attackMod, ModFactory.createArea(1, 'Explosão')];

            // Shuriken
            let shuriken: Damage = PowerBuilder.createDamage('Shuriken', 2, 2);

            utilityBelt.alternateEffects = [fightingStaff, grapplingGun, smokeBombs, shuriken];

            for(let power of utilityBelt.alternateEffects) {
                power.isActive = false;
                power.isAlternateEffect = true;
            }
            biggest = findBiggest(utilityBelt)!;
            biggest.isActive = true;
            
        return [utilityBelt];
        /**
         * ARTISTA MARCIAL
         * 
         * É para escolher três palavras adicioneis.
         * Tirei o Indomável das Vantagens, então posso por aqui uma.
         * Ataque Dominó e Oponente Favorito (Capangas Humanos).
         * Melhor revisar o Quick Generator Guide para outras opções.
         * 
         * Punho de Ferro: Dano 2, baseado em Força
         * Perfeição Física: Salto 2 (8 metros), Velocidade 1.
         * Vontade Inquebrável: Vontade Aumentada 2.
         * 
        **/
        case 2: 
            // Punho de Ferro
            let ironPunch: Damage = PowerBuilder.createDamage('Punho de Ferro', 2, 1, true);
            ironPunch.flats = [ModFactory.createDangerous()];

            // Perfeição Física
            let physicalPerfection: MultiplePowers = PowerBuilder.createMultiplePowers('Perfeição Física');
            
            //      Salto
            let leap = PowerBuilder.createLeaping('Salto', 2);

            //                                  Velocidade
            physicalPerfection.powers = [leap, PowerBuilder.createSpeed()];

        return [ironPunch, physicalPerfection];
    }
}

function appendAdvantages(character: Character, advantages: number[]) {
    for(let advantage of advantages) {
        switch(advantage) {
            default: break;
            // Cientista: Fascinar, Maestria em Perícia (Tecnologia)
            case 0: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4055, 1, 'Tecnologia')!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4055, 1, 'Enganação')!);
            break;
            // Confiante: Assustar, Tontear (Intimidação)
            case 1: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4010)!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4090)!);
            break;
            // Defensivo: Ataque Defensivo, Esquiva Fabulosa
            case 2: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4016)!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4052)!);
            break;
            // Focado: Ataque Acurado, Liderança
            case 3: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4012)!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4065)!);
            break;
            // Lembrete que jogarei o Implacável no Artista Marcial
            // Indomável: Esforço Supremo (Testes de Resistência), Sorte
            case 4: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4051, 1, 'Testes de Resistência')!);

                // Tenho sorte?
                if(character.advantages.findIndex(elem => elem.id === 4086) === -1) {
                    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4086)!);
                }
                else {
                    let luck = character.advantages.find(elem => elem.id === 4086)!;
                    luck.rank += 1;
                }
            break;
            // Rasteiro: De Pé, Evasão
            case 5: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4040)!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4054)!);
            break;
            // Sombra: Esconder-se a Plena Vista, Maestria em Perícia (Furtividade)
            case 6: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4049)!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4068, 1, 'Furtividade')!);
            break;
            // Sortudo: Bem Relacionado, Sorte
            case 7: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4028)!);
                // Tenho sorte?
                if(character.advantages.findIndex(elem => elem.id === 4086) === -1) {
                    _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4086)!);
                }
                else {
                    let luck = character.advantages.find(elem => elem.id === 4086)!;
                    luck.rank += 1;
                }
            break;
            // Trapaceiro: Armação, Finta Ágil
            case 8: 
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4028)!);
                _CrimeFighterManager.addAdvantage(CharacterBuilder.createAdvantage(4058)!);
            break;
        }
    }
}