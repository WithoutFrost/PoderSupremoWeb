import { ReactElement, useEffect, useState } from "react";

interface deviceHeaderProps {
    isIndestructible: boolean;
    removableType: number;
    changeIndestructible: (state: boolean) => void;
    changeRemovable: (remov: number) => void;
}

export default function DeviceHeader(props: deviceHeaderProps): ReactElement {
    const [removableType, setRemovable] = useState<number>(props.removableType);
    const [isIndestructible, setIndestructible] = useState<boolean>(props.isIndestructible);

    useEffect(() => { setIndestructible(props.isIndestructible); }, [props]);

    const changeIndestructible = () => { props.changeIndestructible(!isIndestructible); }

    const changeRemovable = (e: any) => {
        let newRemovable: number = Number(e.target.value);
        setRemovable(newRemovable);
        props.changeRemovable(newRemovable);
    }

    return(
        <div className="device_header">
            <section>
                <span>Tipo de Removível:  </span>
                <select 
                value   ={removableType} 
                onChange={changeRemovable} 
                className="power__select"
                >
                    <option value={1}>Difícil de Remover</option>
                    <option value={2}>Fácil de Remover</option>
                </select>
            </section>
            <section>
                <span
                data-tip    ={`Marcando como Indestrutível, seu dispositivo não pode ser danificado nem destruído, exceto como uma complicação imposta pelo mestre. Mas ainad pode ser roubado.`}
                data-class  ={'small_tooltip'}
                >
                    Indestrutível?
                </span>
                <input 
                type    ={'checkbox'} 
                checked ={isIndestructible} 
                onChange={changeIndestructible}
                />
                <small>+1 Ponto no total</small>
            </section>
        </div>
    );
}