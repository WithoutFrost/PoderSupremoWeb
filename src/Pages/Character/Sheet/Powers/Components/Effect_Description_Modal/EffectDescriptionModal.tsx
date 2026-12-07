import { ReactElement, useState } from "react";
import { Effect } from "../../../../../../Types/CharactersTraits/Effect";
import Modal from "../../../../../../Components/Modals/Modal";
import { findEffect, findEffectName } from "../../../../../../Utils/FindInCharacter/FindPower";
import './style.css';

type effectProps = { effectID: number }

export default function EffectDescriptionModal(props: effectProps): ReactElement {
    const [show, setShow] = useState<boolean>(false);
    const effect: (Effect|undefined) = findEffect(props.effectID);
    const effectName = findEffectName(props.effectID);

    return <>
        <Modal title={`Efeito: ${effectName}`} closeButton={true} show={show} onClose={() => setShow(false)} >
            <div className="effectModal">
                {effect?.descriptionElement}
            </div>
        </Modal>
        <small 
        className   = {"effect_selectable"}
        data-tip    = {"Clique para ver a descrição do efeito"}
        data-class  = {'def_toolTipText'}
        data-html   = {true} 
        onClick     = {() => setShow(true)}
        style       = {{cursor: 'pointer'}} 
        >
            <span><b>Efeito:</b> {effectName}</span>
        </small>
    </>;
}