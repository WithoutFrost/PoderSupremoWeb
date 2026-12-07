import { useEffect, useState } from "react";
import { Power } from "../../../../../../../../Types/CharactersTraits/Power";
import TextTrait from '../../../../../../../../Types/CharactersTraits/TextTrait';
import { IDSeed } from "../../../../../../../../Utils/IDGenerator";
import TextTraitComponent from "../../../../../../../../Components/Text_Trait/TextTraitComponent";
import './style.css';

type powerProps = { 
    power: Power,
    onChange: any
}

export default function DescriptorsComponent(props: powerProps) {
    const [descriptors, setDescriptors] = useState<TextTrait[]>(props.power.descriptors);

    useEffect(() => { setDescriptors(props.power.descriptors); }, [descriptors]);

    const addDescriptor = () => {
		let descriptorsInput = "Novo descritor...";
		let tempDescriptors: TextTrait[] = descriptors;
        tempDescriptors.push({id: IDSeed(), text: descriptorsInput})
        setDescriptors(tempDescriptors);
        props.onChange({...props.power, descriptors: tempDescriptors});
	}

	const storeDescriptor = (language: TextTrait) => {
        let tempDescriptors: TextTrait[] = descriptors;
		let index = descriptors.findIndex(elem => elem.id === language.id);
		tempDescriptors[index] = language;
        setDescriptors(tempDescriptors);
        props.onChange({...props.power, descriptors: tempDescriptors});
    }

    const removeDescriptor = (descriptorID: number) => {
		let tempDescriptors: TextTrait[] = descriptors;
        let index = descriptors.findIndex(elem => elem.id === descriptorID);
		tempDescriptors.splice(index, 1);
		setDescriptors(tempDescriptors);
        props.onChange({...props.power, descriptors: tempDescriptors});
	}

    function sortDescriptors(): TextTrait[] {
        return descriptors.sort(
            (descA, descB) => {return descA.text.localeCompare(descB.text)});
    }

    return(<>
        <div className="descriptors-field">
            <button onClick={addDescriptor}>Adicionar Descritor</button>
            <div className="descriptors-table">
                {sortDescriptors().map((elem: TextTrait) => 
                <TextTraitComponent
                key			= {elem.id} 
                textTrait	= {elem} 
                onChange	= {storeDescriptor} 
                onDelete	= {removeDescriptor} 
                removable   = {true}
                />)}
            </div>
        </div>
    </>);
}