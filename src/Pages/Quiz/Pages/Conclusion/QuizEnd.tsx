import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { Link } from "react-router-dom";
import { _AbilitiesOptions, _AdvantagesOptions, _ArchetypesOptions, _PowerOptions, _SkillsOptions } from "../../../../Database/Quiz";
import Character from "../../../../Types/Character";
import Portfolio from "../../../../Types/Portfolio";
import { QuizChoices } from "../../../../Types/QuizChoices";
import { printPort } from "../../../../Utils/Export/ExportManagment";
import { portToJSON } from "../../../../Utils/PortManagment";
import { findAllErrors } from "../../../../Utils/FindInCharacter/FindErrors";
import { addDescriptorsEnergyController, makeQuizCharacter, quizCharName} from "../../../../Utils/Quiz/QuizUtils";
import QuizCharFeats from "./QuizCharFeaturesList";
import './style.css';
import { _PortControl } from "../../../../Utils/IDGenerator";
import { PSDefaultSheet } from "../../../../Utils/Export/PDF/PSSheetDefault/PSDefaultSheet";
import { handleResizeQuiz, scaleQuizPanel } from "../../../../Utils/Export/PDF/Utils/ScaleUtils";

import { ipcRenderer } from '../../../../Utils/WebBridge';

export default function QuizEnd() {
    const quizContent = useLocation();

    const [port, setPort]       = useState<Portfolio>(checkReceivedPort());
    const [choices]             = useState<QuizChoices>(checkReceivedChoices());
    const [character, setChar]  = useState<Character>(port.characters[0]);

    useEffect(() => {
        if((quizContent.state as any) === null) return;
        let tempChar: Character = makeQuizCharacter(choices, port.characters[0]);
        if(tempChar.name === 'Personagem nº 1') {
            tempChar.name = tempChar.personalInfo.heroicName = quizCharName(choices);
        }
        tempChar.errors = findAllErrors(tempChar);

        if(choices.archetype === 1) {
            if((quizContent.state as any).descriptor) {
                addDescriptorsEnergyController((quizContent.state as any).descriptor, tempChar.powers);
            }
            else addDescriptorsEnergyController('', tempChar.powers);
        }

        _PortControl.currentPowerLevel = tempChar.powerLevel = 10;
        _PortControl.currentPowerLevel = tempChar.pointsPerLevel = 15;
        _PortControl.currentIsPC = tempChar.isPC = true;
        tempChar.totalPoints = 15 * 10;
        
        setChar({...tempChar});
        setPort({...port, portName: tempChar.name, characters: [tempChar]});
    }, []);

    // Resize
    useEffect(() => {
        // Adicionamos o listener de resize
        window.addEventListener('resize', handleResizeQuiz);
        
        // Limpamos o listener quando o componente desmonta
        return () => { window.removeEventListener('resize', handleResizeQuiz); };
    }, []);
    
    useEffect(() => { scaleQuizPanel() });

    function checkReceivedPort(): Portfolio {
        if((quizContent.state as any) === null) return new Portfolio();
        return (quizContent.state as any).port;
    }

    function checkReceivedChoices(): QuizChoices {
        if((quizContent.state as any) === null) {};
        return (quizContent.state as any).choices;
    }

    const storeFile = (): void => {
        ipcRenderer.send('SavePort-Quiz', portToJSON(port), `${port.portName}.json`);
    }

    return(<>
        <div id="quiz_end__page">
            <aside>
                <p>Você pode ver sua ficha completa à direita. Seu personagem é um:</p>
                <QuizCharFeats choices={choices} />
                <p>Agora com sua ficha em mãos, você pode:</p>
                <ul>
                    <li>Caso deseje salvar como PDF sua ficha, selecione <b>Salvar PDF</b></li>
                    <li>Caso deseje salvar sua ficha para abrir ou editá-la mais tarde, selecione <b>Salvar ficha no computador</b>.</li>
                    <li>Caso deseje alterar algo nela, clique em <b>Editar a ficha</b>. Você será direcionado ao formulário de personagem para editar quaisquer características que deseje.</li>
                </ul>
                
                <button className="homePageButtons" onClick={() => printPort(port, 71)}>
                    Salvar PDF
                </button>
                <button className="homePageButtons" onClick={storeFile}>
                    Salvar ficha no computador
                </button>
                <Link to={"/port"} state={{ port: port, fromQuiz: true }}>
                    <button className="homePageButtons">Editar a Ficha</button>
                </Link>
            </aside>

            <section id="quiz_end__char_sheet">
                <>{<PSDefaultSheet {...character} />}</>
            </section>

        </div>
    </>);
}