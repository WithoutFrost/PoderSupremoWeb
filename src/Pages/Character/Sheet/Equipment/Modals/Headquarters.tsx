import { ReactElement, useEffect, useState } from "react";
import { _HeadquartersList } from "../../../../../Database/Equipments";
import { ListedEquipment } from "../../../../../Types/CharactersTraits/Equipment";
import { shouldFilter } from "../../../../../Utils/StringUtils";
import ListedEquipBT from "./ListedEquipBT/ListedEquipBT";
import './style.css';

interface Props { 
   addItem: any;
   filterText: string;
   equipToDescription: any;
}

export default function HeadquartersModal(props: Props): ReactElement {
    const queryList: ListedEquipment[] = _HeadquartersList;
    const [filterText, setFilter] = useState<string>(props.filterText);

    useEffect(() => { setFilter(props.filterText); }, [props.filterText]);

    return <>
        {queryList.filter(elem => shouldFilter(elem.name, filterText)).map(
        (equipment: ListedEquipment) => 
        <ListedEquipBT 
        key         = {equipment.id}
        listedEquip = {equipment}
        addEquip    = {() => props.addItem(equipment)}
        mouseOver   = {() => props.equipToDescription(equipment)}
        />)}
    </>;
}