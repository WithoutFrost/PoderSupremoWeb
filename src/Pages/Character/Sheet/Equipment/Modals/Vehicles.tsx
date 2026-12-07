import { ReactElement, useEffect, useState } from "react";
import { _VehiclesList } from "../../../../../Database/Equipments";
import { ListedEquipment } from "../../../../../Types/CharactersTraits/Equipment";
import { shouldFilter } from "../../../../../Utils/StringUtils";
import ListedEquipBT from "./ListedEquipBT/ListedEquipBT";
import './style.css';

interface Props { 
    addItem: any;
    filterText: string;
    equipToDescription: any;
}

export default function VehiclesModal(props: Props): ReactElement {
    /**
     * TERRESTRES
     * 6074 Motocicleta
     * 6075 Carro
     * 6076 Carro Blindado
     * 6077 Carro esportivo
     * 6078 Viatura policial
     * 6079 Limusine
     * 6080 Caminhão
     * 6081 Ônibus
     * 6082 Locomotiva de Trem
     * 6083 Blindado
     * 6084 Tanque
     */
    const ground: number[] = [6074, 6075, 6076, 6077, 6078, 6079, 6080, 6081, 6082, 6083, 6084];
    /**
     * AQUÁTICOS
     * 6085 Jet-ski
     * 6086 Lancha
     * 6087 Iate
     * 6088 Cúter
     * 6089 Destróier
     * 6090 Navio de Guerra
     * 6091 Submarino
     */
    const aquatic: number[] = [6085, 6086, 6087, 6088, 6089, 6090, 6091];
    /**
     * AEREOS
     * 6092 Helicóptero
     * 6093 Helicóptero Militar
     * 6094 Jato particular
     * 6095 Jumbo
     * 6096 Caça
     * 6097 Bombardeiro 
     */
    const airships: number[] = [6092, 6093, 6094, 6095, 6096, 6097];

    /**
     * ESPACIAIS
     * 6098 Ônibus espacial
     * 6099 Caça Espacial
     * 6100 Cruzador espacial
     * 6101 Nave de Guerra
    **/
    const spacecrafts: number[] = [6098, 6099, 6100, 6101];

    /**
     * EXÓTICO
     * 6102 Escavador
     * 6103 Máquina do Tempo
     * 6104 Saltador Dimensional
    **/
    const specialVehicle: number[] = [6102, 6103, 6104];

    const queryList: ListedEquipment[] = _VehiclesList;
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
        {/** Personalizado */}
        <ListedEquipBT 
        key         = {queryList[0].id}
        listedEquip = {queryList[0]}
        addEquip    = {() => props.addItem(queryList[0])}
        mouseOver   = {() => props.equipToDescription(queryList[0])}
        />
        {/** Ground */}
        <div className="equipment_section__header">
            Terrestres
        </div>
        {queryList.filter(elem => ground.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Aquatic */}
        <div className="equipment_section__header">
            Aquáticos
        </div>
        {queryList.filter(elem => aquatic.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Aeronaves */}
        <div className="equipment_section__header">
            Aeronaves
        </div>
        {queryList.filter(elem => airships.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Espacial */}
        <div className="equipment_section__header">
            Espacial
        </div>
        {queryList.filter(elem => spacecrafts.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Especiais */}
        <div className="equipment_section__header">
            Especiais
        </div>
        {queryList.filter(elem => specialVehicle.includes(elem.id)).map(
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