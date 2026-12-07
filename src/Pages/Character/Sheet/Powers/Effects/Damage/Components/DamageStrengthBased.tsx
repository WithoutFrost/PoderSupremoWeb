import { ReactElement, useEffect, useState } from "react";

interface Props {
    strengthBased: boolean;
    onChange: (state: boolean) => void;
}

export default function DamageStrengthBased(props: Props): ReactElement {
    const [strengthBased, setStrengthBased] = useState<boolean>(props.strengthBased);

    useEffect(() => { setStrengthBased(props.strengthBased); }, [props]);

    function changeStrengthBased(state: boolean): void { 
        props.onChange(state);
    }

    return <>
    <section 
    className   ="strengthBased_block" 
    data-class  ={'def_toolTipText'}
    data-tip    ={'Suas graduações de Força vão somar para a graduação final do Dano e também no cálculo com Extras e Falhas.'}
    onClick={() => changeStrengthBased(!strengthBased)}>
        <span>Baseado em Força?</span>
        <input 
        type    = "checkbox" 
        checked = {strengthBased} 
        onChange= {() => changeStrengthBased(!strengthBased)}
        />
    </section>
    </>;
}