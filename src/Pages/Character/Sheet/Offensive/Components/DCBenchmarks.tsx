import { ReactElement } from "react";

interface Props {
    ranks: number;
    baseCD: number;
    isDamage: boolean;
    conditions?: string[];
}

export default function DCBenchmarks(props: Props): ReactElement {
    return (<>
        <span>
            <b>1º Grau</b> (Resultado {(props.baseCD + props.ranks) - 1} ou menos)
            {(props.conditions && props.conditions[0]) && <>: {props.conditions[0]}</>}
        </span>
        <span>
            <b>2º Grau</b> (Resultado {(props.baseCD + props.ranks) - 6} ou menos)
            {(props.conditions && props.conditions[1]) && <>: {props.conditions[1]}</>}
        </span>
        <span>
            <b>3º Grau</b> (Resultado {(props.baseCD + props.ranks) - 11} ou menos)
            {(props.conditions && props.conditions[2]) && <>: {props.conditions[2]}</>}
        </span>
        {props.isDamage && 
        <span>
            <b>4º Grau</b> (Resultado {(props.baseCD + props.ranks) - 16} ou menos)
            {(props.conditions && props.conditions[3]) && <>: {props.conditions[3]}</>}
        </span>}
    </>);
}