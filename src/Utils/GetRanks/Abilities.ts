import Character from "../../Types/Character";
import { Ability } from "../../Types/CharactersTraits/Ability";

export function findAbilityByID(id: number, character: Character): (Ability|undefined) {
    return character.abilities.find(elem => elem.id === id);
}