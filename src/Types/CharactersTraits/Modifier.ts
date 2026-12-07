import { ReactElement } from "react";
import { IDSeed } from "../../Utils/IDGenerator";
import Trait from "./Trait";

/**
 * Modificadores com Instance ID
 */
export const instanceModifiers: number[] = [
    // Personalizados (+0, +1 grad., +1 Fixo, -1 grad. -1 Fixo)
    10123, 10028, 10029, 11019, 11020, 
    // Característica, Peculiaridade, Limitado
    10013, 11016, 11014
];

type ListedModifier = {
    id:             number,
    name:           string,
    extra:          boolean,
    flat:           boolean,
    ranked:         boolean,
    rank:           number,
    maxRank:        number,
    hasTrait:       boolean,
    description:    string,
    descriptionElement: ReactElement,
    exclusive:      boolean
}

class Modifier extends Trait {

    extra:      boolean;
    flat:       boolean;
    ranked:     boolean;
    maxRank:    number;
    hasTrait:   boolean;
    traitText:  string;
    parcial:    number;
    instanceID: number;

    constructor(mod: ListedModifier){
        super(mod.id, mod.name);
        this.extra      = mod.extra;
        this.flat       = mod.flat;
        this.ranked     = mod.ranked;
        this.maxRank    = mod.maxRank;
        this.hasTrait   = mod.hasTrait;
        this.description = '';
        
        this.rank = mod.rank;
        this.parcial    = 0;
        this.traitText = "";
        if(instanceModifiers.includes(mod.id)) {
            this.instanceID = IDSeed();
        }
        else this.instanceID = -1;
    }

}

export type {ListedModifier}
export {Modifier};