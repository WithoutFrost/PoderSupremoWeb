import { useEffect, useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

type powerProps = {
    power: Power,
    onChange: any,
}

export default function AffectSenseComponent (props: powerProps) {
    const [baseCost, setBaseCost] = useState<number>(props.power.baseCost);
    const [affectedSense, setAffectedSense] = useState<string>(props.power.affectedTrait);
    const [previousSense, setPreviousSense] = useState<string>(props.power.affectedTrait);

    /**
     * Muda o custo base do Poder.
     * @param {any} e - e de Evento. Evento Select.
    */
    const changeBaseCost = (e: any) => {
        let changedCost: number = Number(e.target.value);
        let tempPower: Power = props.power;
        if(changedCost === 5) { tempPower.affectedTrait = 'Todos os Sentidos'; }
        else if(changedCost < 5) {
            if(tempPower.baseCost === 5) {
                if(previousSense === 'Todos os Sentidos')
                    tempPower.affectedTrait = '';
                else tempPower.affectedTrait = previousSense;
            }
        }
        tempPower.baseCost = changedCost;
        setBaseCost(tempPower.baseCost);
        props.onChange(tempPower);
    }
    
    /**
     * Altera o tipo de sentido.
     * @param {any} e - e de evento. Input Texto.
    */
    const changeAffectedSense = (e: any) => {
        let tempPower: Power = props.power;
        let selectedSense = e.target.value;
        tempPower.affectedTrait = affectedSense;

        setPreviousSense(selectedSense);
        setAffectedSense(tempPower.affectedTrait);
        
        props.onChange(tempPower);
    }

    return(<>
        <div className="affectSensesFields">
            <div><b>SENTIDOS</b>:</div>
            <div>
                <select onChange={changeBaseCost} defaultValue={baseCost}
                className="sense_selection">
                    <option value={0} disabled={true}>-Selecione um Sentido-</option>
                    <option value={1}>1 Sentido</option>
                    <option value={2}>2 Sentidos (Ou visão)</option>
                    <option value={3}>3 Sentidos (Ou visão e um outro sentido)</option>
                    <option value={4}>4 Sentidos (Ou visão e dois outros sentidos)</option>
                    <option value={5}>5 Sentidos (Todos Sentidos)</option>
                </select>
            </div>
            <div className="grid_span2">
                <input 
                type        = "text" 
                placeholder = "Sentidos..."
                value       = {affectedSense}
                onChange    = {(e: any) => setAffectedSense(e.target.value)}
                onBlur      = {changeAffectedSense}
                disabled    = {(baseCost === 5)}
                className   = {"sense_selection"}
                />
            </div>
        </div>
    </>);
}