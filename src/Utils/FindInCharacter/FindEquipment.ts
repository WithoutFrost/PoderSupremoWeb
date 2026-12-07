import { EquipArray, Equipment, Headquarter, MultipleEquipments, PowerEquipment, Vehicle } from "../../Types/CharactersTraits/Equipment";
import { Power } from "../../Types/CharactersTraits/Power";
import { typeOfEquip } from "../TraitRendering/EquipmentRendering";

/**
 * Busco todos Poderes de Equipamentos.
 * @param {Equipment[]} equipments - Lista de Equipamentos.
 * @returns {Power[]} - Todos Poderes de Equipamento.
 */
export function findAllPowerEquipments(equipments: Equipment[]): Power[] {
    let powerList: Power[] = [];

    for(let equipment of equipments) {

        if(typeOfEquip(equipment) === PowerEquipment) {
            powerList.push((equipment as PowerEquipment).power);
        }

        if(typeOfEquip(equipment) === MultipleEquipments) {
            powerList = powerList.concat(findAllPowerEquipments((equipment as MultipleEquipments).equipments));
        }

        if(typeOfEquip(equipment) === EquipArray) {
            powerList = powerList.concat(findAllPowerEquipments((equipment as MultipleEquipments).equipments));
        }

        if(typeOfEquip(equipment) === Vehicle || typeOfEquip(equipment) === Headquarter) {
            powerList = powerList.concat((equipment as Vehicle).powers);
        }
    }

    return powerList;
}

/**
 * Busca por um Poder de Equipamento.
 * @param {Equipment[]} equipments - Lista de Equipamentos.
 * @param {number} powerID - ID do Poder.
 * @returns {Power | undefined} - O poder, se encontrado. Undefined se não encontrado.
 */
export function findEquipmentPower(equipments: Equipment[], powerID: number): (Power|undefined) {
    
    let powerOfEquip: (Power|undefined) = undefined;

    for(let equipment of equipments) {

        if(typeOfEquip(equipment) === PowerEquipment) {
            if((equipment as PowerEquipment).power.id === powerID) {
                return (equipment as PowerEquipment).power;
            }
        }

        if(typeOfEquip(equipment) === MultipleEquipments) {
            powerOfEquip = findEquipmentPower((equipment as MultipleEquipments).equipments, powerID);
        }

        if(typeOfEquip(equipment) === EquipArray) {
            powerOfEquip = findEquipmentPower((equipment as MultipleEquipments).equipments, powerID);
        }
    }

    return powerOfEquip;
}

/**
 * Busco por Poderes de Equipamento de determinado alcance.
 * @param {Equipment[]} equipments - Lista de Equipamento.
 * @param {number} rangeID - ID do Alcance.
 * @returns {PowerEquipment[]} - Lista de Poderes de Equipamento de determinado alcance.
 */
export function findEquipmentByRange(equipments: Equipment[], rangeID: number): PowerEquipment[] {
    let equipmentList: PowerEquipment[] = [];

    for(let equipment of equipments) {

        if(typeOfEquip(equipment) === PowerEquipment) {
            if((equipment as PowerEquipment).power.rangeID === rangeID) {
                equipmentList.push(equipment as PowerEquipment);
            }
        }

        if(typeOfEquip(equipment) === MultipleEquipments) {
            equipmentList = equipmentList.concat(
                findEquipmentByRange((equipment as MultipleEquipments).equipments, rangeID));
        }

        if(typeOfEquip(equipment) === EquipArray) {
            equipmentList = equipmentList.concat(
                findEquipmentByRange((equipment as EquipArray).equipments, rangeID));
        }
    }

    return equipmentList;
}

