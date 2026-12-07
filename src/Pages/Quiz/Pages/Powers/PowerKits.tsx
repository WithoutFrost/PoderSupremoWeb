import { useEffect, useState } from "react";
import { _PowerOptions } from "../../../../Database/Quiz";
import { QuizChoices } from "../../../../Types/QuizChoices";
import ChoiceField from "../../Components/ChoiceField";

type choicesProps = { 
    choices: QuizChoices,
    change: any
}

export default function PowerKits(props: choicesProps) {    
    const [selected, setSelected] = useState<number>(props.choices.powerKit);
    const [options, setOptions] = useState<any[]>([]);

    useEffect(() => {
        if(props.choices.archetype === -1) return;
        else setOptions(_PowerOptions[props.choices.archetype]);
    }, []);

    useEffect(() => { props.change({...props.choices, powerKit: selected}) }, [selected]);

    return(<>
        <div className="grid__three_col">
            <header className="grid_span3">
                <span className="quiz_header__subheader">Escolha um dos kit de poderes {(selected > -1) ? <>1</>: <>0</>}/1</span>
            </header>

            <div className="grid_span3">
                <span className="quiz_section__description">Os itens abaixo representam os poderes, armamentos especiais e coisas extraordinárias que seu personagem faz.</span>
            </div>

            {(props.choices.archetype === -1) && 
            <div className="grid_span3">
                <p className="quiz_header__subheader">Primeiro escolha um Arquétipo!</p>
            </div>}

            {options.length > 0 && <> 
                {options.map((elem, index) => 
                <ChoiceField key={elem.head} header={options[index].head} body={options[index].body} isSelected={selected === index} onSelected={() => setSelected(index)} />
                )}
            </>}
        </div>
    </>);
}