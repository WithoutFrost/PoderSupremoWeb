import { toast } from "react-toastify";
import { Power } from "../Types/CharactersTraits/Power";
import * as PowerBuilder from "./Builders-Factories/PowerBuilder";
import * as CopyFactory from "./Builders-Factories/CopyFactory";
import { nameClamping } from "./StringUtils";
import { GlobalVars } from "./SystemControl";
import { _NotificationHub } from "./TraitRendering/NotificationRendering";

class PowersManagement {

    public addEffect(list: Power[], effectID: number, containerName: string = ''): Power {
        let power: (Power|undefined) = PowerBuilder.createPower(effectID);
        if(!power) throw 'ID de Poder incorreto.';
        
        list.push(power);

        _NotificationHub.addedItemNotification('Poder', power.name, containerName);
        return power;
    }

    public addPower(list: Power[], powerID: number, containerName: string = ''): Power {
        let power: Power = PowerBuilder.createPowerFromList(powerID);
        
        list.push(power);

        _NotificationHub.addedItemNotification('Poder', power.name, containerName);
        return power;
    }

    public addCopiedPower(list: Power[], isInvalid?: boolean, containerName: string = '', errorMsg: string = ''): Power {
        if(GlobalVars._CopiedPower === undefined) throw 'Poder Inexistente.';
        if(isInvalid) _NotificationHub.invalidCopiedItemNotification('Poder', errorMsg);
        let power: Power = CopyFactory.copyPowerAsNew(GlobalVars._CopiedPower);
        power.isAlternateEffect = false;
        power.isDynamicEffect = false;
        power.isActive = true;
        
        list.push(power);
        
        _NotificationHub.addedItemNotification('Poder', power.name, containerName);
        
        return power;
    }

    public deletePower(list: Power[], powerID: number, callback: any) {
        powerID = Number(powerID);
        let index: number = list.findIndex(elem => elem.id === powerID);
        let popStore: (Power|undefined) = list[index];

        list.splice(index, 1);

        toast.error(<>
            <div className="grid_display">
                <b>Poder "{nameClamping(popStore.name)}" Removido</b>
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
            onClick: () => { 
                if(popStore !== undefined) {
                    this.restorePower(list, popStore, callback);
                }
            },
            style: _NotificationHub.style
        });
    }

    public restorePower(list: Power[], power: Power, callback: any) {
        list.push(power);
        callback();
        _NotificationHub.restoredItemNotification('Poder', power.name);
    }

    public activateAlternateEffect(list: Power[], powerID: number, parentPower: Power) {
        for(let power of list) {
            if(power.id !== powerID) power.isActive = false;
            else power.isActive = true;
        }

        if(powerID === parentPower.id) parentPower.isActive = true;
        else parentPower.isActive = false;
    }

    public activateDynamicEffect(list: Power[], powerID: number, parentPower: Power) {
        for(let power of list) {
            if(power.id === powerID) power.isDynamicEffect = !power.isDynamicEffect;
        }

        if(powerID === parentPower.id) {
            parentPower.isDynamicEffect = !parentPower.isDynamicEffect;
        }
    }
}

export const _PowersManagement: PowersManagement = new PowersManagement();

export function addEffect(list: Power[], effectID: number, containerName: string = ''): Power {
    let power: (Power|undefined) = PowerBuilder.createPower(effectID);
    if(!power) throw 'ID de Poder incorreto.';
    
    list.push(power);

    _NotificationHub.addedItemNotification('Poder', power.name, containerName);
    return power;
}

export function addPower(list: Power[], powerID: number, containerName: string = ''): Power {
    let power: Power = PowerBuilder.createPowerFromList(powerID);
    
    list.push(power);

    _NotificationHub.addedItemNotification('Poder', power.name, containerName);
    return power;
}

export function addCopiedPower(list: Power[], isInvalid?: boolean, containerName: string = '', errorMsg: string = ''): Power {
    if(GlobalVars._CopiedPower === undefined) throw 'Poder Inexistente.';
    if(isInvalid) _NotificationHub.invalidCopiedItemNotification('Poder', errorMsg);
    let power: Power = CopyFactory.copyPowerAsNew(GlobalVars._CopiedPower);
    power.isAlternateEffect = false;
    power.isDynamicEffect = false;
    power.isActive = true;
    
    list.push(power);
    
    _NotificationHub.addedItemNotification('Poder', power.name, containerName);
    
    return power;
}

export function deletePower(list: Power[], powerID: number, callback: any) {
    powerID = Number(powerID);
    let index: number = list.findIndex(elem => elem.id === powerID);
    let popStore: (Power|undefined) = list[index];

    list.splice(index, 1);

    toast.error(<>
        <div className="grid_display">
            <b>Poder "{nameClamping(popStore.name)}" Removido</b>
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
        onClick: () => { 
            if(popStore !== undefined) {
                restorePower(list, popStore, callback);
            }
        },
        style: _NotificationHub.style
    });
}

export function restorePower(list: Power[], power: Power, callback: any) {
    list.push(power);
    callback();
    _NotificationHub.restoredItemNotification('Poder', power.name);
}

export function activateAlternateEffect(list: Power[], powerID: number, parentPower: Power) {
    for(let power of list) {
        if(power.id !== powerID) power.isActive = false;
        else power.isActive = true;
    }

    if(powerID === parentPower.id) parentPower.isActive = true;
    else parentPower.isActive = false;
}

export function activateDynamicEffect(list: Power[], powerID: number, parentPower: Power) {
    for(let power of list) {
        if(power.id === powerID) power.isDynamicEffect = !power.isDynamicEffect;
    }

    if(powerID === parentPower.id) {
        parentPower.isDynamicEffect = !parentPower.isDynamicEffect;
    }
}