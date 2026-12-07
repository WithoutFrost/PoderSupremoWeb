import { useEffect, useState } from "react";
import Trait from "../../../../../../Types/CharactersTraits/Trait";
import { EnhancedTrait } from "../../../../../../Types/CharactersTraits/Power";
import { Advantage } from "../../../../../../Types/CharactersTraits/Advantage";
import TraitEnhancement from "../../../../../../Types/CharactersTraits/TraitEnhancement";
import _AllAdvantagesList from "../../../../../../Database/Advantages";
import { makeAdvByID } from "../../../../../../Utils/CreationFactory";
import { powerRankDisplay } from "../../../../../../Utils/TraitRendering/PowerRendering";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import Modal from "../../../../../../Components/Modals/Modal";
import PowerParameters from "../../View/PowerParameters";
import EnhancedAdvantagesList from "../../Components/Enhanced_Advantages/EnhancedAdvantagesList";
import TraitSelection from "./Components/TraitSelection";
import { PowerTotal } from "../../View/PowerTotal";
import AddTraitModal from "../../../../../../Components/Modals/AddTraitModal";
import TitleHeader from "../../View/Headers/Components/TitleHeader";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import './style.css';

interface powerProps { 
    power: EnhancedTrait;
    storePower: any;
    onDelete: any;
}

export default function EnhancedTraitComponent(props: powerProps){
    const { character } = useDisplayContext();
    
    const [showModal, setShowModal] = useState<boolean>(false);
    const [rankDisplay, setRankDisplay] = useState<number>(powerRankDisplay(props.power));
    
    const [localEnhancedTraits, setLocalEnhancedTraits] = useState<TraitEnhancement[]>((props.power as EnhancedTrait).enhancedTraits);
    const [localEnhancedAdvantages, setLocalEnhancedAdvantages] = useState<Advantage[]>(props.power.enhancedAdvantages);

    const [showModifications, setShowMods] = useState<boolean>(true);
    const [showAdvantages, setShowAdv] = useState<boolean>(true);
    
    const traitList: Trait[] = (
        sortTraitList((character.abilities as Trait[]).concat(
            character.defenses as Trait[],
            character.skills as Trait[], 
            character.extraSkills as Trait[]
        ))
    );

    useEffect(() => {
        setRankDisplay(powerRankDisplay(props.power));
    }, [localEnhancedTraits, localEnhancedAdvantages]);

    /**
     * Abre opção de seleção de característica a ser modificada.
    **/
    const openOption = () => {
        let tempEnhancedTraits = localEnhancedTraits;
        let enhancedTrait = new TraitEnhancement(-1, '');
        tempEnhancedTraits.push(enhancedTrait);

        setLocalEnhancedTraits([...tempEnhancedTraits]);
    }

    /**
     * Adiciona uma nova vantagem
     * @param {number} advID - ID da Vantagem.
    **/
    const addAdvantage = (advID: number) => {
        let _newAdv: Advantage = makeAdvByID(advID);
    	let tempAdvantages: Advantage[] = localEnhancedAdvantages;
    	tempAdvantages.push(_newAdv)
    	// Re order
        
        let tempPower = props.power;
        tempPower.enhancedAdvantages = tempAdvantages;

        setLocalEnhancedAdvantages([...tempAdvantages]);
        props.storePower(tempPower);
    }

    /**
     * Armazena alteração em Modificação de Característica.
     * @param {TraitEnhancement} changedTrait - Característica Modificada.
    **/
    function storeModification(changedTrait: TraitEnhancement) {
        let tempPower = props.power;
        let traitIndex;
        let traitID: number = Number(changedTrait.id);

        traitIndex = localEnhancedTraits.findIndex(elem => (elem.id === traitID));

        let tempLocalTraits = localEnhancedTraits;
        tempLocalTraits[traitIndex] = {...changedTrait};

        tempPower.enhancedTraits = [...tempLocalTraits];        

        setLocalEnhancedTraits([...tempLocalTraits]);
        props.storePower(tempPower);
    }

    /**
     * Remove Modificação.
     * @param {TraitEnhancement} enhancedTrait - Característica a ser removida.
    **/
    const deleteModification = (enhancedTrait: TraitEnhancement) => {
        let tempPower = props.power;

        let traitIndex: number;
        traitIndex = localEnhancedTraits.findIndex(elem => elem.id === enhancedTrait.id);

        let tempLocalTraits = localEnhancedTraits;
        tempLocalTraits.splice(traitIndex, 1);
        tempPower.enhancedTraits = [...tempLocalTraits];

        setLocalEnhancedTraits([...tempLocalTraits]);
        props.storePower(tempPower);
    }

    return(<>
        <Modal title={"Adicionar Vantagem"} closeButton={true} show={showModal} 
        onClose={() => setShowModal(false)}>
            <AddTraitModal
            characterFeats  = {localEnhancedAdvantages}
            filterList 	    = {character.advantages}
            unavaliableItens= {(character.isMinion) ? [4037, 4074] : []}
            sourceList 	    = {_AllAdvantagesList}
            onSelected 	    = {addAdvantage} 
            />
        </Modal>

        <header className="grid_span3">
            <TitleHeader power={props.power} storePower={props.storePower} />
        </header>
        <header className="static_powerRank_block grid_display2">
            <div className="static_powerRank_block_items">
                <b>Grad.</b>
                <span className="power_rank__total">{rankDisplay}</span>
            </div>
            <PowerTotal power={props.power} />
        </header>

        <PowerParameters power={props.power} />

        {showModifications && <>
        <div className="enhanced_mod__sectionTitle">
            <button onClick={openOption} className="addPower__button">
                Adicionar Modificação de Característica
            </button>
        </div>

        <div className="enhanced_trait_table">
            {localEnhancedTraits.map(
                (elem: TraitEnhancement) => 
                <TraitSelection 
                key      = {elem.id} 
                trait    = {elem} 
                traitList= {traitList} 
                onChange = {storeModification} 
                onDelete = {deleteModification}
                />
            )}
        </div>
        </>}

        <div className="grid_span5">
            <span>Mostrar Modificações</span> 
            <input 
            type    ={'checkbox'} 
            checked ={showModifications} 
            onChange={(e: any) => setShowMods(!showModifications)}
            />
        </div>

        {showAdvantages && <>

        <div className="enhanced_trait__advantages">
            <EnhancedAdvantagesList 
            showTitle   = {false} 
            power       = {props.power} 
            onChange    = {props.storePower}
            />
        </div>
        </>}

        <div className="grid_span5">
            <span>Mostrar Vantagens</span> 
            <input 
            type    ={'checkbox'} 
            checked ={showAdvantages} 
            onChange={(e: any) => setShowAdv(!showAdvantages)}
            />
        </div>

        
    </>);
}