import { useState } from "react";
import FilterHeader from "../../../../../../../Components/Filter_Field/FilterHeader";
import { ListedEffectOption } from "../../../../../../../Types/CharactersTraits/EffectOption";
import { PowerOptions } from "../../../../../../../Types/CharactersTraits/Power";
import { containsEffectOption } from "../../../../../../../Utils/FindInCharacter/FindPower";
import { shouldFilter } from "../../../../../../../Utils/StringUtils";
import ListedEffectOptionBt from "./ListedEffectOption/ListedEffectOptionBt";

interface Props {
    power: PowerOptions;
    options: ListedEffectOption[];
    onSelected: any;
}

export default function EffectsOptionsModal(props: Props) {
    const [effectOptionDesc, setEffectOptionDesc] = useState<string>("");
    const [optionList] = useState<ListedEffectOption[]>(props.options);
    const [filterText, setFilterText] = useState<string>("");

    const showDescription = (effectOptionID: number) => {
        let option: (ListedEffectOption | undefined) = optionList.find(elem => elem.id === effectOptionID);
        if (option === undefined) return;
        setEffectOptionDesc(option.description);
    }

    const addOption = (effectOptionID: number) => {
        let option: (ListedEffectOption | undefined) = optionList.find(elem => elem.id === effectOptionID);
        props.onSelected(option);
    }

    function effectOptionDescText() { return {__html: effectOptionDesc}; }

    /**
     * Informo para a lista no Modal se contém a opção.
     * @param {any} option Opção a ser conferida.
     * @returns {boolean}
    **/
    const listContainsOption = (option: any) => {
        let tempPowerOptions = props.power.powerOptions;
        let foundOption = tempPowerOptions.find(elem => elem.id === option.id);
        if(foundOption === undefined) return false;
        if(foundOption.exclusive) return true;
        else return false;
    }

    /**
     * Para eu ter "Idiomas: Ler Todos Idiomas", preciso ter a opção Idiomas.
     * @param {number} optID - ID da Opção.
     * @returns {boolean}
    */
    function avaliableReadAllLG(optID: number): boolean {
        if(optID === 500706) { return !containsEffectOption(props.power, 500703) }
        return false;
    }

    return(
        <div className="add_trait_modal">
            <div className="add_trait_wrapper">
                <FilterHeader text={filterText} changeText={setFilterText} />

                <div className="add_trait_wrapper__list">
                    {optionList.filter(
                        elem => shouldFilter(elem.name, filterText)
                   ).map( 
                       (option: ListedEffectOption) => 
                       <ListedEffectOptionBt 
                       key      = {option.id}
                       option   = {option}
                       addOption= {addOption}
                       contains = {listContainsOption(option)}
                       isInvalid= {avaliableReadAllLG(option.id)}
                       mouseOver= {showDescription}
                       />
                    )}
                </div>
            </div>
            <div className="add_trait_wrapper__description">
                <div dangerouslySetInnerHTML={effectOptionDescText()} />
            </div>
        </div>
    );
}