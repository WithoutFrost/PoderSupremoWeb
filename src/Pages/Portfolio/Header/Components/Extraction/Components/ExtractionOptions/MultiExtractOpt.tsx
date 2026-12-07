import { ReactElement, useState } from "react";

interface Props {
    title: string;
    optionList: any[];
    changeIndex: (index: number) => void;
    isSelected: boolean;
    setSelected: () => void;
}

export default function MultiExtractOpt(props: Props): ReactElement {
    const [index, setIndex] = useState<number>(-1);

    const changeIndex = (e: any): void => {
        let newIndex: number = Number(e.target.value);
        setIndex(newIndex);
        props.changeIndex(newIndex);
    }

    return <>
    <div className="extract_option">
        {props.isSelected ? <>
        <select 
        value   ={index} 
        className="extract_option__selection"
        onChange={changeIndex}
        >
            {props.optionList.map((elem: any) => <option value={elem.id}>{elem.name}</option>)}
        </select>
        </>
        : <button onClick={() => props.setSelected()}>{props.title} ({props.optionList.length})</button>}
    </div>
    </>;
}