import { Ability } from './CharactersTraits/Ability'
import Defense from './CharactersTraits/Defense'
import { Skill } from './CharactersTraits/Skill'
import { Advantage } from './CharactersTraits/Advantage'
import TextTrait from './CharactersTraits/TextTrait'
import { Power } from './CharactersTraits/Power'
import {Equipment} from './CharactersTraits/Equipment'
import {Complication} from './CharactersTraits/Complication'

import TraitError from './CharactersTraits/TraitError'

import { _Abilities } from '../Database/Abilities'
import _Defenses from '../Database/Defenses'
import { _Skills } from '../Database/Skills'
import { IDSeed, _PortControl } from '../Utils/IDGenerator'
import { Journal } from './CharactersTraits/Journal'
import { formatCharacter } from '../Utils/Export/PDF/Utils/FormatData'
import { MnMCharacterData } from '../Utils/Export/PDF/Utils/Types/CharacterDataTypes'

export type PersonalInfo = {
    heroicName: string,
    realName: string,
    gender: string,
    age: number,
    height: number,
    weight: number,
    hair: string,
    eyes: string,
    story: string,
    customInfoCC: number,
    customs?: CustomInfo[],
}

export type CustomInfo = { id: number, text: string }

export default class Character {
    id: number;
    name: string;
    playerName: string;

    powerLevel: number;
    pointsPerLevel: number;
    totalPoints: number;

    isPC: boolean;
    isMinion: boolean;
    isMorph: boolean;

    abilities: Ability[];
    defenses: Defense[];
    skills: Skill[];
    extraSkills: Skill[];
    advantages: Advantage[];
    languages: TextTrait[];
    powers: Power[];
    equipment: Equipment[];
    
    complications: Complication[];
    errors: TraitError[];

    personalInfo!: PersonalInfo;

    gallery: string[];
    journals: Journal[];

    exportData: MnMCharacterData;

    constructor(name = "Personagem", playerName = "", isPC = true, powerLevel = _PortControl.currentPowerLevel, pointsPerLevel = 15) {
        this.id = IDSeed();
        this.name = name;
        this.playerName = playerName;

        this.powerLevel = powerLevel;
        this.pointsPerLevel = pointsPerLevel;
        this.totalPoints = powerLevel * pointsPerLevel;
        
        this.isPC = isPC;
        this.isMinion = false;
        this.isMorph = false;

        this.abilities = [ 
            // Força
            {..._Abilities[0]},
            // Vigor
            {..._Abilities[1]},
            // Agilidade
            {..._Abilities[2]},
            // Destreza
            {..._Abilities[3]},
            // Luta
            {..._Abilities[4]},
            // Intelecto
            {..._Abilities[5]},
            // Prontidão
            {..._Abilities[6]},
            // Presença
            {..._Abilities[7]}
        ];

        this.defenses  = [
            // Esquiva
            {..._Defenses[0]},
            // Aparar
            {..._Defenses[1]},
            // Resistência
            {..._Defenses[2]},
            // Fortitude
            {..._Defenses[3]},
            // Vontade
            {..._Defenses[4]}
        ];

        this.skills = [
            {..._Skills[0]},
            {..._Skills[1]},
            {..._Skills[2]},
            {..._Skills[3]},
            {..._Skills[4]},
            {..._Skills[5]},
            {..._Skills[6]},
            {..._Skills[7]},
            {..._Skills[8]},
            {..._Skills[9]},
            {..._Skills[10]},
            {..._Skills[11]},
            {..._Skills[12]},
        ];

        this.extraSkills = [];

        this.advantages = [];
        this.languages = [{id: IDSeed(), text: "Língua Nativa" }];
        this.equipment = [];

        this.powers = [];

        this.complications = [];
        this.errors = [];

        this.personalInfo = {
            heroicName: this.name,
            realName: "",
            gender: "",
            age: 25,
            height: 170,
            weight: 70,
            hair: "",
            eyes: "",
            story: "",
            customInfoCC: 0,
            customs: [],
        }
        
        this.gallery = [""];
        this.journals = [];
        this.exportData = formatCharacter(this);
    }
}