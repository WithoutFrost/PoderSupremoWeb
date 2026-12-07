import ChosenAttacks from './ChosenAttacks';
import Trait from './Trait';

class Skill extends Trait {

    constructor(id: number, name : string){
        super(id, name);
        this.rank = 0;
    }
}

class ExpertiseSkill extends Skill{
    trait: string;
    abilityID: number;

    constructor(id: number, name: string, abilityID: number = 1006){
        super(id, name);
        this.id = id;
        this.trait = "";
        this.abilityID = abilityID;
    }
}

class CombatSkill extends Skill{
    chosenAttacks: ChosenAttacks;
    isRanged: boolean;

    constructor(id: number, name: string, isRanged: boolean){
        super(id, name);
        this.id = id;
        this.chosenAttacks = new ChosenAttacks(id);
        this.isRanged = isRanged;
    }
}

export {Skill, ExpertiseSkill, CombatSkill}