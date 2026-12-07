import { IDSeed } from "../../Utils/IDGenerator";

export class Journal {
    id: number;
    active: boolean;
    date: string;
    powerLevel: number;
    powerPoints: number;
    title: string;
    description: string;

    constructor() {
        this.id = IDSeed();
        this.active      = false;
        this.date        = '';
        this.powerLevel  = 0;
        this.powerPoints = 0;
        this.title       = "";
        this.description = "";
    }

}