export default class ChosenAttacks { 
    id: number;
    descriptor: string;
    list: number[];

    constructor(id: number) {
        // Peguei mesmo ID da Skill. Talvez seja uma má opção.
        this.id = id;
        this.descriptor = '';
        this.list = [];
    }
}