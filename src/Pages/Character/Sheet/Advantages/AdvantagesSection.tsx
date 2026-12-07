import './style.css';
import { useState, useEffect } from 'react';
import Character from '../../../../Types/Character';
import { Advantage, ImprovedCritical, MinionSideKick } from '../../../../Types/CharactersTraits/Advantage';
import TextTrait from '../../../../Types/CharactersTraits/TextTrait';
import _AllAdvantagesList from '../../../../Database/Advantages';
import ImprovedCriticalField from './Components/ImprovedCritical/ImprovedCriticalField';
import EnhancedAdvantageField from './Components/EnhancedAdvantage/EnhancedAdvantageField';
import Modal from '../../../../Components/Modals/Modal';
import { findEnhancedAdvantages } from '../../../../Utils/FindInCharacter/FindEnhancements';
import FeatTraitField from '../Components/FeatTrait/FeatTraitField';
import { equipmentsSpent } from '../../../../Utils/GetPoints';
import { sortTraitList } from '../../../../Utils/TraitRendering/TraitsRendering';
import { _NotificationHub } from '../../../../Utils/TraitRendering/NotificationRendering';
import { toast } from 'react-toastify';
import AddTraitModal from '../../../../Components/Modals/AddTraitModal';
import LanguagesSection from './Languages/LanguagesSection';
import * as CharacterBuilder from '../../../../Utils/Builders-Factories/CharacterBuilder';
import { useDisplayContext } from '../../../../Components/Context/CharacterDisplayProvider';

interface Props {
    character?: Character;
    onChange: any;
}

export default function AdvantagesSection(props: Props) {
	const { character } = useDisplayContext();

	const [showModal, setShow] = useState<boolean>(false);
	const [advantages, setAdvantages] = useState<Advantage[]>(character.advantages);
	const [enhancedAdvantages, setEnhAdvantages] = useState<Advantage[]>(buildEnhancedAdvList());
	const [languages, setLanguages] = useState<TextTrait[]>(character.languages);
	
	// Atualizo a contagem.
	useEffect(() => { 
		setAdvantages([...character.advantages]);
		setLanguages([...character.languages]);
		setEnhAdvantages(buildEnhancedAdvList())
		minionSidekickUpdate();
	}, [character]);

	/**
	 * Adiciona Vantagem à lista de Vantagens.
	 * @param {number} advID ID da Vantagem.
	**/
    const addAdvantage = (advID: number): void => {
		let advantage: (Advantage|undefined) = CharacterBuilder.createAdvantage(advID);
    	let tempAdvantages: Advantage[] = advantages;

		if(!advantage) throw "ID de Vantagem incorreto.";

		tempAdvantages.push(advantage);
		props.onChange(tempAdvantages, character.languages);

		_NotificationHub.addedItemNotification('Vantagem', advantage.name, 'lista de vantagens');
    }

	/**
	 * Armazena alterações na Vantagem alterada.
	 * @param {Advantage} adv Vantagem Alterada
	**/
	const storeAdvantage = (adv: Advantage): void => {
		let tempAdvs: Advantage[] = advantages;		
		props.onChange(tempAdvs, character.languages);
	}

	/**
	 * Remove vantagem da lista
	 * @param {Advantage} adv Vantagem a ser removida
	**/
	const deleteAdvantage = (adv: Advantage): void => {
		let index: number;
		index = advantages.findIndex(elem => elem.id === adv.id && elem.instanceID === adv.instanceID);
		let popStore: (Advantage|undefined) = advantages[index];

		let tempAdvantages: Advantage[] = advantages;
		tempAdvantages.splice(index, 1);

		props.onChange(tempAdvantages, character.languages);
		
		toast.error(<>
            <div className="grid_display">
                <b>Vantagem "{popStore.name}" Removida</b>
                <span>Clique aqui para restaurá-lo.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            onClick: () => { if(popStore !== undefined) restoreAdvantage(popStore) },
            style: _NotificationHub.style
        });
	}

	/**
	 * Restaura Vantagem removida.
	 * @param {Advantage} advantage - Vantagem a ser restaurada
	**/
	const restoreAdvantage = (advantage: Advantage): void => {
		let tempAdvantages: Advantage[] = advantages;
		tempAdvantages.push(advantage);
		props.onChange(tempAdvantages, character.languages);

		_NotificationHub.restoredItemNotification('Vantagem', advantage.name, 'lista de Vantagens');
	}

	/**
	 * Monta a lista de vantagens aumentadas, acrescentando Equipamento no meio.
	 * @returns {Advantage[]} Lista de Vantagens aumentadas.
	**/
	function buildEnhancedAdvList(): Advantage[] {
		let advList: Advantage[] = findEnhancedAdvantages(character.powers);
		let equipmentSpent: number = equipmentsSpent(character);
		if(equipmentSpent > 0) {
			let equipRank: number = Math.ceil(equipmentsSpent(character)/5);
			advList.push({id: 4000, name: 'Equipamentos', rank: equipRank, description: 'A cada cinco pontos de Equipamentos investidos na janela de Equipamentos, é contabilizado 1 graduação na Vantagem Equipamento.', instanceID: -1, ranked: true, exclusive: true,hasTrait: true, traitText: '', maxRank: -1});
		}
		
		return advList;
	}

	/**
	 * Atualiza pontuação de Capangas e Parceiros.
	**/
	function minionSidekickUpdate(): void {

		for(let advantage of advantages) {
			if((advantage as MinionSideKick).character === undefined) continue;
			// Capanga
			if(advantage.id === 4037) {
				(advantage as MinionSideKick).character.totalPoints = (advantage.rank * 15);
			}
			// Parceiro
			if(advantage.id === 4074) {
				(advantage as MinionSideKick).character.totalPoints = (advantage.rank * 5);
			}
		}
	}

	/**
	 * Armazena a lista de idiomas.
	 * @param {TextTrait[]} lngList Lista de Idiomas.
	**/
	const storeLanguages = (lngList: TextTrait[]): void => {
		props.onChange(advantages, lngList);
	}

    return (<>
		<Modal title={"Adicionar Vantagem"}  closeButton={true} show={showModal} onClose={() => setShow(false)} >
			<AddTraitModal
			characterFeats 		= {character.advantages}
			filterList 			= {[]}
			unavaliableItens	= {(character.isMinion || character.isMorph) ? [4037, 4074] : []}
			sourceList 			= {_AllAdvantagesList}
			onSelected 			= {addAdvantage}
			/>
		</Modal>
        <section id="advantages_section">
			<header className="section__addButton__block">
				<button onClick={() => setShow(true)} className='section__addButton__button'>
					Adicionar Vantagem
				</button>
			</header> 
			
			<section className="advantages_section__table">
				{sortTraitList(advantages).map(
					(advantage: Advantage) => (advantage.id === 4039) ? 
					<ImprovedCriticalField 
					key = {advantage.id +"-"+ advantage.instanceID}
					advantage	= {advantage as ImprovedCritical} 
					onChange	= {storeAdvantage}
					onDelete	= {deleteAdvantage}
					/>
					: 
					<FeatTraitField 
					key			= {advantage.id +"-"+ advantage.instanceID} 
					feature		= {advantage} 
					onChange	= {storeAdvantage}
					onDelete	= {deleteAdvantage}
					/>
				)}
				
				{sortTraitList(enhancedAdvantages).map((elem: Advantage) => 
					<EnhancedAdvantageField 
					key 		= {elem.id} 
					advantage 	= {elem} 
					/>
				)}
			</section>

			<LanguagesSection languages = {languages} onChange = {storeLanguages} />

        </section>
		
   	</>);
}