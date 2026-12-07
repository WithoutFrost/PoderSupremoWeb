import { ReactElement } from "react";
import { ListedFeat } from "../../../Types/CharactersTraits/Feature";
import './style.css';

type featProps = {
    feat: ListedFeat,
    addFeat: any,
    bought?: boolean,
    mouseOver: any
}

export default function ListedFeatButton(props: featProps): ReactElement {
    const feat: ListedFeat = props.feat;

    return <>
    <div className="feat_button__block" onClick={() => props.addFeat(feat.id)} onMouseOver={() => props.mouseOver(feat.id)}>
        <div className="feat_button__header">
            <div> <span className="feat_button__title">{feat.name}</span> </div>
            <div>
                <span className="feat__cost_field">
                    <strong>Custo:</strong> 1{!(feat.maxRank <= 1) ? <>-{feat.maxRank} pontos</> : <> ponto</>}
                </span>
            </div>
        </div>
        <div>
            <span className="feat_button__description" style={{display: 'grid'}}>
                <span>{feat.ranked ? <>Esta característica é graduada, podendo aumentar seu nível.</> : <></>}</span>
                <span>{!feat.exclusive ? <>Esta característica pode ser comprada várias vezes.</> : <></>}</span>
            </span>
        </div>
    </div>
    </>;
}