import Trait from "./Trait";

type ListedFeat = {
    id:         number,
    name:       string,
    description:string,
    maxRank:    number,
    ranked:     boolean,
    exclusive:  boolean,
    hasTrait:   boolean,
}

class Feat extends Trait {
    instanceID!:    number;
    description!:   string;
    ranked:         boolean;
    exclusive:      boolean;
    hasTrait:       boolean;
    traitText!:     string;
    maxRank:        number;

    constructor(feat: ListedFeat){
        super(feat.id, feat.name);
        this.rank = 1;
        this.description = feat.description;
        this.ranked = feat.ranked;
        this.maxRank = feat.maxRank;
        this.exclusive = feat.exclusive;
        this.hasTrait = feat.hasTrait;
        this.traitText = "";
    }
}

export type {ListedFeat};
export default Feat;