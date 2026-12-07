import { ReactElement, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { _CommonDescriptors } from "../../../../Database/Descriptors";
import Portfolio from "../../../../Types/Portfolio";
import { QuizChoices } from "../../../../Types/QuizChoices";
import './style.css';

export function DescriptorsPage(): ReactElement {
    const location = useLocation();
    const navigation = useNavigate();

    const [descriptor, setDescriptor] = useState<string>('');

    const ToTheComplications = (): void => {
        if(!(location.state as any)) {
            // Seria legal um popUp de erro.
            navigation('/quiz');
        }
        let port: Portfolio = (location.state as any).port;
        let choices: QuizChoices = (location.state as any).choices;

        navigation('/quiz/complications', {state: {port: port, choices: choices, descriptor: descriptor}});
    }

    return <div id='quiz_elemental_descriptor__page'>
        <div className="quiz_header__subheader">
            <p>Como um controlador de energia, você precisa escolher o tipo de energia que você manipula. Possibilidades incluem Eletricidade, Fogo, Frio, Gravidade, Luz, Som e Trevas, mas você pode combinar com seu mestre outra opção.</p>
        </div>
        <div>
            <input 
            id      = "power__descriptor"
            type    = 'text' 
            value   = {descriptor}
            onChange= {(e: any) => setDescriptor(e.target.value)}
            placeholder="Ex: Fogo, Frio, Escuridão..."
            />
        </div>
        <button className="homePageButtons" onClick={ToTheComplications}>
            Próxima etapa!
        </button>
    </div>;
}