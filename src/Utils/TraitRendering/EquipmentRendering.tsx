import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from "../../Types/CharactersTraits/Equipment";
import { nameClamping } from "../StringUtils";
import { toast } from 'react-toastify';
import { _NotificationStyle } from "./NotificationRendering";
import { powerPointSpent } from "./PowerPoints";

export function typeOfEquip(equip: Equipment): (typeof PowerEquipment
    |typeof Vehicle|typeof Headquarter|typeof MultipleEquipments|typeof EquipArray
    |typeof Equipment) {
    // Equipamento de Poder
    if((equip as PowerEquipment).power !== undefined) return PowerEquipment;
    // Veículos
    else if(equip.id >= 6073 && equip.id < 6105) return Vehicle;
    // Quartéis-Generais
    else if(equip.id >= 6105 && equip.id < 6115) return Headquarter;
    // Múltiplos Equipamentos
    else if(equip.id === 6122) return MultipleEquipments;
    // Arranjo de Equipamento.
    else if(equip.id === 6121) return EquipArray;
    else return Equipment;
}

export function vehicleSize(sizeID: number): string {
    switch(sizeID){
        default: 
        case 0: return "Médio";
        case 1: return "Grande";
        case 2: return "Enorme";
        case 3: return "Descomunal";
        case 4: return "Colossal";
        case 5: return "Incrível";
    }
}

export function headquarterSize(sizeID: number): string {
    switch(sizeID){
        case -4: return "Minúsculo";
        case -3: return "Miúdo";
        case -2: return "Diminuto";
        case -1: return "Mínimo";
        default: 
        case 0: return "Pequeno";
        case 1: return "Médio";
        case 2: return "Grande";
        case 3: return "Enorme";
        case 4: return "Descomunal";
        case 5: return "Colossal";
        case 6: return "Incrível";
    }
}

export function equipmentSpent(equip: Equipment): number {
    let total: number = 0;

    // Equipamento de Poder
    if(typeOfEquip(equip) === PowerEquipment) 
        return powerPointSpent((equip as PowerEquipment).power);
    // Veículos
    else if(typeOfEquip(equip) === Vehicle) {
        // Preciso descontar o que o tamanho dá.
        total += ((equip as Vehicle).strength);
        total += ((equip as Vehicle).toughness - 5);
        total += (equip as Vehicle).defense;
        total += (equip as Vehicle).sizeID;
        total += (equip as Vehicle).features.reduce(
            (total, feature) => {return total + feature.rank}, 0);
        total += (equip as Vehicle).rooms.reduce(
            (total, room) => {return total + room.rank}, 0);
        total += (equip as Vehicle).powers.reduce(
            (total, power) => {return total + powerPointSpent(power)}, 0);
    }
    // Quartéis-Generais
    else if(typeOfEquip(equip) === Headquarter) {
        total += ((equip as Headquarter).toughness - 6) / 2;
        total += (equip as Headquarter).sizeID;
        total += (equip as Headquarter).features.reduce(
            (total, feature) => {return total + feature.rank}, 0);
        total += (equip as Headquarter).rooms.reduce(
            (total, room) => {return total + room.rank}, 0);
        total += (equip as Headquarter).powers.reduce(
            (total, power) => {return total + powerPointSpent(power)}, 0);
    }
    // Múltiplos Equipamentos
    else if(typeOfEquip(equip) === MultipleEquipments) {
        total = (equip as MultipleEquipments).equipments.reduce(
            (total, equip) => {return total + equipmentSpent(equip); }, 0
        );
    }
    // Arranjo de Equipamento.
    else if(typeOfEquip(equip) === EquipArray) {
        let biggest = findBiggest(equip as EquipArray);
        let baseLess: Equipment[] = baseLessList(equip as EquipArray);
		if(biggest === undefined) total = 0;
		else total = (equipmentSpent(biggest) + baseLess.length);
    }
    else { total = equip.cost; }

    return Math.ceil(total);
}

function findBiggest(equipArray: EquipArray): (Equipment | undefined) {
    if(equipArray.equipments.length === 0) return undefined;
    let maxMax = equipArray.equipments.reduce(function(prev, current) {
        return (equipmentSpent(prev) > equipmentSpent(current)) ? prev : current
    });
    return maxMax;
}

function baseLessList(equipArray: EquipArray): Equipment[] {
    let baseLess: Equipment[] = [];
    let biggest: (Equipment | undefined) = findBiggest(equipArray);
    if(biggest === undefined) return [];
    for(let equip of equipArray.equipments) 
        if(biggest.instanceID !== equip.instanceID) baseLess.push(equip);
    return baseLess;
}

export function addedEquipNotification(equipName: string, receiver: string = "lista de equipamentos do personagem"): void {

    toast.success(<>
        <div style={{display: 'grid'}}>
            <b>Adicionado Poder {nameClamping(equipName)}!</b>
            <span>Equipamento "{nameClamping(equipName)}" adicionado em {nameClamping(receiver)}.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });

}

export function restoredEquipNotification(equipName: string, receiver: string = "lista de equipamentos do personagem"): void {

    toast.success(<>
        <div style={{display: 'grid'}}>
            <b>Equipamento Restaurado!</b>
            <span>Equipamento "{nameClamping(equipName)}" foi restaurado em {nameClamping(receiver)}.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });
}

export function invalidCopiedEquipNotification(errorText: string): void {

    toast.success(<>
        <div style={{display: 'grid'}}>
            <b>Equipamento Inválido!</b>
            <span>{errorText}.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });

}