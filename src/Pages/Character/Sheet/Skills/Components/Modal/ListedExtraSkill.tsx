import { ReactElement } from "react";
import './style.css';

interface listedSkill {
    skillName: string;
    addSkill: any;
    mouseOver: any;
}

export default function ListedExtraSkill(props: listedSkill): ReactElement {
    return <>
    <div 
    className   = {"listed_skill__block"}
    onClick     = {() => props.addSkill()}
    onMouseOver = {() => props.mouseOver()}
    >
        <div className="listed_skill__header">
            <div> <span className="listed_skill__title">Adicionar {props.skillName}</span> </div>
        </div>
    </div>
    </>;
}