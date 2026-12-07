import { useEffect, useState } from "react";
import { useDisplayContext } from "../../../../Components/Context/CharacterDisplayProvider";
import Character from "../../../../Types/Character";
import { Complication } from "../../../../Types/CharactersTraits/Complication";
import { IDSeed } from "../../../../Utils/IDGenerator";
import ComplicationComponent from "./Complication/ComplicationComponent";
import './style.css';

interface Props {
    character?: Character,
    onChange: any
}

export default function ComplicationsSection(props: Props) {
    const { character } = useDisplayContext();
    const [complications, setComplications] = useState<Complication[]>(character.complications);

    useEffect(() => { setComplications([...character.complications]); }, [character]);

    /**
     * Adiciona Complicação.
    */
    const addComplication = (): void => {
        let tempComp = complications;
        tempComp.push({ id: IDSeed(), title: "- Nova Complicação -", description: ""});
        props.onChange(tempComp);
    }

    /**
     * Armazena alteração na Complicação.
     * @param {Complication} comp - Complicação Alterada.
    */
    const storeComplication = (comp: Complication): void => {
        let tempComp = complications;
        let index = tempComp.findIndex(elem => elem.id === comp.id);
        tempComp[index] = comp;
        props.onChange(tempComp);
    }

    /**
     * Remove complicação da lista.
     * @param {number} id - ID da Complicação
    */
    const deleteComplication = (id: number): void => {
        let tempComp = complications;
        let index = tempComp.findIndex(elem => elem.id === id);
        tempComp.splice(index, 1);
        props.onChange(tempComp);
    }

    /**
     * Organiza Complicações por Nome.
     * @returns {Complication[]} - Lista de Complicações, organizada.
    */
    function sortComplications(): Complication[] {
        return complications.sort(
            (compA, compB) => {return compA.title.localeCompare(compB.title)}
        );
    }

    return(<>
        <div id="complications__body">
            <div className="section__addButton__block">
                <button onClick={addComplication} className='section__addButton__button'>
                    Adicionar Complicação
                </button>
            </div>
            
            <div id="complications__body__list">
                {sortComplications().map(
                    elem => <ComplicationComponent 
                    key         = {elem.id} 
                    complication= {elem}
                    onChange    = {storeComplication}
                    onDelete    = {deleteComplication}
                />)}
            </div>
        </div>
    </>);
}