import { Power } from "../Types/CharactersTraits/Power";
import { toast } from 'react-toastify';
import { _NotificationStyle } from "./TraitRendering/NotificationRendering";
import Character from "../Types/Character";
import { Equipment } from "../Types/CharactersTraits/Equipment";

import { ipcRenderer } from './WebBridge';

export const _SystemControl = {
    gridAbility: true,
    dontShowForm: false,
}

export class GlobalVars {
    public static _CopiedPower: (Power | undefined) = undefined;
    public static _Character: (Character | undefined) = undefined;
    public static _CopiedEquipment: (Equipment | undefined) = undefined;
}

// Limpar Poder Copiado
ipcRenderer.on('clean-copied-power', (event: any, args: any) => {
    GlobalVars._CopiedPower = undefined;
    ipcRenderer.invoke('clean-power');

    toast.info('Poder Copiado Removido', 
    {
        position: "bottom-right",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });
});

// Limpar Equipamento Copiado
ipcRenderer.on('clean-copied-equipment', (event: any, args: any) => {
    GlobalVars._CopiedEquipment = undefined;
    ipcRenderer.invoke('clean-equipment');

    toast.info('Equipamento Copiado Removido', 
    {
        position: "bottom-right",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: _NotificationStyle
    });
});