import { useState } from "react";
import Modal from "../../../../../Components/Modals/Modal";
import AddEquipmentModal from "../AddEquipmentModal";

interface Props {
    modalTitle: string;
    addEquipment: any;
    addCopied?: any;
    filterList?: number[];
}

export default function AddEquipmentButtonModal(props: Props) {
    const [showModal, setShowModal] = useState<boolean>(false);

    return(<>
    <Modal title={props.modalTitle} closeButton={true} show={showModal} onClose={() => setShowModal(false)} >
        <AddEquipmentModal
        addCopied   = {props.addCopied}
        onSelected  = {props.addEquipment} 
        filterList  = {props.filterList}
        />
    </Modal>
    <button className="w_100 def_border def_fs" onClick={() => setShowModal(true)}>Adicionar</button>
    </>);
}