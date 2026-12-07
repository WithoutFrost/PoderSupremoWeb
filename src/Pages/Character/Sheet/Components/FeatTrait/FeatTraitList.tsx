import { useEffect, useState } from "react"
import Feat, { ListedFeat } from "../../../../../Types/CharactersTraits/Feature";
import { sortTraitList } from "../../../../../Utils/TraitRendering/TraitsRendering";
import Modal from "../../../../../Components/Modals/Modal";
import FeatTraitField from "./FeatTraitField";
import './style.css';
import AddTraitModal from "../../../../../Components/Modals/AddTraitModal";

type equipFeatureProps = {
    modalName: string,
    parent: any,
    sourceList: ListedFeat[],
    featureList: Feat[],
    onChange: any
}

export default function FeatTraitList(props: equipFeatureProps) {
    const [showModal, setShow] = useState<boolean>(false);
    const [featureList, setList] = useState<Feat[]>(props.parent.features);

    useEffect(() => {
        setList([...props.featureList]);
    }, [props.featureList]);

    const AddFeature = (featID: number) => {
        let listedFeat = props.sourceList.find(elem => elem.id === featID);
        if(listedFeat === undefined) return;
        let tempFeatures = props.featureList;
        let _feature = new Feat(listedFeat);
        tempFeatures.push(_feature);

        sortTraitList(tempFeatures);

        props.onChange([...tempFeatures]);
        setList([...tempFeatures]);
    }

    const StoreFeature = (feat: Feat) => {
        let tempFeatures = props.featureList;
        let index = props.featureList.findIndex(elem => elem.id === feat.id
            && elem.instanceID === feat.instanceID);
        tempFeatures[index] = feat;

        props.onChange([...tempFeatures]);
        setList([...tempFeatures]);
    }

    const DeleteFeature = (feat: Feat) => {
        let tempFeatures = props.featureList;
        let index = props.featureList.findIndex(elem => elem.id === feat.id
            && elem.instanceID === feat.instanceID);
        tempFeatures.splice(index, 1);

        props.onChange([...tempFeatures]);
        setList([...tempFeatures]);
    }

    return(<>
        <Modal title={props.modalName} closeButton={true} show={showModal} 
        onClose={() => setShow(false)}>
            <AddTraitModal
            characterFeats  = {props.featureList} 
            filterList      = {[]}
            unavaliableItens= {[]}
            sourceList      = {props.sourceList} 
            onSelected      = {AddFeature} 
            />
        </Modal>
        <section className="feat_list__block">
            <div className="feat_list__addButton_block">
                <button onClick={() => setShow(true)}>{props.modalName}</button>
            </div>
            <div className="feat_list__list">
                {featureList.map(
                    elem => 
                    <FeatTraitField 
                    key     = {elem.id +"-"+ elem.instanceID} 
                    feature = {elem} 
                    onChange= {StoreFeature} 
                    onDelete= {DeleteFeature} 
                    />
                )}
            </div>
        </section>
    </>);

}