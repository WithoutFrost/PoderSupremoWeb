import { ReactElement, useState } from "react";
import './style.css';

type Props = {
    descriptor: string,
    changeDescriptor: any
}

export default function VariableLimiter(props: Props): ReactElement {
    const [descriptor, setDescriptor] = useState<string>(props.descriptor);

    const changeDescriptor = (_newDescriptor: string): void => {
        setDescriptor(_newDescriptor);
        props.changeDescriptor(_newDescriptor);
    }

    return <>
    <section className="variable__limiter">
        <div className={(descriptor !== '') ? '' : 'invalidCell'}>
            <span 
            data-tip={
                'Você deve colocar descritores em seu efeito variável, limitando seu escopo. Por exemplo, um efeito variável que imita as características dos outros está limitado pelas características que o(s)alvo(s) possua(m); um efeito variável que lhe conceda características adequadas a diferentes formas está limitado pela(s) forma(s) que você assume; um efeito Variável que conceda adaptações está limitado pelo estímulo para o qual se adapta, e assim por diante.'
            } 
            data-class={'def_toolTipText'}
            >
                Descritor Auto-Limitante
            </span>
        </div>
        <textarea 
        value   = {descriptor}
        onChange= {(e: any) => setDescriptor(e.target.value)}
        onBlur  = {(e: any) => changeDescriptor(e.target.value)}
        className= {(descriptor !== '') ? '' : 'invalidCell'}
        placeholder="Descritor..." 
        />
    </section>
    </>;
}