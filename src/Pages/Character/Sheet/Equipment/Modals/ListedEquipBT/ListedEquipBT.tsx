import { ReactElement } from "react";
import { ListedEquipment } from "../../../../../../Types/CharactersTraits/Equipment";
import { effectNameFilter } from "../../../../../../Utils/StringUtils";
import './style.css';

interface Props { 
    listedEquip: ListedEquipment;
    addEquip: any;
    mouseOver: any;
    isCopied?: boolean;
 }

export default function ListedEquipBT(props: Props): ReactElement {
    const equip: ListedEquipment = props.listedEquip;
    const isCopied: (boolean|undefined) = props.isCopied;

    return <>
    <button 
    className   = {`equip_button__block ${isCopied && 'copiedEquip'}`}
    onClick     = {props.addEquip} 
    onMouseOver = {props.mouseOver}
    >
        <section className="equip_button__header">
            <span className="equip_button__title">
                {isCopied && <>Copiado: </>} {isCopied ? <>{effectNameFilter(equip.name)}</> : <>{equip.name}</>}
            </span>
        </section>
    </button>
    </>
}