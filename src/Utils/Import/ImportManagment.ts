import Character from "../../Types/Character";
import { Equipment, Headquarter, Vehicle } from "../../Types/CharactersTraits/Equipment";
import { EnhancedTrait, Power } from "../../Types/CharactersTraits/Power";
import Trait from "../../Types/CharactersTraits/Trait";
import Portfolio from "../../Types/Portfolio";
import { formatCharacter } from "../Export/PDF/Utils/FormatData";
import { findMetamorphs, findPowersByEffect, findSummons } from "../FindInCharacter/FindPower";
import { findExtraCharacters, getAllMinionsSidekicks } from "../FindInCharacter/FindTrait";
import { typeOfEquip } from "../TraitRendering/EquipmentRendering";
import { sortTraitList } from "../TraitRendering/TraitsRendering";

/**
 * Importa Portfólio a partir de uma string JSON.
 * @param {string} jsonText - Texto JSON.
 * @returns {Portfolio} - Portfólio carregado.
*/
export function importPortFromJSON(jsonText: string): Portfolio {
    let port: Portfolio = JSON.parse(jsonText);
    let extraCharacters: Character[] = [];
    
    // 1.11.1: Tipo de Personage para ser adicionado no ExportData
    let charType: number = -1;

    for(let character of port.characters) {

        extraCharacters = findExtraCharacters(character);

        let minions: number[] = getAllMinionsSidekicks(character, true).map(elem => elem.id);
        let sideKicks: number[] = getAllMinionsSidekicks(character, false).map(elem => elem.id);
        let summons: number[] = findSummons(character).map(elem => elem.id);
        let metamorphs: number[] = findMetamorphs(character).map(elem => elem.id);
        
        // 1.10.4 : EnhancedTrait agora tem o nome da característica aumentada
        fixEnhancedTrait(character.powers, character);

        // 1.11.0: Export Data
        character.exportData = formatCharacter(character);
        
        for(let extraChar of extraCharacters) {
            // 1.9.8 - Característica de Equipamentos, Secreto, é graduado.
            fixSecretFeature(extraChar.equipment);

            // 1.10.4 : EnhancedTrait agora tem o nome da característica aumentada
            fixEnhancedTrait(extraChar.powers, extraChar);

            // 1.11.0: Export Data
            // 1.11.3: Personagem pai (Invocações capangas e afins)
            if(!extraChar.exportData) {
                // 1.11.2: Tipo de Personage para ser adicionado no ExportData
                if(minions.includes(extraChar.id)) charType = 1;
                else if(sideKicks.includes(extraChar.id)) charType = 2;
                else if(summons.includes(extraChar.id)) charType = 3;
                else if(metamorphs.includes(extraChar.id)) charType = 4;
                else charType = 0;

                extraChar.exportData = formatCharacter(extraChar, charType, character.name);
            }
        }

    }

    return port;
}

// 1.9.8 - Característica de Equipamentos, Secreto, é graduado.
function fixSecretFeature(equipment: Equipment[]): void {
    for(let equip of equipment) {
        if(typeOfEquip(equip) === Vehicle || typeOfEquip(equip) === Headquarter) {
            for(let feature of (equip as Headquarter).rooms) {
                if(feature.id === 7028 && !feature.ranked) feature.ranked = true;
            }
        }
    }
}

function fixEnhancedTrait(powers: Power[], character: Character): void {
    let enhancedTraitPowers: EnhancedTrait[] = findPowersByEffect(5006, powers, false) as EnhancedTrait[];
    let traitList: any[] = sortTraitList((character.abilities as Trait[]).concat(
        character.defenses as Trait[],
        character.skills as Trait[], 
        character.extraSkills as Trait[]
    ));

    let traitID: number;
    let foundTrait: (Trait | undefined);
    for(let traitEnhanced of enhancedTraitPowers) {
        for(let enhancedTrait of traitEnhanced.enhancedTraits) {
            traitID = enhancedTrait.affectedTraitID;
            foundTrait = traitList.find(elem => elem.id === traitID);
            enhancedTrait.traitName = (foundTrait) ? foundTrait.name : 'Não encontrado';
        }
    }
}