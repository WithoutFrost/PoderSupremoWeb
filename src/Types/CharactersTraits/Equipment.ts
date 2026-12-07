import { ReactElement } from "react";
import { IDSeed } from "../../Utils/IDGenerator";
import Feat, { ListedFeat } from "./Feature";
import { Power } from "./Power";
import Trait from "./Trait";


type ListedEquipment = {
    id: number,
    name: string,
    description: string,
    cost: number,
    descriptionElement?: ReactElement
}

class EquipFeature extends Feat {

    constructor(feature: ListedFeat){
        super(feature);
        this.instanceID = IDSeed();
    }
}

class Equipment extends Trait {
    cost: number;
    instanceID!: number;

    constructor(equip: ListedEquipment){
        super(equip.id, equip.name);
        this.id = equip.id;
        this.name = equip.name;
        this.description = equip.description;
        this.cost = equip.cost;
        this.instanceID = IDSeed();
    }
}

class PowerEquipment extends Equipment {
    isActive: boolean;
    power: Power;
    standard: boolean;

    constructor(equip: ListedEquipment, power: Power, standard: boolean = false) {
        super(equip);
        this.isActive = true;
        this.standard = standard;
        this.power = power;
    }
}

// Equip Array
// Equip Container

class Vehicle extends Equipment {

    sizeID: number;
    strength: number;
    defense: number;
    toughness: number;
    features: EquipFeature[];
    rooms: EquipFeature[];
    powers: Power[];

    constructor(equip: ListedEquipment){
        super(equip);
        this.sizeID = 0;
        this.strength = 0;
        this.defense = 0;
        this.toughness = 5;
        this.powers = [];
        this.features = [];
        this.rooms = [];
    }
}

class Headquarter extends Equipment {    
    sizeID: number;
    toughness: number;
    features: EquipFeature[];
    rooms: EquipFeature[];
    powers: Power[];

    constructor(equip: ListedEquipment){
        super(equip);
        this.sizeID = 0;
        this.toughness = 6;
        this.powers = [];
        this.features = [];
        this.rooms = [];
    }
}

class MultipleEquipments extends Equipment {
	equipments: Equipment[];

	constructor(equip: ListedEquipment){
		super(equip);
		this.equipments = [];
	}
}

class EquipArray extends Equipment {

    equipments: Equipment[];
	autoBasePowerAjust!: boolean;
	autoRankAjust!: boolean;

	constructor(equip: ListedEquipment){
		super(equip);
		this.equipments = [];
		this.autoRankAjust 		= false;
		this.autoBasePowerAjust = true;
	}
}

export type {ListedEquipment};
export {
    Equipment,    
    EquipFeature,
    PowerEquipment,
    Vehicle,
    Headquarter,
    EquipArray,
    MultipleEquipments,
};