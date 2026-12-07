import { ReactElement, useEffect, useState } from "react";
import { Power } from "../../../../../../../../Types/CharactersTraits/Power";
import { nameClamping } from "../../../../../../../../Utils/StringUtils";

type Props = {
    power: Power,
    activate: any,
    isDynamic: boolean,
    setDynamic: any,
    maxPoints: number
}

export default function AlternateEffectsHeader(props: Props): ReactElement {
    const maxPPs: number = props.maxPoints;
    const [isDynamic, setDynamic] = useState<boolean>(props.isDynamic);
    // const [isActive, setActive] = useState<boolean>(props.power.isActive);

    useEffect(() => { setDynamic(props.isDynamic) }, [props.isDynamic]);

    return <>
    <div 
        className   ="power_element__sectionTitles" 
        onClick     = {() => props.activate(props.power.id)}
        >
            <b>Poder base "{nameClamping(props.power.name)}" Ativo?</b>
            <input 
            type    = "radio"
            checked = {props.power.isActive} 
            />
        </div>
        
        <div className="powerElement__header_field">
            <div style={{cursor: 'pointer'}} onClick={props.setDynamic}>
                <b>Sou Dinâmico?</b>
                <input 
                type="checkbox" 
                checked = {isDynamic} 
                />
            </div>
            
            <div style={{display: 'grid', alignContent: 'center'}}>
                <span>
                    Máximo de Pontos a gastar: {" "}
                    {(maxPPs > -1) ? <>{maxPPs}</> : <>0</>}
                </span>
            </div>
        </div>
    </>;
}