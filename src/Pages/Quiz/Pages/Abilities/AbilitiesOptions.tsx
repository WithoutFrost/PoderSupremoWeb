import { useEffect, useState } from "react";
import { _AbilitiesOptions } from "../../../../Database/Quiz";
import { QuizChoices } from "../../../../Types/QuizChoices";
import ChoiceField from "../../Components/ChoiceField";
import './style.css';

type choicesProps = { 
    choices: QuizChoices,
    change: any
}

export default function AbilitiesOptions(props: choicesProps) {
    const [selected, setSelected] = useState<number>(props.choices.abilities);
    const [options, setOptions] = useState<any[]>([]);

    useEffect(() => {
        if(props.choices === undefined || props.choices === null) {
            // Preciso de algo para fazer redirecionar
            setOptions([]);
        }
        else { 
            if(props.choices.archetype > -1)
                setOptions(_AbilitiesOptions[props.choices.archetype]);
        }
    }, []);

    useEffect(() => {
        props.change({...props.choices, abilities: selected})
    }, [selected]);
    
    return(<>
        <div className="grid__three_col">
          <div className="grid_span3">
                {(props.choices.archetype !== -1) && <>
                    <span className="quiz_header__subheader">Escolha um adjetivo que definam seu personagem {(selected > -1) ? <>1</>: <>0</>}/1
                    </span>
                </>}
            </div>

            <div className="grid_span3">
                <span>Os itens abaixo são adjetivos ao seu personagem, representando as características inatas e essenciais do seu personagem.</span>
            </div>

            {(props.choices.archetype === -1) && 
            <div className="grid_span3">
                <p className="quiz_header__subheader">Primeiro escolha um Arquétipo!</p>
            </div>}

            {options.length > 0 && <>
                <ChoiceField header={options[0].head} body={options[0].body} 
                isSelected={selected === 0} onSelected={()=> setSelected(0)} />

                <ChoiceField header={options[1].head} body={options[1].body} 
                isSelected={selected === 1} onSelected={()=> setSelected(1)} />

                <ChoiceField header={options[2].head} body={options[2].body} 
                isSelected={selected === 2} onSelected={()=> setSelected(2)} />
            </>}
        </div>
    </>);
}