import { ReactElement, useState } from "react";
import ReactTooltip from "react-tooltip";

import Modal from "../../../../../../../Components/Modals/Modal";
import { EffectOption } from "../../../../../../../Types/CharactersTraits/EffectOption";

type optionsProps = { option: EffectOption }

export default function OptionDescriptionModal(props: optionsProps): ReactElement {
    const [show, setShow] = useState<boolean>(false);
    /**
     * 503516 Précognição, 503517 Póscognição, 
     */
    const longDescriptions: number[] = [503516, 503517];

    return <>
        <Modal title={`Efeito: ${props.option.name}`} closeButton={true} 
        show={show} onClose={() => setShow(false)} >
            <div className="effectModal" 
            dangerouslySetInnerHTML={{__html: props.option.description}} />
        </Modal>

        {(longDescriptions.includes(props.option.id)) 
        ?   <span style={{cursor: 'pointer'}} data-tip={"Clique para ver a descrição do efeito"} data-class='def_toolTipText' data-html={true} onClick={() => setShow(true)}>
                {props.option.name}
            </span>
        :   <span style={{cursor: 'pointer'}} data-tip={props.option.description} data-class='def_toolTipText' data-html={true} onClick={() => setShow(true)}>
                {props.option.name}
            </span>
        }
    <ReactTooltip />
    </>;
}