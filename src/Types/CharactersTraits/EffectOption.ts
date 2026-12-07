import { IDSeed } from "../../Utils/IDGenerator";
import Trait from "./Trait";

type ListedEffectOption = {
    id: number,
    name: string,
    ranked: boolean,
    rank: number,
    maxRank: number,
    description: string,
    extraField: boolean,
    exclusive: boolean,
}

class EffectOption extends Trait {
    ranked: boolean;
    rank: number;
    maxRank: number;
    hasTrait: boolean;
    traitText: string;
    exclusive: boolean;
    instanceID: number;

    constructor(effectOption: ListedEffectOption) {   
        super(effectOption.id, effectOption.name);
        this.ranked      = effectOption.ranked;
        this.rank        = effectOption.rank;
        this.description = effectOption.description;
        this.maxRank     = effectOption.maxRank;
        this.hasTrait  = effectOption.extraField;
        this.exclusive   = effectOption.exclusive;
        this.traitText = "";

        this.instanceID = IDSeed();
    }
}

export type {ListedEffectOption};
export {EffectOption}