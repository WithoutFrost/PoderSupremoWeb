import './style.css';

type choiceProps = {
    header: string,
    body: string,
    isSelected: boolean,
    onSelected: any
}

export default function ChoiceField(props: choiceProps){
    return (<>
    <div className='quiz_choice__block'>
        <div className={`quiz_choice ${props.isSelected ?  "--icon_selected" : ""}`}
        onClick={props.onSelected}>
            <span className='quiz_choice__title'>{props.header}</span>
        </div>
        {props.body !== "" &&
        <div className="quiz_choice__description"><p>{props.body}</p></div>}
    </div>
    </>);
}