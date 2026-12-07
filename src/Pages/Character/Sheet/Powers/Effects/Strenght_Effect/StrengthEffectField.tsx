import { useState } from "react";
import { StrengthEffect } from "../../../../../../Types/CharactersTraits/Power";
import EffectDescriptionModal from "../../Components/Effect_Description_Modal/EffectDescriptionModal";
import { PowerTotal } from "../../View/PowerTotal";
import StrEffect_PowerRank from "./StrEff_PowerRank";
import PowerParameters from "../../View/PowerParameters";
import { PowerConfigOpts } from "../../View/Headers/Components/PowerConfigOpts";
import ReactTooltip from "react-tooltip";
import './style.css';

interface powerProps {
    power: StrengthEffect;
    strength: number;
    storePower: any;
    onDelete: any;
}

export default function StrengthEffectView(props: powerProps){
    const [powerName, setName] = useState<string>(props.power.name);
    const [powerRank, setRank] = useState<number>(props.power.rank);
    const [unboundedStrength, setUnboundedStrength] = useState<boolean>(props.power.unboundedStrength);
    const [strengthRank] = useState<number>(props.power.strengthRanks);

    /**
     * 
     * @param {any} e - e de evento. Input de Texto.
    */
    const changeName = (e: any) => { 
        let _newName = e.target.value;
        let tempPower: StrengthEffect = props.power;
        tempPower.name = _newName;
        setName(tempPower.name);
        props.storePower(tempPower);
    }

    /**
     * Altera manualmente a graduação do Efeito.
     * @param {any} e - e de Evento. Input de Número.
    */
    const changeRank = (newRank: number) => {
        let tempPower: StrengthEffect = props.power;
        tempPower.rank = newRank;
        setRank(tempPower.rank);
        props.storePower(tempPower);
    }

    /**
     * Altera se está 
     * @param {boolean} state - Novo estado.
    */
    const changeUnboundedStrength = (state: boolean) => {
        let tempPower: StrengthEffect = props.power;
        tempPower.unboundedStrength = state;
        setUnboundedStrength(tempPower.unboundedStrength);
        props.storePower(tempPower);
    }

    function minCheck(): boolean { return !unboundedStrength;}
    function maxCheck(): boolean { return !unboundedStrength; }

    return(<>
    
        <div className="damage_header">
            <div> <EffectDescriptionModal effectID={props.power.effectID} /> </div>
            <div>
                <input 
                type      = "text"
                className = {"power__title_input"}
                value     = {powerName} 
                onChange  = {(e: any) => setName(e.target.value)}
                onBlur    = {changeName}
                />
                <PowerConfigOpts power={props.power} storePower={props.storePower} />
            </div>
            <div> <PowerParameters power={props.power} />  </div>
            <div 
            className   = "power_totalSpent" 
            data-class  = {'def_toolTipText'}
            data-tip    = {'Suas graduações de Força vão somar para a graduação final do Dano e também no cálculo com Extras e Falhas.'}
            style={{display: 'grid', gridAutoFlow: 'column', cursor: 'pointer'}}
            onClick={() => changeUnboundedStrength(!unboundedStrength)}>
                <span>Sem Força Máxima?</span>
                <input 
                type    = "checkbox" 
                checked = {unboundedStrength} 
                onChange= {() => changeUnboundedStrength(!unboundedStrength)}
                />
            </div>
        </div>
        <div className="power_rank__container">
            <div className={"Centered-Cells"}>
                <div className="">
                    <StrEffect_PowerRank 
                    min     = {0} 
                    max     = {Number.POSITIVE_INFINITY} 
                    rank    = {powerRank}
                    unboundedStrength= {unboundedStrength}
                    strengthRank={strengthRank}
                    blockMax= {maxCheck()}
                    blockMin= {minCheck()}
                    onChange= {changeRank} 
                    />
                </div>
                <PowerTotal power={props.power} />
            </div>
        </div>
        <ReactTooltip />
    </>);
}