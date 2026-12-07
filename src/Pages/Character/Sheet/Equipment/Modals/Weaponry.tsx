import { ReactElement, useEffect, useState } from "react";
import { _WeaponsList } from "../../../../../Database/Equipments";
import { ListedEquipment } from "../../../../../Types/CharactersTraits/Equipment";
import { shouldFilter } from "../../../../../Utils/StringUtils";
import ListedEquipBT from "./ListedEquipBT/ListedEquipBT";
import './style.css';

interface Props { 
    addItem: any;
    filterText: string;
    equipToDescription: any;
}

export default function WeaponryModal(props: Props): ReactElement {
    /**
     * Faca 6033, Soqueira 6034, Soqueira 6035
     */
    const simpleMeele: number[] = [6033, 6034, 6035];
    /**
     * Espada 6038, Lança 6039, Machado de Batalha 6040, Martelo de Guerra 6041
     */
    const archaicMeele: number [] = [6038, 6039, 6040, 6041];
    /**
     * Spray de Pimenta 6036, Taser 6037,
     * Chicote 6042, Corrente 6043, 
     * Nunchaku 6044, Serra Elétrica 6045,
     */
    const exoticMeele: number[] = [6036, 6037, 6042, 6043, 6044, 6045];

    /**
     * Arcaicas Projéteis
    **/
    const archaicRanged: number[] = [6046, 6047];

    /**
     * Projéteis
     * Escopeta 6048, Fuzil de Assalto 6049,
     * Fuzil de Precisão 6050, Pistola de Apoio 6051,
     * Pistola Leve 6052, Pistola Pesada 6053,
     * Submetralhadora 6054
    **/
    const projectileRanged: number[] = [6049, 6050, 6051, 6052, 6053, 6054];

    /**
    * Armas Energéticas
    * Pistola Energética 6055, Fuzil Energético 6056,
    * Pistola Taser 6057, 
    */
    const energyRanged: number[] = [6055, 6056, 6057];
    /**
     * Lança-Chamas 6058, Lança-Granadas 6059,
     * Lança-Foguetes 6060, Metralhadora 6061
    */
   const heavyWeapons: number[] = [6059, 6060, 6061];

    // Armas de Arremesso
    /**
     * Azagaia 6062, Boleadeira 6063,
     * Bumerangue 6064, Shuriken 6065
     */
    const throwWeapons: number[] = [6062, 6063, 6064, 6065];
    // Granadas
    /**
     * 6066 Granada de Fragmentação
     * 6067 Granada de Fumaça
     * 6068 Granada de Flash-bang
     * 6069 Granada de Gás Sonífero
     * 6070 Granada de Gás Lacrimogêneo
     */
    const granades: number[] = [6066, 6067, 6068, 6069, 6070];
    // Explosivos
    /**
     * 6071 Dinamite
     * 6072 Explosivo Plástico
     */
     const explosives: number[] = [6071, 6072];

     const queryList: ListedEquipment[] = _WeaponsList;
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
        {/** Simples Meele */}
        <div className="equipment_section__header">
            Armas Simples
        </div>
        {queryList.filter(elem => simpleMeele.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Arcaico Meele */}
        <div className="equipment_section__header">
            Armas Arcaicas
        </div>
        {queryList.filter(elem => archaicMeele.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Exotic Meele */}
        <div className="equipment_section__header">
            Armas Exóticas
        </div>
        {queryList.filter(elem => exoticMeele.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Arcaico Ranged */}
        <div className="equipment_section__header">
            Armas Arcaicas de Projéteis
        </div>
        {queryList.filter(elem => archaicRanged.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Ranged */}
        <div className="equipment_section__header">
            Armas de Projéteis
        </div>
        {queryList.filter(elem => projectileRanged.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Energy Ranged */}
        <div className="equipment_section__header">
            Armas de Energia
        </div>
        {queryList.filter(elem => energyRanged.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Heavy Ranged */}
        <div className="equipment_section__header">
            Armas Pesadas
        </div>
        {queryList.filter(elem => heavyWeapons.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Throw Ranged */}
        <div className="equipment_section__header">
            Armas de Arremesso
        </div>
        {queryList.filter(elem => throwWeapons.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Granades */}
        <div className="equipment_section__header">
            Granadas
        </div>
        {queryList.filter(elem => granades.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Explosives */}
        <div className="equipment_section__header">
            Granadas
        </div>
        {queryList.filter(elem => explosives.includes(elem.id)).map(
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