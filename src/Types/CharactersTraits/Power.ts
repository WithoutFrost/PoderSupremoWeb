import { Effect } from "./Effect";
import { Advantage } from "./Advantage";
import TraitEnhancement from "./TraitEnhancement";
import { Modifier } from "./Modifier";
import Character from "../Character";
import Trait from "./Trait";
import { IDSeed, _PortControl } from "../../Utils/IDGenerator";
import TextTrait from "./TextTrait";
import { effectNameFilter } from "../../Utils/StringUtils";
import { EffectOption } from "./EffectOption";
import { ReactElement } from "react";

export type ListedPower = {
	id: number;
	name: string;
	effectID: number;
	costPerRank: string;
	descriptionElement?: ReactElement;
}

class Power extends Trait {
	effectID: number;
	baseCost: number;
    maxRank: number;
	resistedBy: string;
	affectedTrait: string;
	descriptors: TextTrait[];

	isActive: boolean;

	typeID: number;
	actionID: number;
	rangeID: number;
	durationID: number;

	// Modificadores
	extras: Modifier[];
	flaws: Modifier[];
	flats: Modifier[];
	alternateEffects: Power[];
	removable: number;

	extraEfforts: Power[];
	enhancedAdvantages: Advantage[];

	isAlternateEffect: boolean;
	isDynamicEffect: boolean;

    constructor(effect: Effect){
		super(IDSeed(), effect.name);
        this.effectID   	= effect.id;
        this.baseCost   	= effect.baseCost;
        this.rank   		= effect.rank;
        this.typeID     	= effect.type;
        this.actionID   	= effect.action;
        this.rangeID    	= effect.range;
        this.durationID 	= effect.duration;
        this.maxRank    	= effect.maxRank;
		this.resistedBy		= effect.resistedBy;
		this.affectedTrait	= effect.affectedTrait;

        this.extras = [];
        this.flaws  = [];
        this.flats  = [];
		this.alternateEffects = [];
		
		this.extraEfforts = [];
		this.enhancedAdvantages = [];
		
		this.isAlternateEffect = false;
		this.isDynamicEffect = false;

        this.name 			= effectNameFilter(effect.name);
		this.removable		= 0;
		this.isActive 		= true;
		this.descriptors 	= [];
    }	
}

// ID: 5049.
class EnhancedExtra extends Power {}

/**
 * Camuflagem 5004
 * Compreender 5007
 * Controle de Sorte 5009
 * Imunidade 5020
 * Movimento 5027
 * Sentidos 5035
 */
class PowerOptions extends Power {
	powerOptions!: EffectOption[];

	constructor(effect: Effect){
		super(effect);
		this.powerOptions 	= [];
	}
}

// ID: 5003.
class Damage extends Power {
	strengthBased: boolean;
	strengthRanks!: number;

	constructor(effect: Effect, strengthBased = false){
		super(effect);
		this.strengthBased = strengthBased;
		this.strengthRanks = 0;
	}
}

// ID: 5047.
class StrengthEffect extends Power {
	unboundedStrength: boolean;
	strengthRanks: number;

	constructor(effect: Effect, unboundedStrength = false){
		super(effect);
		this.unboundedStrength = unboundedStrength;
		this.strengthRanks = 0;
	}

}

// ID: 5001
class Affliction extends Power {
	conditions: {
		firstDegree: string,
		secondDegree: string,
		thirdDegree: string,
	};
	overcomedBy: string;

	constructor(effect: Effect){
		super(effect);
		this.conditions = {
			firstDegree: "",
			secondDegree: "",
			thirdDegree: "",
		}
		this.overcomedBy = "";
	}
}

// ID: 5006
class EnhancedTrait extends Power {
	enhancedTraits: TraitEnhancement[];

	constructor(effect: Effect){
		super(effect);

		this.enhancedTraits 	= [];
	}
}

// Dispositivo 5043, Efeitos Ligados 5045, Múltiplos Efeitos 5046, Forma Alternativa 5048.
class MultiplePowers extends Power {
	powers: Power[];
	activationNumber: number;

	constructor(effect: Effect){
		super(effect);
		this.powers = [];
		this.activationNumber = 0;
	}
}

// ID: 5042
class PowerArray extends Power {

	autoBasePowerAjust!: boolean;
	autoRankAjust!: boolean;

	constructor(effect: Effect){
		super(effect);
		this.autoRankAjust 		= false;
		this.autoBasePowerAjust = true;
	}
}

// ID: 5038
class Variable extends Power {
	powers: Power[];

	constructor(effect: Effect){
		super(effect);
		this.powers = [];
	}
}

// ID: 5022
class Summon extends Power {
	summons: Character[];

	constructor(effect: Effect){
		super(effect);
		this.summons = [];
		let firstMinion = new Character(`Invocação nº 1`);
        firstMinion.powerLevel = _PortControl.currentPowerLevel;
        firstMinion.isMinion = true;
        firstMinion.totalPoints = (this.rank * 15);
        this.summons.push(firstMinion);
	}
}

// ID: 5025.
class Morph extends Power {
	powerLevel: number;
	characters: Character[];

	constructor(effect: Effect){
		super(effect);
		this.characters = [];
		this.powerLevel = _PortControl.currentPowerLevel;
	}
}

export {
	Power,
	PowerOptions,
	Affliction, 
	Damage, 
	EnhancedTrait, 
	TraitEnhancement, 
	MultiplePowers, 
	PowerArray, 
	Variable, 
	Summon,
	Morph,
	StrengthEffect,
	EnhancedExtra,
};