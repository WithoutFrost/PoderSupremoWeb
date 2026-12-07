import { ReactElement } from "react";

type buttonProps = {
    isPlus: boolean,
    blockTest: boolean,
    changeUnit: (value: number) => void
}

export default function RankButton(props: buttonProps): ReactElement {
    const isPlus: boolean = props.isPlus;
    const disabled: boolean = props.blockTest;

    return <>
        <button 
        disabled    = {disabled} 
        className   = {isPlus ? 'plusButton' : 'minButton'} 
        onClick     = {() => props.changeUnit(isPlus ? +1 : -1)} 
        >
            {isPlus ? <>+</> : <>-</>}
        </button>
    </>;
}