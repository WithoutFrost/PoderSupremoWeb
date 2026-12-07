import { ReactElement } from "react";
import { EquipmentData } from "../../Utils/Types/CharacterDataTypes";
import PSSPowerRender from "./PSSPowerRender";
import PSSFeatRender from "./PSSFeatRender";

export default function PSSEquipmentRender(equipment: EquipmentData): ReactElement {

    let isVehicle: boolean = equipment.equipType.startsWith('V');
    let isHeadquarters: boolean = equipment.equipType.startsWith('Q');
    let isMultipleEquip: boolean = equipment.equipType.startsWith('M');
    let isEquipArray: boolean = equipment.equipType.startsWith('A');
    let isPowerEquip: boolean = equipment.equipType.startsWith('P');

    let isStructure: boolean = isVehicle || isHeadquarters || isMultipleEquip || isEquipArray;

    return <>
    <div className="ps_equipment-item">
        {/* Poder de Equipamento */}
        {isPowerEquip ? <PSSPowerRender {...equipment.powerEquipData!} />
        : <p><b>{equipment.name}</b> {isStructure && <>({equipment.equipType})</>} • <b>{equipment.totalPoints} pontos</b></p>}
        {/* Veículo & Quartel General */}
        {((isVehicle || isHeadquarters) && <ul>
            <li><b>Tamanho</b>: {equipment.size}</li>
            <li><b>Resistência</b>: {equipment.size}</li>
            {isVehicle && <>
            <li><b>Força</b>: {equipment.strength}</li>
            <li><b>Defesa</b>: {equipment.defense}</li>
            </>}
            {(equipment.features && equipment.features.length > 0) && <>
            <li><b>Características</b>:</li>
                <ul> {equipment.features.map(elem => <li><PSSFeatRender {...elem} /></li>)} </ul>
            </>}
            {(equipment.rooms && equipment.rooms.length > 0) && <>
            <li><b>Cômodos</b>:</li>
                <ul> {equipment.rooms.map(elem => <li><PSSFeatRender {...elem} /></li>)} </ul>
            </>}
            {(equipment.powers && equipment.powers.length > 0) && <>
            <li><b>Poderes</b>:</li> 
                <ul> {equipment.powers.map(elem => <li><PSSPowerRender {...elem} /></li>)} </ul>
            </>}
        </ul>)}
        {/* Múltiplos Equipamentos & Arranjo de Equipamentos */}
        {(isMultipleEquip || isEquipArray && (equipment.equipList && equipment.equipList.length > 0)) && <>
        <ul> {equipment.equipList!.map(elem => <li><PSSEquipmentRender {...elem} /></li>)} </ul>
        </>}
    </div>
    </>;
}