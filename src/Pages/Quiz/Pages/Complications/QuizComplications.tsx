import { ReactElement, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { _ComplicationsShortExamples, _MotivationsShortExamples } from "../../../../Database/Complications";
import Character from "../../../../Types/Character";
import { Complication } from "../../../../Types/CharactersTraits/Complication";
import Portfolio from "../../../../Types/Portfolio";
import { QuizChoices } from "../../../../Types/QuizChoices";
import { IDSeed } from "../../../../Utils/IDGenerator";
import { quizCharName } from "../../../../Utils/Quiz/QuizUtils";
import './style.css';


export default function QuizComplications(): ReactElement {
    const location = useLocation();
    const navigation = useNavigate();

    const [motivationList, setMotList] = useState<number[]>([]);
    const [complicationsList, setCompList] = useState<number[]>([]);

    /**
     * Adicionar Motivação.
     * @param {number} index - Index da Motivação no _MotivationsShortExamples
    **/
    function addMotivation(item: number): void {
        let tempSelected: number[] = motivationList;
        if(tempSelected.includes(item)) {
            let index = tempSelected.findIndex(elem => elem === item);
            tempSelected.splice(index, 1);
        }
        else { tempSelected.push(item); }
        
        setMotList([...tempSelected]);
    }

    /**
     * Adicionar complicação.
     * @param {number} index - Index da Complicação no _ComplicationsShortExamples
    **/
    function addComplication(item: number): void {
        let tempSelected: number[] = complicationsList;
        if(tempSelected.includes(item)) {
            let index = tempSelected.findIndex(elem => elem === item);
            tempSelected.splice(index, 1);
        }
        else { tempSelected.push(item); }
        
        setCompList([...tempSelected]);
    }

    /**
     * Vai para próxima página
    **/
    const toPersonalPage = (): void => {
        if(!(location.state as any)) {
            // Seria legal um popUp de erro.
            navigation('/quiz');
        }
        let port: Portfolio = (location.state as any).port;
        let choices: QuizChoices = (location.state as any).choices;

        let characterComplications: Complication[] = [];
        for(let index of motivationList) {
            characterComplications.push({
                id: IDSeed(), 
                title: _MotivationsShortExamples[index].head,
                description: _MotivationsShortExamples[index].body,
            });
        }
        for(let index of complicationsList) {
            characterComplications.push({
                id: IDSeed(), 
                title: _ComplicationsShortExamples[index].head,
                description: _ComplicationsShortExamples[index].body,
            });
        }

        let portChar: Character = port.characters[0];
        portChar.name = portChar.personalInfo.heroicName = quizCharName(choices);
        portChar.complications = characterComplications;

        if((location.state as any).descriptor) {
            navigation('/quiz/personal', {state: {port: port, choices: choices, descriptor: (location.state as any).descriptor}});
        }
        else navigation('/quiz/personal', {state: {port: port, choices: choices}})
    }

    return <>
        <div className="quiz_complications__page">
            <header>
                <span className="quiz_header__subheader">
                    Escolha ao menos uma Motivação e uma Complicação!
                </span>
                <p>Complicações são qualquer descrição que você dê ao seu herói que possa tornar a vida dele mais complicada ou desafiadora. Eles adicionam drama e perigo extra às suas aventuras.</p>
            </header>

            <span className="complication_section__titles">Motivações</span>
            <span className="complication_section__titles">Complicações</span>

            <aside id='quiz_complications__motivations_block'>
                <div id='motivations_list'>
                    {_MotivationsShortExamples.map((elem, index) => <>
                        <div 
                        onClick     = {() => addMotivation(index)}
                        className   = {"complication_item__block"}
                        >
                            <header className={`quiz_choice ${(motivationList.includes(index)) ? "--icon_selected": ""}`}>
                                {elem.head}
                            </header>
                            <div>{elem.body}</div>
                        </div>
                    </>)}
                </div>
            </aside>
            <aside id='quiz_complications__complications_block'>
                <div id='complications_list'>
                    {_ComplicationsShortExamples.map((elem, index) => <>
                        <div 
                        onClick     = {() => addComplication(index)}
                        className   = {"complication_item__block"}
                        >
                            <header className={`quiz_choice ${(complicationsList.includes(index)) ? "--icon_selected": ""}`}>
                                {elem.head}
                            </header>
                            <div style={{fontSize: '1.2vw'}}>{elem.body}</div>
                        </div>
                    </>)}
                </div>
                <div style={{textAlign: 'center'}}>
                    <button className={"homePageButtons"} disabled={!(motivationList.length > 0 && complicationsList.length > 0)} onClick={toPersonalPage}>
                        Próxima Etapa
                    </button>
                </div>
            </aside>
        </div>
    </>
}