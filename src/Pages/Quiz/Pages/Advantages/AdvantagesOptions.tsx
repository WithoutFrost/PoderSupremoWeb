import { useEffect, useState } from "react";
import { _AdvantagesOptions } from "../../../../Database/Quiz";
import { QuizChoices } from "../../../../Types/QuizChoices";
import ChoiceField from "../../Components/ChoiceField";


type choicesProps = { 
    choices: QuizChoices,
    change: any
}

export default function AdvantagesOptions(props: choicesProps) {
    const [options, setOptions] = useState<any[]>([]);
    const [max, setMax] = useState<number>(SetMax());
    const [selected, setSelected] = useState<number[]>(ClampAdvantages());

    useEffect(() => {
        if(props.choices.archetype === -1) return;
        else setOptions(_AdvantagesOptions[props.choices.archetype]);
    }, []);

    useEffect(() => { setMax(SetMax()); }, [props.choices]);

    useEffect(() => { props.change({...props.choices, advantages: selected}) }, [selected]);

    function ClampAdvantages(): number[] {
        if(props.choices.advantages.length > max) {
            let tempSelected = props.choices.advantages;
            tempSelected.pop();
            return tempSelected;
        }
        return props.choices.advantages;
    }

    function SetMax(): number {
        switch(props.choices.archetype) {
            default: return -1;
            // Combatente do Crime
            case 0: 
            // Engenhoqueiro
            case 3: 
            // Feral
            case 2: return 3;
            // Controlador de Energia
            case 1: 
            // Místico
            case 4: 
            // Original
            case 5: 
            // Titânico
            case 6: 
            // Velocista
            case 7: return 2;
        }
    }

    function addSelected(item: number) {
        let tempSelected: number[] = selected;
        if(tempSelected.includes(item)) {
            let index = tempSelected.findIndex(elem => elem === item);
            tempSelected.splice(index, 1);
        }
        else {
            if(tempSelected.length === max) tempSelected.shift();
            tempSelected.push(item);
        }
        setSelected([...tempSelected]);
    }

    useEffect(() => { props.change({...props.choices, advantages: selected}) }, [selected]);

    return(<>
        <div className="grid__three_col">
            <div className="grid_span3">
                {(props.choices.archetype !== -1) && 
                <span className="quiz_header__subheader">Escolha {selected.length}/{max} palavras que definam seu personagem</span>}
            </div>

            <div className="grid_span3">
                <span className="quiz_section__description">Os itens abaixo são adjetivos ao seu personagem, representando truques que seu personagem descobriu ou vantagens que ele tem acima de pessoas comuns.</span>
            </div>

            {(props.choices.archetype === -1) && 
            <div className="grid_span3">
                <p className="quiz_header__subheader">Primeiro escolha um Arquétipo!</p>
            </div>}

            {options.length > 0 && <> 
                {options.map((elem, index) => 
                <ChoiceField key={elem.head} header={options[index].head} body={options[index].body} isSelected={selected.includes(index)} onSelected={() => addSelected(index)} />
                )}
            </>}
        </div>
    </>);
}