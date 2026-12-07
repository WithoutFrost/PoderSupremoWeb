import { useEffect, useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import Modal from "../../../../../../Components/Modals/Modal";
import EffectsModal from "../../../Powers/Components/Effects_Modal/EffectsModal";
import ListedPower from "../../../Powers/Components/Listed_Power/ListedPower";
import { _PowersManagement } from "../../../../../../Utils/PowerListManagment";

interface Props {
    powers: Power[];
    onChange: any;
}

export default function EquipmentPowersList(props: Props) {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [powerList, setList] = useState<Power[]>(props.powers);

    useEffect(() => { setList(props.powers); }, [props])

    /**
     * Adiciona um Efeito à lista de Poderes.
     * @param {number} effectID - ID do Efeito.
    */
    const addPower = (effectID: number) => {
        let tempPowers: Power[] = powerList;
        _PowersManagement.addEffect(tempPowers, effectID, "lista de poderes");
        // Precisei salvar aqui para não causar loop no UseEffect.
        // setList([...tempPowers]);
        props.onChange([...tempPowers]);
    }

    /**
     * Adiciona um Poder pronto à lista de Poderes.
     * @param {number} powerID - ID do Poder.
    */
    const addListedPower = (powerID: number) => {
        let tempPowers: Power[] = powerList;
        _PowersManagement.addPower(tempPowers, powerID, "lista de poderes");
        // Precisei salvar aqui para não causar loop no UseEffect.
        // setList([...tempPowers]);
        props.onChange([...tempPowers]);
    }

    /**
     * Adiciona um Poder copiado.
     * @returns {void}
    */
    const addCopiedPower = (): void => {
        let isInvalid: boolean = ((GlobalVars._CopiedPower !== undefined) && ([5042, 5043, 5046].includes(GlobalVars._CopiedPower.id)));
        let tempPowers: Power[] = powerList;
        _PowersManagement.addCopiedPower(tempPowers, isInvalid, 'Lista de Equipamentos', 'Arranjos, Múltiplos Efeitos e Dispositivos não são disponíveis para Equipamentos. Use Arranjo de Equipamentos ou Múltiplos Equipamentos.');
        // Precisei salvar aqui para não causar loop no UseEffect.
        // setList([...tempPowers]);
        props.onChange([...tempPowers]);
    }

    /**
     * Armazena Poder alterado.
     * @param {number} power - Poder Alterado.
    */
    const storePower = (power: Power) => {
        let powerIndex: number = powerList.findIndex(elem => elem.id === power.id);
        let tempPowers = powerList;
        tempPowers[powerIndex] = power;
        // Precisei salvar aqui para não causar loop no UseEffect.
        props.onChange(tempPowers);
        // setList([...tempPowers]);
    }

    /**
     * Remove poder da lista.
     * @param {number} powerID - ID do poder.
    */
    const deletePower = (powerID: number) => {
        let tempPowers = powerList;
        _PowersManagement.deletePower(tempPowers, powerID, () => props.onChange(tempPowers));
        // Precisei salvar aqui para não causar loop no UseEffect.
        props.onChange(tempPowers);
        // setList([...tempPowers]);

    }

    return(<>
        <Modal title={"Adicionar Poder"} closeButton={true} show={showModal} 
        onClose={() => setShowModal(false)} >
            <EffectsModal 
            storeCopiedPower= {addCopiedPower}
            invalidEffects  = {[5042, 5043, 5046]} 
            onListedSelected= {addListedPower}
            onSelected      = {addPower} />
        </Modal>

        <button className = "vehicleHQ__add_power_bt" onClick = {() => setShowModal(true)}>
            Adicionar Poder
        </button>
        
        <div className="vehicleHQ_modal__power_list">
            {sortTraitList(powerList).map(elem => 
                <ListedPower
                key         = {elem.id}
                power       = {elem}
                onChange    = {storePower} 
                onDelete    = {deletePower} 
                />
            )}
        </div>
    </>);
}