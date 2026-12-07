import { ReactElement, useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { getModifierDescription } from "../../../../../../Utils/FindInCharacter/FindPower";
import RankField from "../../../Components/RankField/RankField";
import ModTypeSnippet from "../Components/ModTypeSnippet";
import ModHeader from "./Components/ModHeader";
import './style.css';

type afflictionProps = {
    modifier: Modifier,
    onStore: any,
    onDelete: any
}

export default function VariableAffliction(props: afflictionProps): ReactElement {
    const [rank, setRank] = useState<number>(props.modifier.rank);
    const [degree, setDegree] = useState<string>(props.modifier.traitText);
    const modDescription = getModifierDescription(props.modifier.id);

    useEffect(() => {
        setRank(props.modifier.rank);
        if(props.modifier.rank !== 2) { setDegree(props.modifier.traitText); }
    }, [props]);

    /**
     * Muda graduação do Modificador.
     * @param {number} val - Número novo de graduação.
     */
    const changeRank = (val: number) => {
        let tempMod: Modifier = props.modifier;
        tempMod.rank = val;
        if(val === 2) tempMod.traitText = 'Todos';
        else tempMod.traitText = '';
        props.onStore(tempMod);
    }

    /**
     * Muda o grau de Condição Variável
     * @param {any} e - e de Evento. Select.
     */
    const changeDegree = (e: any) => {
        let tempMod: Modifier = props.modifier;
        tempMod.traitText = e.target.value;
        props.onStore(tempMod);
    }

    /**
     * Encaminha para deleção do Modificador
     */
    const deleteModifier = () => {
        props.onDelete(props.modifier);
    }

    return <>
        <div className="modifier_block">
            <ModHeader modifier={props.modifier} />
            
            <RankField 
            min     = {1} 
            max     = {2} 
            rank    = {rank} 
            onChange= {changeRank} 
            />
            <div className="grid_display grid_span2">
                {(rank > 1) ? <span className="modifier__max_rank_trait">Todas Condições Variáveis</span>
                : 
                <select defaultValue={degree} onChange={(e: any) => changeDegree(e)}>
                    <option value={''}>- Grau -</option>
                    <option value={'Primeiro'}>Primeiro</option>
                    <option value={'Segundo'}>Segundo</option>
                    <option value={'Terceiro'}>Terceiro</option>
                    </select>
                }
            </div>
            <div>
                <button onClick={deleteModifier} className="dangerButton" 
                data-tip={"Deletar Modificador"} data-class={'def_toolTipText'} >
                    X
                </button>
            </div>
        </div>
        <ReactTooltip />
    </>
}