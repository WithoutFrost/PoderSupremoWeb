import { ReactElement } from "react";

class Trait {
    id: number;
    name: string;
    rank: number;
    description: string;
    descriptionElement?: ReactElement

    constructor(id: number, name: string){
        this.id     = id;
        this.name   = name;
        this.description = "";
        this.rank = 0;
    }
}

export default Trait;