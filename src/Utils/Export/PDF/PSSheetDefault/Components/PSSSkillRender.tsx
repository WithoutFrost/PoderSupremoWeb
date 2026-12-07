import { ReactElement } from "react";
import { SkillData } from "../../Utils/Types/CharacterDataTypes";

interface Props { 
    skill: SkillData;
    style: React.CSSProperties;
}

export default function PSSSkillRender(props: Props): ReactElement {
    const skill = props.skill;
    
    switch(skill.name) {
        default: return <>
        <div className="ps_skill-item" style={props.style}>
            <header>{skill.name}</header>
            <div>{skill.total}</div>
            <div>{skill.rank}</div>
            <div>{skill.abiValues}</div>
            <div>{skill.otherValues}</div>
        </div>
        </>;
        case 'Combate À Distância': 
        case 'Combate Corpo-a-corpo': 
        case 'Especialidades': return <header style={props.style} className="grid_span5">{skill.name}</header>
    }
    
}