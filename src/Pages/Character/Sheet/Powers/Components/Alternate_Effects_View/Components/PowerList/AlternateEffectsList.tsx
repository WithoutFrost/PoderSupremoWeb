import React, { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { Power } from "../../../../../../../../Types/CharactersTraits/Power";
import { sortTraitList } from "../../../../../../../../Utils/TraitRendering/TraitsRendering";
import ListedPower from "../../../Listed_Power/ListedPower";
import './style.css';

type Props = {
    list:       Power[],
    activate:   any,
    dynamic:    any,
    limitCheck: any,
    storePower: any,
    deletePower: any
}

export default function AlternateEffectsList(props: Props): ReactElement {
    const [powerList, setList] = useState<Power[]>(props.list);

    useEffect(() => { setList(props.list); }, [props.list]);

    return <>
    <section className={'alternateEffect-listed-grid'}>
        {sortTraitList(powerList).map(
            (power: Power) => <React.Fragment key={power.id}>
            <div 
            className   ="alternate__activate"
            onClick     = {() => props.activate(power.id)}
            >
                <small>Ativo?</small>
                <input 
                type    = "radio"
                checked = {power.isActive} 
                />
            </div>

            <div className={`alternate-list${props.limitCheck(power) ? '--invalid' : ''}`}>
                <ListedPower
                power     = {power}
                onChange  = {props.storePower}
                onDelete  = {props.deletePower}
                />
                {(props.limitCheck(power) && <>
                    <small style={{color: 'red', paddingLeft: '10%'}}>
                        O poder acima está passando do máximo de Pontos.
                    </small>
                </>)}
            </div>
            <div onClick ={() => props.dynamic(power.id)}>
                <b>Dinâmico?</b>
                <input 
                type    = "checkbox" 
                checked = {power.isDynamicEffect}
                />
            </div>
            </React.Fragment>
        )}
    </section>
    <ReactTooltip />
    </>
}