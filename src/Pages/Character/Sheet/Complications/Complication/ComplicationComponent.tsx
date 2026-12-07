import { useEffect, useState } from 'react';
import ReactTooltip from 'react-tooltip';
import { Complication } from '../../../../../Types/CharactersTraits/Complication';
import './style.css';

interface Props {
    complication: Complication;
    onChange: (comp: Complication) => void;
    onDelete: (id: number) => void;
}

export default function ComplicationComponent(props: Props) {
    const [title, setTitle] = useState<string>(props.complication.title);
    const [description, setDescription] = useState<string>(props.complication.description);
    const [showDescription, setShow] = useState<boolean>(true);
    const [cssClass, setClass] = useState<string>('complication__item')

    useEffect(() => {
        const timeOutId = setTimeout(() => storeDescription(description), 1500);
        return () => clearTimeout(timeOutId);
    }, [description]);

    /**
     * Armazena título de Complicação.
     * @param {any} e - E de Evento. Input Texto.
    */
    const storeTitle = (e: any) => {
        let _newText: string = e.target.value;
        if(_newText === '') _newText = 'Título...';
        setTitle(_newText);
        props.onChange({...props.complication, title: e.target.value});
    }

    /**
     * Muda descrição da Complicação.
     * @param {any} e - E de Evento. Input Texto.
    */
    const storeDescription = (_newText: string) => {
        setDescription(_newText);
        props.onChange({...props.complication, description: _newText});
    }

    function deleteComplication() {
        setClass('complication__item--delete');
        // Deixando timing para terminar a animação de remoção.
        const timeoutDelComp = setTimeout(() => props.onDelete(props.complication.id), 450);
        return () => clearTimeout(timeoutDelComp);
    }

    return(<>
        <div className={cssClass}>
            <div className='complication__header'>
                {title} <hr/>
            </div>
            <div className='complication__title'>
                <input 
                type    = {"text"}
                value   = {title}
                onChange= {(e: any) => setTitle(e.target.value)}
                onBlur  = {storeTitle}
                placeholder="Título..."
                className='complication_title__input'
                />
            </div>

            <div data-tip={'Remover Complicação'}>
                <button onClick={deleteComplication} className='dangerButton'>X</button>
            </div>
            
            <div className='grid_span2'>
                <b>Descrição</b>
                <br/>
                {showDescription &&
                <textarea placeholder="Ponha detalhes aqui..." 
                value   = {description}
                onChange= {(e: any) => setDescription(e.target.value)}
                onBlur  = {(e: any) => storeDescription(e.target.value)}
                className='complication_description__text'
                />}
            </div>

            <small>Mostrar Descrição? </small>
            <input type={'checkbox'} checked={showDescription} onChange={() => setShow(!showDescription)} />
        </div>
        <ReactTooltip />
    </>);
}