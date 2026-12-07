import { useEffect, useState } from "react";

interface Props {
    isInnate: boolean;
    setInnate: (state: boolean) => void;
}

export default function InnateHeader(props: Props) {
    const [isInnate, setInnate] = useState<boolean>(props.isInnate);

    useEffect(() => { setInnate(props.isInnate); }, [props]);

    const changeInnate = () => { props.setInnate(!isInnate); }

    return(<>
        <div 
        data-tip    ={`Marcando como um modelo racial, ele recebe o modificador Inato e não pode ser nulificado, pois faz parte da natureza do personagem.`}
        data-class  ={'small_tooltip'}
        >
            <span>Este é um Modelo Racial?</span>
            <input type={'checkbox'} checked={isInnate} onChange={changeInnate} />
            <br/>
            <small>+1 Ponto no total</small>
        </div>
    </>);
}