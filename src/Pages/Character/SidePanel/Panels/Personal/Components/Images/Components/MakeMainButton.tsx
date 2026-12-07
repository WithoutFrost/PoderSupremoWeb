import React, { ReactElement, useState } from "react";
import DefaultIMG from '../../../../../../../../Media/Icones/Gallery/replace_icon--default.png';
import HoverIMG from '../../../../../../../../Media/Icones/Gallery/replace_icon--hover.png';
import './style.css';

interface Props { 
    index: number;
    makeMain: (index: number) => void 
}

export default function MakeMainBt(props: Props): ReactElement {
    const [img, setIMG] = useState(DefaultIMG);

    return <>
    <button 
    title   ='Fazer Principal' 
    onClick ={() => props.makeMain(props.index)}
    className="img_fieldBT"
    onMouseOver = {() => setIMG(HoverIMG)}
    onMouseOut  = {() => setIMG(DefaultIMG)} 
    >
        <img src={img} alt='Alterar' />
    </button>
    </>
}