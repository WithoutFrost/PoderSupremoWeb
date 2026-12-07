import { ReactElement, useState } from "react";
import _AllAdvantagesList from "../../../../../../Database/Advantages";
import Character from "../../../../../../Types/Character";
import { Advantage, ImprovedCritical } from "../../../../../../Types/CharactersTraits/Advantage";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { makeAdvByID } from "../../../../../../Utils/CreationFactory";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import FeatTraitField from "../../../Components/FeatTrait/FeatTraitField";
import Modal from "../../../../../../Components/Modals/Modal";
import ImprovedCriticalField from "../../../Advantages/Components/ImprovedCritical/ImprovedCriticalField";
import AddTraitModal from "../../../../../../Components/Modals/AddTraitModal";
import './style.css';
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";

type powerAdvProps = {
    power: Power,
    onChange: any
    showTitle?: boolean
}

export default function EnhancedAdvantagesList(props: powerAdvProps): ReactElement {
    const { character } = useDisplayContext();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [localEnhancedAdvantages, setLocalEnhancedAdvantages] = useState<Advantage[]>(props.power.enhancedAdvantages); 

    /**
     * Adiciona uma nova vantagem
     * @param {number} advID - ID da Vantagem.
     */
     const addAdvantage = (advID: number) => {
        let _newAdv: Advantage = makeAdvByID(advID);
    	let tempAdvantages: Advantage[] = localEnhancedAdvantages;
    	tempAdvantages.push(_newAdv)
    	// Re order
        
        let tempPower = props.power;
        tempPower.enhancedAdvantages = tempAdvantages;

        setLocalEnhancedAdvantages([...tempAdvantages]);
        props.onChange(tempPower);
    }

    /**
     * Armazena alterações na vantagem.
     * @param {Advantage} adv - Vantagem alterada.
     */
    const storeAdvantage = (adv: Advantage) => {
        let index: number;
        let tempPower = props.power;
        let tempEnhancedAdv = props.power.enhancedAdvantages;
		index = tempEnhancedAdv.findIndex(elem => elem.id === adv.id 
            && elem.instanceID === adv.instanceID);
		tempEnhancedAdv[index] = {...adv};
        
        setLocalEnhancedAdvantages([...tempEnhancedAdv]);
        props.onChange(tempPower);
	}

    /**
     * Delete Vantagem
     * @param {Advantage} adv - Vantagem a ser deletada.
     */
    const deleteAdvantage = (adv: Advantage) => {
		let delIndex: number;
        let tempEnhancedAdv = props.power.enhancedAdvantages;

		delIndex = tempEnhancedAdv.findIndex(elem => elem.id === adv.id 
                && elem.instanceID === adv.instanceID);

		let tempAdvantages = tempEnhancedAdv;
		tempAdvantages.splice(delIndex, 1);

		let tempPower = props.power;
        tempPower.enhancedAdvantages = tempAdvantages;

        setLocalEnhancedAdvantages([...tempAdvantages]);
        props.onChange(tempPower);
	}

    return <>
        <Modal title={"Adicionar Vantagem"} closeButton={true} show={showModal} onClose={() => setShowModal(false)}>
            <AddTraitModal
            characterFeats  = {localEnhancedAdvantages}
            filterList 	    = {character.advantages}
            unavaliableItens= {(character.isMinion) ? [4037, 4074] : []}
            sourceList 	    = {_AllAdvantagesList}
            onSelected 	    = {addAdvantage} 
            />
        </Modal>
        
        {props.showTitle && <div className="enhanced_adv__sectionTitle">
            <span className="power_element__sectionTitles">Lista de Vantagens</span>
        </div>}
        
        <div className="enhanced_adv__sectionTitle">
            <button onClick={() => setShowModal(true)} className="addPower__button">
                Adicionar Vantagem
            </button>
        </div>

        <div className="enhanced_advantages_section__table">
            {sortTraitList(localEnhancedAdvantages).map(
                (advantage: Advantage) => (advantage.id === 4039) ? 
                <ImprovedCriticalField key = {advantage.id +"-"+ advantage.instanceID}
                    advantage	= {advantage as ImprovedCritical} 
                    onChange	= {storeAdvantage}
                    onDelete	= {deleteAdvantage}
                />
                : <FeatTraitField 
                    key			= {advantage.id +"-"+ advantage.instanceID} 
                    feature	    = {advantage} 
                    onChange	= {storeAdvantage}
                    onDelete	= {deleteAdvantage}
                />
            )}                
        </div>
    </>;
}