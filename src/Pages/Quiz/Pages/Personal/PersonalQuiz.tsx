import { ReactElement, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import PersonalSection from "../../../Character/Sheet/Personal/PersonalSection";
import GalleryPanel from "../../../Character/SidePanel/Panels/Personal/GalleryPanel";
import Character, { PersonalInfo } from "../../../../Types/Character";
import Portfolio from "../../../../Types/Portfolio";
import { QuizChoices } from "../../../../Types/QuizChoices";
import './style.css';


export default function PersonalQuiz(): ReactElement {
    const location = useLocation();
    const navigation = useNavigate();

    useEffect(() => {
        if(!((location.state as any))) {
            // Seria um bom aviso de erro aqui
            navigation('/quiz');
        }
    }, []);

    const [port, setPort] = useState<Portfolio>((location.state as any).port);    
    const [personalInfo, setInfo] = useState<PersonalInfo>(port.characters[0].personalInfo);
    const [gallery, setGallery] = useState<string[]>(port.characters[0].gallery);

    /**
     * Armazena informações de Personagem
     * @param {PersonalInfo} charInfo 
    **/
    const storeInfo = (charInfo: PersonalInfo) => {
        let tempChar: Character = port.characters[0];
        tempChar.personalInfo = charInfo;
        tempChar.name = charInfo.heroicName;
        setInfo({...charInfo});
        setPort({...port, characters: [tempChar]});
    }

    const storeIMG = (gallery: string[]) => {
        let tempChar: Character = port.characters[0];
        tempChar.gallery = [...gallery];
        setGallery([...gallery]);
        setPort({...port, characters: [tempChar]});
    }

    const toEndQuiz = (): void => {
        if(!(location.state as any)) {
            // Seria legal um popUp de erro.
            navigation('/quiz');
        }
        let port: Portfolio = (location.state as any).port;
        let choices: QuizChoices = (location.state as any).choices;

        if((location.state as any).descriptor) {
            navigation('/quiz/end', {state: {port: port, choices: choices, descriptor: (location.state as any).descriptor}});
        }
        else navigation('/quiz/end', {state: {port: port, choices: choices}})
    }

    return <>
        <div id="quiz_personal__page">
            <header> <span className="quiz_header__subheader">Adicione dados de seu personagem (Opcional)</span></header>
            <PersonalSection 
            charInfo    = {personalInfo} 
            onChange    = {storeInfo} 
            />
            <GalleryPanel 
            gallery ={gallery} 
            onChange={storeIMG} 
            />
            <footer> <button className={"homePageButtons"} onClick={toEndQuiz}>Concluir Quiz</button> </footer>
        </div>
    </>;
}