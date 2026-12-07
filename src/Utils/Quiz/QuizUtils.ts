import { _CommonDescriptors } from "../../Database/Descriptors";
import Character from "../../Types/Character";
import { Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { QuizChoices } from "../../Types/QuizChoices";
import { findPowersByEffect, containsEffectOption } from "../FindInCharacter/FindPower";
import { IDSeed } from "../IDGenerator";
import { crimefighterFix, makeCrimefighter } from "./Crimefighter";
import { energyControllerFix, makeEnergyController } from "./EnergyController";
import { gadgeteerFix, makeGadgeteer } from "./Gadgeteer";
import { makeMystic, mysticFix } from "./Mystic";
import { makeParagon, paragonFix } from "./Paragon";
import { makePowerhouse, powerhouseFix } from "./Powerhouse";
import { makePrimal, primalFix } from "./Primal";
import { makeSpeedster, speedsterFix } from "./Speedster";

export function makeQuizCharacter(choices: QuizChoices, character: Character): Character {
    let archetype: Number = choices.archetype;
    switch(archetype) {
        default: return character;
        case 0: return makeCrimefighter(choices, character);
        case 1: return makeEnergyController(choices, character);
        case 2: return makeGadgeteer(choices, character);
        case 3: return makePrimal(choices, character);
        case 4: return makeMystic(choices, character);
        case 5: return makeParagon(choices, character);
        case 6: return makePowerhouse(choices, character);
        case 7: return makeSpeedster(choices, character);
    }
}

export function fixQuizCharacter(character: Character, archetype: number, powerKit: number): Character {
    switch(archetype){
        default: return character;
        // Crimefighter
        case 0: return crimefighterFix(character, powerKit);
        case 1: return energyControllerFix(character, powerKit);
        case 2: return gadgeteerFix(character, powerKit);
        case 3: return primalFix(character, powerKit);
        case 4: return mysticFix(character, powerKit);
        case 5: return paragonFix(character, powerKit);
        case 6: return powerhouseFix(character, powerKit);
        case 7: return speedsterFix(character, powerKit);
    }
}

export function addDescriptorsEnergyController(descriptor: string, powers: Power[]) {
    if(descriptor.length === 0) {
        let randomNum: number = Math.floor(Math.random() * _CommonDescriptors.length) + 1;
        descriptor = _CommonDescriptors[randomNum];
    }

    let powerImmunities: PowerOptions[] = findPowersByEffect(5020, powers, false) as PowerOptions[];
    let energyImmunity: (PowerOptions|undefined);

    for(let immunities of powerImmunities) {
        if(containsEffectOption(immunities, 502005)) {
            energyImmunity = immunities;
        }
    }

    if(energyImmunity) energyImmunity.powerOptions[0].traitText = descriptor;

    // Arranjo de Poderes
    let arrayPowers: PowerArray = (findPowersByEffect(5042, powers, false) as PowerArray[])[0];
    for(let power of arrayPowers.alternateEffects) {
        power.descriptors = [{id: IDSeed(), text: descriptor}];
    }
    
}

export function quizCharName(choices: QuizChoices): string {

    switch(choices.archetype) {
        default: return 'Personagem sem nome';
        // Combatente do Crime
        case 0: 
            switch(choices.powerKit) {
                default: return 'Combatente do Crime';
                case 0: return 'Combatente do Crime Arqueiro';
                case 1: return 'Combatente do Crime Detetive';
                case 2: return 'Combatente do Crime Artista Marcial';
            }
        // Controlador de Energia
        case 1: 
            switch(choices.powerKit) {
                default: return 'Controlador de Energia';
                case 0: return "Controlador de Energia Avatar";
                case 1: return "Controlador de Energia Destruidor";
                case 2: return "Controlador de Energia Elementalista";
            }
        // Engenhoqueiro
        case 2: 
            switch(choices.powerKit) {
                default: return 'Engenhoqueiro';
                case 0: return "Engenhoqueiro Portador do Artefato";
                case 1: return "Engenhoqueiro Bugigangas";
                case 2: return "Engenhoqueiro Traje de Batalha";
            }
        // Feral
        case 3: 
            switch(choices.powerKit) {
                default: return 'Feral';
                case 0: return "Feral Aracnídeo";
                case 1: return "Feral Carnívoro";
                case 2: return "Feral Rapino";
            }
        // Místico
        case 4: 
            switch(choices.powerKit) {
                default: return 'Místico';
                case 0: return "Místico Psíquico";
                case 1: return "Místico Feiticeiro";
                case 2: return "Místico Hospedeiro";
            }
        // Original
        case 5: 
            switch(choices.powerKit) {
                default: return 'Original';
                case 0: return "Original Campeão";
                case 1: return "Original Patriota";
                case 2: return "Original Visitante";
            }
        // Titânico
        case 6: 
            switch(choices.powerKit) {
                default: return 'Titânico';
                case 0: return "Titânico Tijolão";
                case 1: return "Titânico Constructo";
                case 2: return "Titânico Metamorfo";
            }
        // Velocista
        case 7: 
            switch(choices.powerKit) {
                default: return 'Velocista';
                case 0: return "Velocista Corsel";
                case 1: return "Velocista Cronomancer";
                case 2: return "Velocista Elementalista";
            }
    }
}