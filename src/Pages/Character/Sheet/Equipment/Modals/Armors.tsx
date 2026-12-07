import { ReactElement, useEffect, useState } from "react";
import { _ArmorsList } from "../../../../../Database/Equipments";
import { ListedEquipment } from "../../../../../Types/CharactersTraits/Equipment";
import { shouldFilter } from "../../../../../Utils/StringUtils";
import ListedEquipBT from "./ListedEquipBT/ListedEquipBT";
import './style.css';

interface Props { 
    addItem: any;
    filterText: string;
    equipToDescription: any;
}

export default function ArmorsModal(props: Props): ReactElement {
    /**
     * 6025, Couro
     * 6026, Cota de Malha
     * 6027, Placas
     * */
    const arcaicArmors: number[] = [6025, 6026, 6027];
    /**
     * Armaduras Modernas
     * 6028, Colete Oculto
     * 6029, Colete à prova de balas
     */
    const modernArmors: number [] = [6028, 6029];
    /**
     * Escudos
     * 6030, Escudo Pequeno
     * 6031, Escudo Médio
     * 6032, Escudo Grande
     */
    const shields: number[] = [6030, 6031, 6032];

    const queryList: ListedEquipment[] = _ArmorsList;
    const [filterText, setFilter] = useState<string>(props.filterText);

    useEffect(() => { setFilter(props.filterText); }, [props.filterText]);

    return <>
        {(props.filterText.length > 0) ? <>
            {queryList.filter(elem => shouldFilter(elem.name, filterText)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        </>
        : <>
        {/** Arcaic Armors */}
        <div className="equipment_section__header">
            Armaduras Arcaicas
        </div>
        {queryList.filter(elem => arcaicArmors.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Modern */}
        <div className="equipment_section__header">
            Armas Modernas
        </div>
        {queryList.filter(elem => modernArmors.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Escudos */}
        <div className="equipment_section__header">
            Escudos
        </div>
        {queryList.filter(elem => shields.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        </>}
    </>;
}