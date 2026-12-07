import { Equipment, PowerEquipment } from "../../Types/CharactersTraits/Equipment";
import { getEquipmentByID } from "../GetEquipments";
import { IDSeed } from "../IDGenerator";
import * as Powerbuilder from '../Builders-Factories/PowerBuilder';
import { Power } from "../../Types/CharactersTraits/Power";
import { powerPointSpent } from "../TraitRendering/PowerPoints";

export function createBaseEquip(equipID: number): Equipment {
    return getEquipmentByID(equipID);
}

export function createPowerEquip(effectID: number): PowerEquipment {
    let power: (Power|undefined) = Powerbuilder.createPower(effectID);
    if(!power) throw "Erro em fazer o poder.";
        
    let tempPowerEquip: PowerEquipment = new PowerEquipment({
        id: power.id, 
        name: power.name, 
        description: power.description, 
        cost: (power.rank * power.baseCost)
    }, power, false);
    tempPowerEquip.instanceID = IDSeed();

    return tempPowerEquip;
}

export function createListedPowerEquip(powerID: number): PowerEquipment {
    let power: Power = Powerbuilder.createPowerFromList(powerID);

    let tempEquip: PowerEquipment = new PowerEquipment({
        id: power.id, 
        name: power.name, 
        description: power.description, 
        cost: powerPointSpent(power)
    }, power, false);
    tempEquip.instanceID = IDSeed();

    return tempEquip;
}

export function createVehicle() {

}

export function createHeadquarters() {

}

// export function createRoomGym(): Feat {
//     return new Feat(_EquipRoomsList[0]);
// }