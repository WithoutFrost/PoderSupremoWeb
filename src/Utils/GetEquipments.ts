import { _Armors, _GeneralEquipmentList, _Headquarters, _HeadquartersList, _Vehicles, _Weapons
} from "../Database/Equipments";
import { EquipArray, Equipment, Headquarter, ListedEquipment, MultipleEquipments, PowerEquipment } from "../Types/CharactersTraits/Equipment";
import * as CopyFactory from "./Builders-Factories/CopyFactory";

/**
 * Busca equipamento da lista de Equipamentos Prontos.
 * @param {number} equipID - ID do Equipamento.
 * @returns {Equipement} - Equipamento encontrado.
**/
export function getEquipmentByID(equipID: number): Equipment {
    let weaponsIDs: number[] = _Weapons.map(elem => elem.id);
    let armorsIDs: number[] = _Armors.map(elem => elem.id);
    let vehiclesIDs: number[] = _Vehicles.map(elem => elem.id);
    let headquartersIDs: number[] = _Headquarters.map(elem => elem.id);

    let equipList: ListedEquipment[] = _GeneralEquipmentList;
    let foundListed: ListedEquipment;
    if(equipID === 6123) { return new Equipment(_GeneralEquipmentList[8]); }
    if(equipID === 6121) { return new EquipArray(_GeneralEquipmentList[0]); }
    if(equipID === 6122) {
        return new MultipleEquipments(_GeneralEquipmentList[1]); 
    }
    if(weaponsIDs.includes(equipID) || armorsIDs.includes(equipID)) {
        return getPowerEquipmentByID(equipID);
    }
    if(vehiclesIDs.includes(equipID)) { 
        return CopyFactory.copyVehicle(_Vehicles.find(elem => elem.id === equipID)!);
    }
    if(headquartersIDs.includes(equipID)) { 
        if(equipID === 6105) {
            return new Headquarter(_HeadquartersList[0]);
        }
        return CopyFactory.copyHeadquarter(_Headquarters.find(elem => elem.id === equipID)!);
    }
    foundListed = equipList.find(elem => elem.id === equipID)!;
    return new Equipment(foundListed);    
}

/**
 * Busco um Equipamento de Poder, sendo esses armamentos prontos de Armaduras e Armas.
 * @param {number} equipID - ID do Equipamento.
 * @returns {PowerEquipment} - Equipamento de Poder.
**/
export function getPowerEquipmentByID(equipID: number): PowerEquipment {
    let equipPowers: PowerEquipment[] = _Armors.concat(_Weapons)
    let foundEquip: PowerEquipment = equipPowers.find(elem => elem.id === equipID)!;
    let _newEquip = CopyFactory.copyPowerEquipment(foundEquip);
    _newEquip.power.name = _newEquip.name;
    return _newEquip;
}