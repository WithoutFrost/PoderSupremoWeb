import { ReactElement } from "react";
import { Effect } from "../../../../../../../../Types/CharactersTraits/Effect";
import { Power } from "../../../../../../../../Types/CharactersTraits/Power";
import ListedCost from "./Components/ListedPwrCost";
import ListedDescription from "./Components/ListedPwrDescription";
import './style.css';

interface effectProps {
    listedItem: (Effect|Power);
    addPower: any;
    mouseOver: any;
    typeIndex: number;
}

export default function ListedAddPower(props: effectProps): ReactElement {
    const index: number = props.typeIndex;
    let typeClass: string = '';

    switch(props.typeIndex) {
        default: typeClass = ''; break;
        case 0: typeClass = 'effect_style'; break;
        case 1: typeClass = 'power_style';  break;
        case 2: typeClass = 'copied_style'; break;
    }

    const effectPwr: (Effect|Power) = props.listedItem;

    return <>
        <button 
        className   ={`effect_button__block ${typeClass}`}
        onClick     ={() => props.addPower(effectPwr.id)}
        onMouseOver ={() => props.mouseOver()}
        >
            <header className="effect_button__header">
                <span className="effect_button__title">
                    {props.listedItem.name}
                </span>
                <span className="effect__costPerRank">
                    <b>Custo:</b> <ListedCost effect_power={props.listedItem} type={index} />
                </span>
            </header>
            <div>
                <span className="effect_button__description">
                    <ListedDescription effect_power={props.listedItem} type={index} />
                </span>
            </div>
        </button>
    </>;
}