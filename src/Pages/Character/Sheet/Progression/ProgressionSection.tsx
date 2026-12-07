import { useEffect, useState } from "react";
import { useDisplayContext } from "../../../../Components/Context/CharacterDisplayProvider";
import Character from "../../../../Types/Character";
import { Journal } from "../../../../Types/CharactersTraits/Journal";
import { getPowerLevel } from "../../../../Utils/NPCCalculation";
import JournalComponent from "./Journal/JournalComponent";
import './style.css';

interface Props {
    character?: Character;
    onChange: any;
}

export default function ProgressionSection(props: Props) {
    const { character } = useDisplayContext();
    const [journals, setJournals] = useState<Journal[]>(character.journals);

    useEffect(() => { setJournals([...character.journals]); }, [character]);

    // Atualiza caso troque de personagens.
    useEffect(() => { setJournals([...character.journals]); }, [character]);

    const addProgression = () => {
        let _newJournal: Journal = new Journal();
        _newJournal.date = '01-01-2022';
        let tempJournals: Journal[] = journals;
        tempJournals.push(_newJournal);

        setJournals([...tempJournals]);
        props.onChange(tempJournals);
    }

    function sumPowerPoints(): number {
        let journalsPP: number = journals.reduce((total, journal) => {
            return total + ((journal.active) ? journal.powerPoints : 0); }, 0);
        let powerPoints: number = (character.pointsPerLevel * character.powerLevel);
        return (journalsPP + powerPoints);
    }

    const storeJournal = (journal: Journal) => {
        let tempJournals = journals;
        let index: number = journals.findIndex(elem => elem.id === journal.id);
        tempJournals[index] = journal;

        setJournals([...tempJournals]);
        props.onChange(tempJournals);
    }

    const deleteJournal = (id: number) => {
        let tempJournals = journals;
        let index: number = journals.findIndex(elem => elem.id === id);
        tempJournals.splice(index, 1);

        setJournals([...tempJournals]);
        props.onChange(tempJournals);
    }

    return(<>
        <div id="progression_section">
            <span id="progression_section__text">Seu herói começou no Nível de Poder {character.powerLevel} e agora está no NP {getPowerLevel(character)} com {sumPowerPoints()} Pontos de Personagem.</span>
            <button onClick={addProgression} className="section__addButton__button">
                Adicionar Progressão
            </button>
            <div id="journals__list">
                {journals.map(elem => <JournalComponent key={elem.id} journal={elem} onChange={storeJournal} onDelete={deleteJournal} />)}
            </div>
        </div>
    </>);
}