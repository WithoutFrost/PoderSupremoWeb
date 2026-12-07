import { ReactElement, useState } from "react";
import { _ExtendedSkills, _Skills } from "../../../../Database/Skills";
import Modal from "../../../../Components/Modals/Modal";
import './style.css';

interface Props { skillName: string }

export default function SkillDescription(props: Props): ReactElement  {
    const [show, setShow] = useState<boolean>(false);
    let skillName: string = '';
    let description: (string|undefined) = '';

    skillName = props.skillName;
    description = _ExtendedSkills.find(elem => elem[0] === skillName)![1];

    let paragraphers: string[] = description.split('</p>');

    let shortDescription: string = paragraphers[0] + paragraphers[1]
    + '<p><i>Clique aqui para mais informações sobre a perícia.</i></p>';


    return <>
        <Modal show={show} title={`Perícia: ${skillName}`} onClose={() => setShow(false)} >
            <div id="skill_description_modal" dangerouslySetInnerHTML={{__html: description}} />
        </Modal>

        <span 
        style       = {{cursor: 'pointer' }}
        data-tip    = {shortDescription} 
        data-class  = {'small_tooltip'} 
        data-html   = {true} 
        onClick     = {() => setShow(true)} 
        >
            <b>{skillName}</b>
        </span>
    </>;
}