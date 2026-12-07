import { useEffect, useState } from "react";
import Feat, { ListedFeat } from "../../Types/CharactersTraits/Feature";
import { shouldFilter } from "../../Utils/StringUtils";
import FilterHeader from "../Filter_Field/FilterHeader";
import ListedFeatButton from "./ListedFeatBt/ListedFeatButton";

interface Props {
    characterFeats: Feat[];
    sourceList: ListedFeat[];
    filterList: Feat[];
    unavaliableItens: number[];
    onSelected: any;
}

export default function AddTraitModal(props: Props){
    const [featDescription, setFeatDescription] = useState<string>(props.sourceList[0].description);
    const [selectedFeat, setSelectedFeat] = useState<ListedFeat | null>(props.sourceList[0] || null);
    const [baseFeats, setBaseFeats] = useState<Feat[]>(props.characterFeats);
    const [filterList, setFilterList] = useState<Feat[]>(props.filterList);
    const [unavaliableIDs, setUnavaliableList] = useState<number[]>(props.unavaliableItens)
    const [filterText, setFilterText] = useState<string>("");

    useEffect(() => {
        // As vantagens recebidas
        setBaseFeats(props.characterFeats);
        // Vantagens de Comparação Extras
        setFilterList(props.filterList);
        // Itens a serem não adicionados
        setUnavaliableList(props.unavaliableItens);
    }, [props]);

    /**
     * Encaminha para ser adicionado a característica em questão.
     * @param {number} featID ID da Característica.
    **/
    const addFeat = (featID: number) => {
        const feat = props.sourceList.find(elem => elem.id === featID);
        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
        if (feat) {
            setFeatDescription(feat.description);
            setSelectedFeat(feat);
            if (isMobile) {
                return;
            }
        }
        props.onSelected(featID);
    }

    /**
     * Apresenta a descrição da Característica listada.
     * @param {number} featID ID da Característica.
    **/
    const showDescription = (featID: number): void => {
        let feat: ListedFeat = props.sourceList.find(elem => elem.id === featID)!;
        if (feat === undefined) return;
        setSelectedFeat(feat);
        setFeatDescription(feat.description);
    }

    /**
     * Pergunto a lista de características se já tenho ela e ela é exclusiva.
     * @param {ListedFeature} feature Característica a ser pesquisada.
     * @returns {boolean}
    **/
    const containsFeature = (feature: ListedFeat): boolean => {
        let allfeatures = baseFeats.concat(filterList.filter((elem: Feat) => (!elem.ranked && elem.exclusive)));
        // Se está na lista dos Indisponíveis, cortar
        if(unavaliableIDs.includes(feature.id)) return false;

        let foundAdv = allfeatures.find(elem => elem.id === feature.id);
        if(foundAdv === undefined ) return true;
        if(foundAdv.exclusive) return false;
        else return true;
    }

    function htmlText(){ return {__html: featDescription}; }

    return(
        <div className="add_trait_modal">
            <div className="add_trait_wrapper">
                <FilterHeader text={filterText} changeText={setFilterText} />
                
                <div className="add_trait_wrapper__list">
                    {props.sourceList.filter(containsFeature).filter(
                        elem => shouldFilter(elem.name, filterText)
                    ).map(
                    (feature: ListedFeat) => <ListedFeatButton key={feature.id} feat={feature} addFeat={addFeat} mouseOver={showDescription} />)}
                </div>
            </div>
            <div className="add_trait_wrapper__description">
                {selectedFeat && (
                    <div className="mobile-preview-bar">
                        <strong className="mobile-preview-bar__title">{selectedFeat.name}</strong>
                        <button
                            type="button"
                            className="mobile-preview-add-btn"
                            onClick={() => props.onSelected(selectedFeat.id)}
                        >
                            + Adicionar
                        </button>
                    </div>
                )}
                <div dangerouslySetInnerHTML={htmlText()} />
            </div>
        </div>
    );
}