import { ReactElement } from "react";
import { EquipmentData, FeatData, PowerData } from "../../Utils/Types/CharacterDataTypes";
import PdMPowerRender from "./PdMSPowerRender";
import PSSFeatRender from "../../PSSheetDefault/Components/PSSFeatRender";

export default function PdMSEquipRender(equipment: EquipmentData): ReactElement {
    let isVehicle: boolean = equipment.equipType.startsWith('V');
    let isHeadquarters: boolean = equipment.equipType.startsWith('Q');
    let isMultipleEquip: boolean = equipment.equipType.startsWith('M');
    let isEquipArray: boolean = equipment.equipType.startsWith('A');
    let isPowerEquip: boolean = equipment.equipType.startsWith('P');

    let isStructure: boolean = isVehicle || isHeadquarters || isMultipleEquip || isEquipArray;

    return <>
    {/* Poder de Equipamento */}
        {isPowerEquip 
        ? <PdMPowerRender {...equipment.powerEquipData!} /> 
        : <><b>{equipment.name}</b> {isStructure && <>({equipment.equipType})</>}</>
        }
        {/* Veículo & Quartel General */}
        {((isVehicle || isHeadquarters) && <> (
            <b>Tamanho</b>: {equipment.size}, <b>Resistência</b>: {equipment.size}
            {isVehicle && <>, <b>Força</b>: {equipment.strength}, <b>Defesa</b>: {equipment.defense}</>}
            
            {(equipment.features && equipment.features.length > 0) && <>{". "}<b>Características</b>: 
            {equipment.features.map((elem: FeatData, index: number) => <>
                <PSSFeatRender {...elem} />
                {index !== equipment.features!.length - 1 && <>, </>}
            </>)}</>}

            {(equipment.rooms && equipment.rooms.length > 0) && <>{". "}<b>Cômodos</b>: 
            {equipment.rooms.map((elem: FeatData, index: number) => <>
                <PSSFeatRender {...elem} />
                {index !== equipment.rooms!.length - 1 && <>, </>}
            </>)}</>}

            {(equipment.powers && equipment.powers.length > 0) && <>{". "}<b>Poderes</b>: {equipment.powers.map((elem: PowerData, index: number) => <>
                <PdMPowerRender {...elem} />
                {/* {index !== equipment.powers!.length - 1 && <>, </>} */}
            </>)} 
            </>}
        )</>)}
        {/* Múltiplos Equipamentos & Arranjo de Equipamentos */}
        {((isMultipleEquip || isEquipArray) && (equipment.equipList!.length > 0)) && <>
        <ul> {equipment.equipList!.map(elem => <PdMSEquipRender {...elem} />)} </ul>
        </>}
    </>;
}