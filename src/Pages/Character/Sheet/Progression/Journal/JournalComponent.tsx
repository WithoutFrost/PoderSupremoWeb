import { useState } from "react";
import { Journal } from "../../../../../Types/CharactersTraits/Journal";
import RankField from "../../Components/RankField/RankField";
import './style.css';

type JournalProps = { 
    journal: Journal,
    onChange: any,
    onDelete: any
}

export default function JournalComponent(props: JournalProps) {
    const [title, setTitle]             = useState<string>(props.journal.title);
    const [description, setDescription] = useState<string>(props.journal.description);
    const [active, setActive]           = useState<boolean>(props.journal.active);
    const [powerLevel, setPL]           = useState<number>(props.journal.powerLevel);
    const [powerPoints, setPP]          = useState<number>(props.journal.powerPoints);
    const [date, setDate]               = useState<string>(props.journal.date);
    const [cssClass, setClass]          = useState<string>('journal_item')

    /**
     * Troca e armazena o título do jornal.
     * @param {any} e - e de Evento. Input de texto.
    */
    const changeTitle = (title: string) => {
        let tempJournal: Journal = props.journal;
        tempJournal.title = title;
        props.onChange(tempJournal);        
    }

    /**
     * Troca e armazena a descrição do jornal.
     * @param {any} e - e de Evento. Textarea.
    */
    const changeDescription = (description: string) => {
        let tempJournal: Journal = props.journal;
        tempJournal.description = description;
        props.onChange(tempJournal);
    }

    /**
     * Troca a data da sessão do jornal.
     * @param {string} _date - Novo valor de data.
    */
    const changeDate = (_date: string) => {
        let tempJournal: Journal = props.journal;
        tempJournal.date = _date;
        props.onChange(tempJournal);
    }

    /**
     * Muda se o jornal está ativo, somando as alterações dele.
     * @param {boolean} isActive 
    */
    const changeActive = (isActive: boolean) => {
        let tempJournal: Journal = props.journal;
        tempJournal.active = isActive;
        setActive(tempJournal.active);
        props.onChange(tempJournal);
    }

    /**
     * Troca o Nível de Poder do jornal.
     * @param {number} _powerLevel - Novo valor de Nível de Poder.
    */
    const changePL = (_powerLevel: number) => {
        let tempJournal: Journal = props.journal;
        tempJournal.powerLevel = _powerLevel;
        setPL(tempJournal.powerLevel);
        props.onChange(tempJournal);
    }

    /**
     * Troca os Pontos de Personagem ganhos do jornal.
     * @param {number} _powerPoints - Novo valor dos Pontos de Personagem.
    */
    const changePP = (_powerPoints: number) => {
        let tempJournal: Journal = props.journal;
        tempJournal.powerPoints = _powerPoints;
        setPP(tempJournal.powerPoints);
        props.onChange(tempJournal);
    }

    /**
     * Remove jornal de progresso.
    */
    const deleteJournal = () => { 
        setClass('journal_item--delete');
        // Deixando timing para terminar a animação de remoção.
        const timeoutDelComp = setTimeout(() => props.onDelete(props.journal.id), 500);
        return () => clearTimeout(timeoutDelComp);
    }

    return(<>
        <div className={cssClass}>
            <div>
                <input 
                type    = {'text'} 
                value   = {title} 
                onChange= {(e: any) => setTitle(e.target.value)}
                onBlur  = {(e: any) => changeTitle(e.target.value)}
                placeholder="Título" 
                className="journal_title"
                />

                <span>Data do Jogo:{" "}</span>
                <input 
                type    = {"date"} 
                value   = {date}
                required pattern={"[0-9]{4}-[0-9]{2}-[0-9]{2}"}
                onChange= {(e: any) => setDate(e.target.value)}
                onBlur  = {(e: any) => changeDate(e.target.value)}
                className="journal_date"
                />
            </div>

            <div className="journal_item__column">    
                <span className="journal__number_headers">NP:</span>
                <RankField 
                min     = {0}
                max     = {100} 
                rank    = {powerLevel} 
                onChange= {changePL}
                />
                
                <span className="journal__number_headers">PP:</span>
                <RankField 
                min     = {0} 
                max     = {100} 
                rank    = {powerPoints} 
                onChange= {changePP} 
                />
            </div>

            <div className="grid_display grid_center">
                <span className="journal__number_headers">Ativo?</span>
                <input type={'checkbox'} checked={active} onChange={() => changeActive(!active)} />
            </div>

            <div><button onClick={deleteJournal} className="dangerButton">X</button></div>

            <div className="grid_span4">
                <textarea 
                value   = {description} 
                onChange= {(e: any) => setDescription(e.target.value)}
                onBlur  = {(e: any) => changeDescription  (e.target.value)}
                className="journal_description"
                placeholder= {"Descrição do Progresso"}
                />
            </div>
        </div>
    </>);
}