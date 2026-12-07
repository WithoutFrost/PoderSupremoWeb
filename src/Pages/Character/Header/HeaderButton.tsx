import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";

import { MenuItem } from "../../../Database/Dashboard";
import './style.css';

type headerProps = {
    headerItem: MenuItem,
    currIndex: number,
    class: string,
    changeIndex: any,
    pointsSpent?: number,
    pointsTotal?: number
}

export default function HeaderButton(props: headerProps): ReactElement {
    const [spent, setCount] = useState<number>((props.pointsSpent !== undefined) ? props.pointsSpent : 0);
    const [total, setTotal] = useState<number>((props.pointsTotal !== undefined) ? props.pointsTotal : 150);

    useEffect(() => {
        setCount((props.pointsSpent !== undefined) ? props.pointsSpent : 75);
        setTotal((props.pointsTotal !== undefined) ? props.pointsTotal : 150);
    }, [props]);

    return <>
        <div 
        className ={props.class} 
        data-tip  ={(props.headerItem.index < 5) 
            ? `Pontos Gastos: ${spent}` : props.headerItem.name} 
        data-class={'header__button__toolTip'} 
        onClick={() => props.changeIndex(props.headerItem.index)} 
        >
            <img 
            src={props.headerItem.normalImg} 
            alt={props.headerItem.name} 
            className={'header__button__icon'} 
            />
            <span>{props.headerItem.name}</span>
            {props.headerItem.index < 5 
            ? <progress className="header__button__progressBar" value={spent}   max={total} /> 
            : <progress className="header__button__progressBar" value={0}       max={total} />}
        </div>
        <ReactTooltip />
    </>;
}