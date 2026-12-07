import { IDSeed } from "../Utils/IDGenerator";
import Character from "./Character";
import { Power } from "./CharactersTraits/Power";

export default class Portfolio {
    id: number;
    portName: string;
    characters: Character[];
    copiedPower: (Power|undefined);

    constructor() {
        this.id = IDSeed();
        this.portName = 'Personagem sem nome';
        this.characters = [];
        this.characters.push(new Character('Personagem nº 1'));
        this.copiedPower = undefined;
    }
}