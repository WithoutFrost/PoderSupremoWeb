import { ReactElement, useState } from "react";

type altFormHeaderProps = {
    activationType: number,
    changeActivation: any
}

export default function AlternativeFormHeader(props: altFormHeaderProps): ReactElement {
    const [activationType, setActivationType] = useState<number>(props.activationType);

    const changeActivation = (e: any) => {
        let _removableValue: number = Number(e.target.value);
        setActivationType(_removableValue);
        props.changeActivation(e);
    }

    return(
        <div>
            <span
            data-tip={'Ao mudar a ativação da forma, o efeito ganhará o modificador Ativação.'}
            data-class={'def_toolTipText'}
            >
                <span>Ativação da Forma:</span>
            </span>
            <select value={activationType} onChange={changeActivation} className="power__select">
                <option value={0}>Ação Livre/Sem Ativação</option>
                <option value={1}>Ação de Movimento</option>
                <option value={2}>Ação Padrão</option>
            </select>
        </div>
    );
}