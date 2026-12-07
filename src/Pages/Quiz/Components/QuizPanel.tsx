import { ReactElement, useState } from "react";
import { useNavigate } from "react-router";

import { _QuizDashItens } from "../../../Database/Dashboard";
import Portfolio from "../../../Types/Portfolio";
import { QuizChoices } from "../../../Types/QuizChoices";
import AbilitiesOptions from "../Pages/Abilities/AbilitiesOptions";
import AdvantagesOptions from "../Pages/Advantages/AdvantagesOptions";
import ArchetypeOptions from "../Pages/Archetype/ArchetypeOptions";
import PowerKits from "../Pages/Powers/PowerKits";
import SkillsOptions from "../Pages/Skills/SkillsOptions";
import Locked from '../../../Media/Icones/PS_Lock-Normal.png';
import UnlockedNormal from '../../../Media/Icones/PS_Unlocked-Normal.png';
import IconButton from "../../../Components/Icon_Button/IconButton";
import './style.css';
import ReactTooltip from "react-tooltip";

export default function QuizPanel(): ReactElement {
    const navigation = useNavigate();

    const port: Portfolio = new Portfolio();

    const [index, setIndex] = useState<number>(0);
    const [choices, setChoices] = useState<QuizChoices>(
        { archetype: -1, abilities: -1, skills: [], advantages: [],  powerKit: -1 }
    );

    const updateChoices = (choices: any) => { setChoices(choices); }

    /**
     * 
     * @returns 
    **/
    function renderPage(): ReactElement {
        switch(index) {
            default: return <></>;
            case 0: return <ArchetypeOptions  choices={choices} change={updateChoices} />
            case 1: return <AbilitiesOptions  choices={choices} change={updateChoices} />
            case 2: return <SkillsOptions     choices={choices} change={updateChoices} />
            case 3: return <AdvantagesOptions choices={choices} change={updateChoices} />
            case 4: return <PowerKits         choices={choices} change={updateChoices} />
        }
    }

    /**
     * Confere se as escolhas estão completas, de acordo com cada arquétipo.
     * @returns {boolean}
    **/
    function validateConclusion(): boolean {
        let archetype: number = choices.archetype;
        if(choices.archetype === -1) return false;
        if(choices.abilities === -1) return false;
        if(choices.powerKit === -1) return false;
        if(choices.skills.length < 2) return false;
        switch(archetype) {
            default: break;
            // Combatente do Crime
            case 0: 
            // Engenhoqueiro
            case 3: 
            // Feral
            case 2: if(choices.advantages.length <  3) return false; break;
            // Controlador de Energia
            case 1: 
            // Místico
            case 4: 
            // Original
            case 5: 
            // Titânico
            case 6: 
            // Velocista
            case 72: if(choices.advantages.length <  2) return false; break;
        }
        return true;
    }

    /**
     * Terminado o quiz, redireciono ou para descritores (caso seja um Controlador de Energia)
     * ou para Complicações e depois Pessoal para terminar o quiz.
    **/
    const finishQuiz = (): void  => {
        if(choices.archetype === 1) {
            // Precisa por o direcionamento no App main.
            navigation("/quiz/descriptors", {state: {port: port, choices: choices} });
        }
        else {
            // Precisa por o direcionamento no App main.
            navigation("/quiz/complications", {state: {port: port, choices: choices}});
        }
    }

    return <>
        <div className="quiz_page">
            <header id="quiz_header">
                {_QuizDashItens.map(
                    elem => <IconButton 
                    dashItem    = {elem}
                    currIndex   = {index}
                    class       = {`quiz_header__icon${(index !== elem.index) ? '' : '--selected'}`}
                    changeIndex ={setIndex}
                    />
                )}
                
                {validateConclusion() ? 
                <div 
                onClick     = {finishQuiz}
                data-tip    = {'Ir até a ficha'} 
                data-class  = {'def_toolTipText'}
                className   = {'quiz_header__icon'} 
                >
                    <img src={UnlockedNormal} className= "dashImg" alt="" />
                    <b style={{color: 'gold'}}>Próxima Etapa</b>
                </div>
                :
                <div 
                data-tip    = {"Conclua todos os passos para ter acesso à ficha."}
                data-class  = {'def_toolTipText'}
                className   = {"quiz_header__icon--selected"} 
                >
                    <img src={Locked} className="dashImg" alt="" />
                    <span>Conclua todos os passos</span>
                </div>}
            </header>
            
            <div id="quiz_panel"><>{renderPage()}</> </div>
        </div>
    </>;
}