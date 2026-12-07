import * as EquipFactory from '../Builders-Factories/EquipmentFactory';
import { Equipment, PowerEquipment } from "../../Types/CharactersTraits/Equipment";
import { _NotificationHub } from "../TraitRendering/NotificationRendering";
import { GlobalVars } from '../SystemControl';
import * as CopyFactory from './CopyFactory';
import { Power } from '../../Types/CharactersTraits/Power';
import { IDSeed } from '../IDGenerator';
import { toast } from 'react-toastify';
import { effectNameFilter, nameClamping } from '../StringUtils';
import { powerPointSpent } from '../TraitRendering/PowerPoints';

export function addBaseEquip(list: Equipment[], equipID: number, containerName: string = ''): Equipment {
    let tempEquip: Equipment = EquipFactory.createBaseEquip(equipID);
    tempEquip.name = effectNameFilter(tempEquip.name);
    list.push(tempEquip);
    _NotificationHub.addedItemNotification('Equipamento', tempEquip.name, containerName);
    return tempEquip;
}

export function addPowerEquip(list: Equipment[], effectID: number, containerName: string = ''): PowerEquipment {
    let tempEquip: PowerEquipment = EquipFactory.createPowerEquip(effectID);
    list.push(tempEquip);
    _NotificationHub.addedItemNotification('Equipamento', tempEquip.name, containerName);
    return tempEquip;
}

export function addListedPowerEquip(list: Equipment[], powerID: number, containerName: string = ''): PowerEquipment {
    let tempEquip: PowerEquipment = EquipFactory.createListedPowerEquip(powerID);
    list.push(tempEquip);
    _NotificationHub.addedItemNotification('Equipamento', tempEquip.name, containerName);
    return tempEquip;
}

export function addCopiedPowerAsEquip(list: Equipment[], isInvalid: boolean = false, containerName: string = '', errorMsg: string = ''): PowerEquipment {  
    if(GlobalVars._CopiedPower === undefined) throw 'Poder Inexistente.';
    if(isInvalid) _NotificationHub.invalidCopiedItemNotification('Poder', errorMsg);
    let power: Power = CopyFactory.copyPowerAsNew(GlobalVars._CopiedPower);
    power.isAlternateEffect = false;
    power.isDynamicEffect = false;
    power.isActive = true;

    let tempEquip: PowerEquipment = new PowerEquipment({
        id: power.id, 
        name: power.name, 
        description: power.description, 
        cost: powerPointSpent(power)
    }, power, false);
    tempEquip.instanceID = IDSeed();
    
    list.push(tempEquip);
    
    _NotificationHub.addedItemNotification('Equipamento', power.name, containerName);
    
    return tempEquip;
}

export function addCopiedEquipment(list: Equipment[], containerName: string = '') {
    if(!GlobalVars._CopiedEquipment) throw 'Sem equipamento para copiar.'

    let newEquip: Equipment = CopyFactory.copyEquipment(GlobalVars._CopiedEquipment);
    newEquip.instanceID = IDSeed();

    list.push(newEquip);

    _NotificationHub.addedItemNotification('Equipamento', newEquip.name, containerName);
}

export function deleteEquipment(list: Equipment[], equip: Equipment, callback: any) {

    let index: number = list.findIndex(
        elem => elem.id === equip.id && elem.instanceID === equip.instanceID
    );
    let popStore: (Equipment|undefined) = list[index]!;

    list.splice(index, 1);

    toast.error(<>
        <div className="grid_display">
            <b>Equipamento "{nameClamping(popStore.name)}" Removido</b>
            <span>Clique aqui para restaurá-lo.</span>
        </div>
    </>, 
    {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        onClick: () => { if(popStore !== undefined) restoreEquipment(list, popStore, callback) },
        style: _NotificationHub.style
    });
}

export function restoreEquipment(list: Equipment[], power: Equipment, callback: any) {
    list.push(power);
    callback();
    _NotificationHub.restoredItemNotification('Equipamento', power.name);
}