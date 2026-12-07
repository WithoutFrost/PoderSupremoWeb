import { ReactElement, useState } from "react";
import { Equipment } from "../../../../../../../Types/CharactersTraits/Equipment";
import EquipmentSpentComp from "../../Equipment_Spent/EquipmentSpentComp";
import DuplicateIcon from '../../../../../../../Media/Icones/copy-paste-icon.png';
import './style.css';
import { GlobalVars } from "../../../../../../../Utils/SystemControl";
import { toast } from "react-toastify";
import { nameClamping } from "../../../../../../../Utils/StringUtils";
import { _NotificationStyle } from "../../../../../../../Utils/TraitRendering/NotificationRendering";
import { equipmentSpent } from "../../../../../../../Utils/TraitRendering/EquipmentRendering";

interface Props {
    equipment: Equipment;
    changeName: any;
}

import { ipcRenderer } from '../../../../../../../Utils/WebBridge';

export default function EquipmentModalHeader(props: Props): ReactElement {
    const [equipName, setName] = useState<string>(props.equipment.name);

    const copyEquipment = () => { 
        GlobalVars._CopiedEquipment = props.equipment;
        ipcRenderer.invoke('copied-equipment-name', nameClamping(props.equipment.name, 20), equipmentSpent(props.equipment));

        toast.info(<>
            <div className="grid_display">
                <b>Equipamento "{nameClamping(props.equipment.name)}" Copiado!</b>
                <span>Cole ele a vontade no menu de <b>Equipamentos Gerais</b>.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationStyle
        });
    }

    return <>
    <div className="equipmentModal__header">
        <input 
        type     = {"text"}
        className= {"vehicleHQ_modal__title"}
        value    = {equipName} 
        onChange = {(e: any) => {setName(e.target.value)}}
        onBlur   = {props.changeName}
        />
        <img src = {DuplicateIcon} alt="Copiar Equipamento"
        className= {"copy_equipment__button"}
        onClick  = {copyEquipment}
        />        
    </div>
    <EquipmentSpentComp equipment={props.equipment} />
    </>;
}