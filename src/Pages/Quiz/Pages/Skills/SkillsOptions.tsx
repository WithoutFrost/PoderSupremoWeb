import { useEffect, useState } from "react";
import { _SkillsOptions } from "../../../../Database/Quiz";
import { QuizChoices } from "../../../../Types/QuizChoices";
import ChoiceField from "../../Components/ChoiceField";
import './style.css';
import '../../style.css';

type choicesProps = { 
    choices: QuizChoices,
    change: any
}

export default function SkillsOptions(props: choicesProps) {

    const [selected, setSelected] = useState<number[]>(props.choices.skills);
    const [options, setOptions] = useState<any[]>([]);
    const [max] = useState<number>(2);

    useEffect(() => {
        if(props.choices.archetype === -1) return;
        else setOptions(_SkillsOptions[props.choices.archetype]);
    }, []);

    useEffect(() => { props.change({...props.choices, skills: selected}) }, [selected]);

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

    return(<>
        <div className="grid__three_col">
            <div className="grid_span3">
                {(props.choices.archetype !== -1) && 
                <span className="quiz_header__subheader">Escolha {selected.length}/{max} palavras que definam seu personagem</span>}
            </div>

            <div className="grid_span3">
                <span className="quiz_section__description">Os itens abaixo são adjetivos ao seu personagem, representando coisas específicas que ele aprendeu na vida, sendo áreas de estudo ou talento natural.</span>
            </div>

            {(props.choices.archetype === -1) && 
            <div className="grid_span3">
                <p className="quiz_header__subheader">Primeiro escolha um Arquétipo!</p>
            </div>}

            {options.length > 0 && <> 
                {options.map((elem, index) => 
                    <ChoiceField 
                    key         = {elem.head} 
                    header      = {options[index].head} 
                    body        = {options[index].body} 
                    isSelected  = {selected.includes(index)} 
                    onSelected  = {() => addSelected(index)} 
                    />
                )}
            </>}
        </div>
    </>);
}