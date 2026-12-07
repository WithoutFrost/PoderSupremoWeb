import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";

import Feat from "../../../../../Types/CharactersTraits/Feature";
import RankField from "../RankField/RankField";
import './style.css';

interface Props {
    feature: Feat;
    onChange: any;
    onDelete: any;
}

/**
 * Para simular Modificadores, Opções de Poder e Características de
 * Veículos e Quartéis-Generais.
 */
export default function FeatTraitField(props: Props) {
    const [rank, setRank] = useState<number>(props.feature.rank);
    const [trait, setTrait] = useState<string>(props.feature.traitText);

	useEffect(() => {

	}, [props]);

    const changeTrait = (e: any) => {
		let _newTrait: string = e.target.value;
		let tempFeat: Feat = props.feature;
		tempFeat.traitText = _newTrait;
		setTrait(tempFeat.traitText);
		props.onChange(tempFeat);
    }

    const changeRank = (val: number) => {
        let tempFeat: Feat = props.feature;
        tempFeat.rank = val;
		setRank(tempFeat.rank);
        props.onChange(tempFeat);
    }

	const deleteFeature = () => { props.onDelete(props.feature); }

	function featureDescription(): string {
		if(props.feature.id === 4081) {
			let paragraphers: string[] = props.feature.description.split('</p>');

			let shortDescription: string = paragraphers[0] + paragraphers[1]
			+ '<p><i>Veja mais detalhes no painel de <b>Vantagens</b>.</i></p>';
			return shortDescription;
		}
		return props.feature.description;
	}

	/**
	 * As seções do feature conforme suas características.
	*/
	function featureSections(): ReactElement {
		// Com graduação e com descrição
		if(props.feature.ranked && props.feature.hasTrait) {
			return (<>
				<input
				type	 = 'text' 
				value	 = {trait} 
				onChange = {(e: any) => setTrait(e.target.value)}
				onBlur	 = {changeTrait}
				placeholder={props.feature.id === 7034 ? "Informe o Tamanho..." : ""}
				className= "feature-input-text"
				/>
				<div className="feature_rank__block"> 
					<RankField 
					min		= {1} 
					max		= {props.feature.maxRank} 
					rank	= {rank} 
					onChange= {changeRank} 
					/>
				</div>
			</>);
		}
		// Com graduação e sem descrição
		else if(props.feature.ranked && !props.feature.hasTrait) {
			return (<>
				<div className="feature_rank__block grid_span2"> 
					<RankField 
					min		= {1} 
					max		= {props.feature.maxRank} 
					rank	= {rank} 
					onChange= {changeRank} 
					/>
				</div>
			</>);
		}
		// Sem graduação e com descrição
		else if(!props.feature.ranked && props.feature.hasTrait) {
			return (<>
				<input 
				type	 = 'text' 
				className= "feature-input-text grid_span2"
				value	 = {trait} 
				onChange = {(e: any) => setTrait(e.target.value)}
				onBlur	 = {changeTrait}
				/>
			</>);
		}
		else return <><div className="grid_span2" /></>
	}

	return <>
		<div className="feature__block">
			<span 
			className	= "feature__name"
			data-tip	= {featureDescription()} 
			data-class	= "def_toolTipText"
			data-html	= {true}
			data-place	= {'bottom'} >
				{props.feature.name}
			</span>
			{featureSections()}
			<button onClick={deleteFeature} className="dangerButton">X</button> 
		</div>
		<ReactTooltip />
	</>;
}