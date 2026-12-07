import { IDSeed } from "../../Utils/IDGenerator";

export default class TraitEnhancement {
    id: number;
    traitName: string;
    affectedTraitID: number;
    rank: number;

    constructor(affectedTraitID: number, traitName: string, rank: number = 0){
        this.id = IDSeed();
        this.traitName = traitName;
        this.affectedTraitID = affectedTraitID
        this.rank = rank;
    }
}