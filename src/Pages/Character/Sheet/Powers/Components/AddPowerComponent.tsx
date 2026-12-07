import { useState } from "react";
import Modal from "../../../../../Components/Modals/Modal";
import EffectsModal from "./Effects_Modal/EffectsModal";

type addPowerProps = {
    modalTitle: string,
    addPower: any,
    addCopied: any,
    addListed: any,
    invalidEffects: number[]
}

export default function AddPowerComponent(props: addPowerProps) {
    const [showModal, setShowModal] = useState<boolean>(false);

    return(<>
        <Modal title={props.modalTitle} closeButton={true} show={showModal} onClose={() => setShowModal(false)} >
            <EffectsModal 
            onSelected       = {props.addPower} 
            onListedSelected = {props.addListed}
            storeCopiedPower = {props.addCopied}
            invalidEffects   = {props.invalidEffects} 
            />
        </Modal>
        <button onClick={() => setShowModal(true)} className="addPower__button">
            {props.modalTitle}
        </button>
    </>);
}