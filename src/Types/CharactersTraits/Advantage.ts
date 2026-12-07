import { IDSeed } from "../../Utils/IDGenerator";
import Character from "../Character";
import ChosenAttacks from "./ChosenAttacks";
import Feat, { ListedFeat } from "./Feature";

class Advantage extends Feat {
    constructor(advantage: ListedFeat) {
        super(advantage);
        this.instanceID = IDSeed();
    }
}

class ImprovedCritical extends Advantage {
    chosenAttacks: ChosenAttacks;
 
    constructor(improvedCritical: ListedFeat) {
        super(improvedCritical);
        this.chosenAttacks = new ChosenAttacks(this.instanceID);
    }
}

class MinionSideKick extends Advantage {
    character: Character;
 
    constructor(minionAdv: ListedFeat) {
        super(minionAdv);
        this.character = new Character();
        this.character.isMinion = true;
    }
}

export { Advantage, ImprovedCritical, MinionSideKick }