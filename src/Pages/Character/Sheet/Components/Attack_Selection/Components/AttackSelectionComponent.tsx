import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { findEffectName } from "../../../../../../Utils/FindInCharacter/FindPower";
import { nameClamping } from "../../../../../../Utils/StringUtils";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import './style.css';

interface attackProps {
    index: number;
    attackID: any;
    attackList: any[];
    onChange: any;
    onDelete: any;
}

export default function AttackSelectionComp(props: attackProps): ReactElement {
    const [chosenAttack, setAttack] = useState<number>(props.attackID);
    const [attackList, setList] = useState<any[]>(props.attackList);

    /**
     * Havendo alteração, atualiza o ID.
    **/
    useEffect(() => { setAttack(props.attackID); }, [props.attackID])
    
    /**
     * Havendo alteração na lista, atualiza lista.
    **/
    useEffect(() => { setList(props.attackList); }, [props.attackList]);

    /**
     * Altera o Ataque em questão.
     * @param {any} - e de Evento. Evento Select.
    **/
    const changeAttack = (e: any): void => {
        props.onChange(props.index, Number(e.target.value));
    }

    /**
     * Pego o nome do efeito
     * @param attack 
     * @returns 
    **/
    function effectNameDisplay(attack: any): string {
        if(attack.id === 0 || attack.id === 2)  return '• Dano'
        if(attack.effectID !== undefined) {
            return `• ${findEffectName(attack.effectID)}`;
        }
        return '';
    }

    return(<>
        <select 
        defaultValue    = {chosenAttack} 
        className       = {"attack_selection"}
        onChange        = {changeAttack}
        >
            <option value={-1}>- Ataque -</option>
            {sortTraitList(attackList).map((elem) => 
            <option 
            key     = {elem.id} 
            value   = {elem.id} 
            title   = {`${elem.name} ${effectNameDisplay(elem)}`}
            >
                {nameClamping(elem.name, 25)} {effectNameDisplay(elem)}
            </option>
            )};
        </select>
        <button 
        className   = {"dangerButton"} 
        data-tip    = {"Remover"}
        onClick     = {() => props.onDelete(chosenAttack)}
        >
            X
        </button>
        <ReactTooltip />
    </>);
}