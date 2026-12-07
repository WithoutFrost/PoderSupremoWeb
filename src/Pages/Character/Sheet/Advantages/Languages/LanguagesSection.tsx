import { useEffect, useState } from "react";
import TextTraitComponent from "../../../../../Components/Text_Trait/TextTraitComponent";
import TextTrait from "../../../../../Types/CharactersTraits/TextTrait";
import { languageSpent } from "../../../../../Utils/GetPoints";
import { IDSeed } from "../../../../../Utils/IDGenerator";
import './style.css';

type Props = {
    languages: TextTrait[]
    onChange: any
}

export default function LanguagesSection(props: Props) {
    const [languages, setLanguages] = useState<TextTrait[]>(sortLanguages(props.languages).slice());
	const [defaultLanguage, setDefaultLanguage] = useState<TextTrait>(props.languages[0]);
	const [languageCost, setLanguageCost] = useState<number>(languageSpent(props.languages));

    useEffect(() => {
        setLanguages(sortLanguages(props.languages).slice());
        setDefaultLanguage(props.languages[0]);
        setLanguageCost(languageSpent(props.languages));
    })

    /**
     * Organiza a lista de Idiomas.
     * @param {TraitText[]} languages 
     * @returns {TraitText[]}
    **/
    function sortLanguages(languages: TextTrait[]): TextTrait[] {
		let tempLanguages = [languages[0]].concat(languages.slice(1).sort((lngA, lngB) => {return lngA.text.localeCompare(lngB.text)}));
		return tempLanguages;
	}

    /**
	 * Adiciona Idioma na lista de idiomas.
	*/
	const addLanguage = (): void => {
		let languageInput = "Novo idioma";
		let tempLanguages: TextTrait[] = languages;
        tempLanguages.push({id: IDSeed(), text: languageInput});

		let lgCost : number;
		lgCost = languageSpent(tempLanguages);
		
		setLanguageCost(lgCost);
        setLanguages([...tempLanguages]);

		props.onChange(tempLanguages);
	}


	/**
	 * Armazena novo idioma em idioma existente.
	 * @param {TextTrait} language - Idioma Alterado
	*/
	const storeLanguage = (language: TextTrait) => {
        let tempLanguages: TextTrait[] = languages;
		let index = tempLanguages.findIndex(elem => elem.id === language.id);
		tempLanguages[index] = language;

        setLanguages([...tempLanguages]);
		props.onChange(tempLanguages);
    }

	/**
	 * Remove idioma da lista.
	 * @param {number} languageID - ID do Idioma.
	*/
	const deleteLanguage = (languageID: number) => {
		let tempLanguages: TextTrait[] = languages;
		let index = tempLanguages.findIndex(elem => elem.id === languageID);
		tempLanguages.splice(index, 1);
		
		let lgCost : number;
		lgCost = languageSpent(tempLanguages);
		lgCost = Math.ceil(lgCost);

		setLanguageCost(lgCost);

        setLanguages([...tempLanguages]);

		props.onChange(tempLanguages);
	}

    return <>
    <div className="section__header__text" id="languages-header">
        <span>
            Idiomas ({languageCost} pontos/{languages.length} idiomas)
        </span>
    </div>

    <div className="section__addButton__block">
        <button onClick={addLanguage} className='section__addButton__button'>
            Adicionar Idiomas
        </button>
    </div>
    
    <div id="languages-table">
        <TextTraitComponent
        key			= {defaultLanguage.id}
        textTrait	= {defaultLanguage}
        onChange	= {storeLanguage}
        onDelete	= {deleteLanguage}
        />

        {languages.slice(1).map(
            (language: TextTrait) => 
            <TextTraitComponent
            key			= {language.id}
            textTrait	= {language}
            onChange	= {storeLanguage}
            onDelete	= {deleteLanguage}
            removable   = {true}
            />
        )}
    </div>
    </>;
}