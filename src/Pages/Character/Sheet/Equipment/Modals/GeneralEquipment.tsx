import { ReactElement, useEffect, useState } from "react";
import { _GeneralEquipmentList } from "../../../../../Database/Equipments";
import { Equipment, ListedEquipment } from "../../../../../Types/CharactersTraits/Equipment";
import { shouldFilter } from "../../../../../Utils/StringUtils";
import { GlobalVars } from "../../../../../Utils/SystemControl";
import { equipmentSpent } from "../../../../../Utils/TraitRendering/EquipmentRendering";
import ListedEquipBT from "./ListedEquipBT/ListedEquipBT";
import './style.css';

interface Props { 
    addItem: any;
    addCopied: any;
    filterText: string;
    equipToDescription: any;
    filterList?: number[];
}

import { ipcRenderer } from '../../../../../Utils/WebBridge';

export default function GeneralEquipModal(props: Props): ReactElement {
    /**
     * ELETRÔNICOS
     * 6005, Câmera Fotográfica
     * 6006, Celular
     * 6123, Celular (Smartphone)
     * 6007, Computador
     * 6008, Comunicador
     * 6013, Gravador de áudio
     * 6014, Gravador de Vídeo
    **/
    const eletronics: number[] = [6005, 6006, 6123, 6007, 6008, 6013, 6014];
    /**
     * CRIMINAL
     * 6002, Algemas
     * 6003, Amarras
     * 6011, Gazua Automática
    **/
    const criminal: number[] = [6002, 6003, 6011];
    /**
     * VIGILÂNCIA
     * 6004, Binóculos
     * 6017, Microfone Escondido
     * 6018, Microfone Parabólico
     * 6019, Mini-rastreador
     * 6022, Óculos de Visão Noturna
    **/
    const vigilance: number[] = [6004, 6017, 6018, 6019, 6022];
    /**
     * SOBREVIVÊNCIA
     * 6009, Equipamento de mergulho (SCUBA)
     * 6010, Extintor de Incêndio
     * 6012, GPS
     * 6015, Lanterna
     * 6016, Máscara de Gás
     * 6020, Multiferramenta
     * 6021, Óculos contra ofuscamento
     * 6023, Roupas Camufladas
     * 6024, Tubo de Gás Respirável
     **/
    const survival: number[] = [6009, 6010, 6012, 6015, 6016, 6020, 6021, 6023, 6024];

    const queryList: ListedEquipment[] = _GeneralEquipmentList;
    const [filterText, setFilter] = useState<string>(props.filterText);
    const [copiedEquip, setCopiedEquip] = useState<(Equipment|undefined)>(GlobalVars._CopiedEquipment);
    
    useEffect(() => { setFilter(props.filterText); }, [props.filterText]);
    useEffect(() => { ipcRenderer.removeAllListeners('clean-equipment-component'); }, []);
    
    // Limpar o Equipamento copiado.
    ipcRenderer.on('clean-equipment-component', (event: any, args: any) => {
        setCopiedEquip(undefined);
    });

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
        {/**
         * BASE
         * 6121, - Arranjo de Equip. -
         * 6122, - Múltiplos Equipamentos -
         * 6001, - Equipamento Personalizado -
         * */}
        {copiedEquip && <>
            <ListedEquipBT 
            key         = {copiedEquip.id}
            listedEquip = {copiedEquip}
            addEquip    = {() => props.addCopied()}
            mouseOver   = {() => props.equipToDescription({
                id: -1, name: copiedEquip!.name,
                description: '', descriptionElement: <>
                    <p>Este é um Equipamento copiado, com {equipmentSpent(copiedEquip!)} pontos de equipamento gastos.</p>
                </>
            })} 
            isCopied    ={true}
            />
        </>}

        {(props.filterList === undefined) && <>
            {/* Arranjo */}
            <ListedEquipBT 
            key         = {queryList[0].id}
            listedEquip = {queryList[0]}
            addEquip    = {() => props.addItem(queryList[0])}
            mouseOver   = {() => props.equipToDescription(queryList[0])}
            />
            {/* Múltiplos Equipamentos */}
            <ListedEquipBT 
            key         = {queryList[1].id}
            listedEquip = {queryList[1]}
            addEquip    = {() => props.addItem(queryList[1])}
            mouseOver   = {() => props.equipToDescription(queryList[1])}
            />
        </>}

        {/* Personalizado */}
        <ListedEquipBT 
        key         = {queryList[2].id}
        listedEquip = {queryList[2]}
        addEquip    = {() => props.addItem(queryList[2])}
        mouseOver   = {() => props.equipToDescription(queryList[2])}
        />

        {/** Eletrônicos */}
        <section className="equipment_section__header"> Eletrônicos </section>
        {queryList.filter(elem => eletronics.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Criminal */}
        <section className="equipment_section__header"> Criminal </section>
        {queryList.filter(elem => criminal.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Vigilância */}
        <section className="equipment_section__header"> Vigilância </section>
        {queryList.filter(elem => vigilance.includes(elem.id)).map(
            (equipment: ListedEquipment) => 
            <ListedEquipBT 
            key         = {equipment.id}
            listedEquip = {equipment}
            addEquip    = {() => props.addItem(equipment)}
            mouseOver   = {() => props.equipToDescription(equipment)}
            />
        )}
        {/** Sobrevivência */}
        <section className="equipment_section__header"> Sobrevivência </section>
        {queryList.filter(elem => survival.includes(elem.id)).map(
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