import { useEffect, useState } from 'react';
import { _ArchetypesOptions } from '../../../../Database/Quiz';
import { QuizChoices } from '../../../../Types/QuizChoices';
import './style.css';

type choicesProps = { 
    choices: QuizChoices,
    change: any
}

export default function ArchetypeOptions(props: choicesProps) {
    const [index, setIndex] = useState<number>(props.choices.archetype);
    const [selected, setSelected] = useState<number>(props.choices.archetype);

    useEffect(() => {
        props.change({...props.choices, archetype: selected})
    }, [selected]);

    function classRendering(lineIndex: number): string {
        if(lineIndex === selected) return "quiz_choice --icon_selected";
        return "quiz_choice";
    }
    
    return(<>
        <div id="archtype_page">
            <span className="quiz_header__subheader">
                Escolha seu Arquétipo {(selected > -1) ? <>1</>: <>0</>}/1
            </span>

            <aside id="archetype_list_container">
                <div id="archetype_list">
                    {_ArchetypesOptions.map((elem, archInd) => 
                        <div 
                        onClick     = {() => setSelected(archInd)}
                        onMouseOver = {() => setIndex(archInd)}
                        className   = {classRendering(archInd)}
                        >
                            <h3>{elem.head}</h3>
                        </div>
                    )}
                </div>
            </aside>

            <section id='archetype_showcase'>
                <div id="archetype_showcase__description">
                    {(index === -1) 
                    ? <p>Passe o mouse por cima para ver mais detalhes do Arquétipo.</p>
                    : <>
                    <p>{_ArchetypesOptions[index].body}</p>
                    <p>Abaixo, segue a descrição dos gêneros de personagens disponíveis no Arquétipos</p>
                    </>}
                </div>
                {(index !== -1) &&
                <section id='archetype_items__block'>
                    <div className='archetype_item__title'>
                        {_ArchetypesOptions[index].kit1Head}
                    </div>
                    <div className='archetype_item__title'>
                        {_ArchetypesOptions[index].kit2Head}
                    </div>
                    <div className='archetype_item__title'>
                        {_ArchetypesOptions[index].kit3Head}
                    </div>

                    {/** Descrição dos Kits */}
                    <div className='archetype_item__description'>{_ArchetypesOptions[index].kit1Body}</div>
                    <div className='archetype_item__description'>{_ArchetypesOptions[index].kit2Body}</div>
                    <div className='archetype_item__description'>{_ArchetypesOptions[index].kit3Body}</div>
                </section>}
            </section>
        </div>
    </>);
}