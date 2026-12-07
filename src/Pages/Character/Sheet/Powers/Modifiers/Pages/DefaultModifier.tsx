import { ReactElement, useState } from "react";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import showParcial from "../../../../../../Utils/CharacterTreatment/ModifierTreatment";
import RankField from "../../../Components/RankField/RankField";
import ModTypeSnippet from "../Components/ModTypeSnippet";
import { modifierTest } from "../../../../../../Utils/FindInCharacter/FindErrors";
import { findEffect, getModifierDescription } from "../../../../../../Utils/FindInCharacter/FindPower";
import ModMultipleMinion from "./ModMultipleMinion";
import { findMass } from "../../../../../../Utils/FindRanksMeasures";
import { Effect } from "../../../../../../Types/CharactersTraits/Effect";
import './style.css';
import ReactTooltip from "react-tooltip";
import ModTraitComponent from "./Components/ModTrait";
import ModPartial from "./Components/ModPartial";
import ModHeader from "./Components/ModHeader";

interface Props {
    power: Power;
    modifier: Modifier;
    onStore: any;
    onDelete: any;
}

export default function DefaultModifier(props: Props) {
    const modifier: Modifier = props.modifier;
    const [modRank, setModRank] = useState<number>(modifier.rank);
    const modDescription = getModifierDescription(modifier.id);
    const isIncreasedMass: boolean = (modifier.id === 10012);

    /**
     * Muda a graduação do Modificador.
     * @param {number} val - Nova graduação do Modificador.
    **/
    const changeRank = (val: number) => {
        let tempMod = modifier;
        tempMod.rank = val;
        setModRank(val);
        props.onStore(tempMod);
    }

    /**
     * Informo se devo mostrar o campo de Parciais.
     * @returns {boolean}
    **/
    function showPartialLocal(): boolean {
        return !(modifier.flat && showParcial(modifier.id));
    }

    /**
     * Encaminha a remoção do Modificador.
    **/
    const deleteModifier = (): void => { 
        props.onDelete(modifier); 
    }

    /**
     * Informa o Máximo de graduações que um Modificador pode ter.
     * @returns {number} - Número máximo de graduações.
    **/
    function maxCheck(): number {
        let effect: (Effect|undefined) = findEffect(props.power.effectID)!;

        // Distância Aumentada
        if(modifier.id === 10017) {
            if(effect.range === 2) return 1;
            else return 2;
        }
        // Duração Aumentada 
        if(modifier.id === 10018) {
            if(effect.duration >= 3) return 1;
            else return 2;
        }
        // Distância Reduzida
        if(modifier.id === 11007) {
            if(effect.range === 2) return 1;
            else return 2;
        }
        return modifier.maxRank;
    }

    /**
     * Confiro se tem erros no Modificador.
     * @returns {boolean}
    **/
    function hasErrors(): boolean {
        if(modifierTest(props.power, modifier).length > 0) return true;
        return false;
    }

    /**
     * Monta o Modificador conforme suas características.
     * @returns 
    **/
    function modifierComponents(): ReactElement {

        // Graduação e Texto.
        if(modifier.ranked && modifier.hasTrait) {
            return(
                <>
                <RankField 
                min     = {1} 
                max     = {maxCheck()} 
                rank    = {modRank} 
                onChange= {changeRank} 
                />
                
                <ModTraitComponent 
                modifier    = {modifier} 
                hasPartial  = {showPartialLocal()}
                onChange    = {props.onStore}
                />
                
                <ModPartial 
                modifier={modifier}
                power   ={props.power}
                onChange={props.onStore}
                />

                </>
            );
        }
        // Só Texto
        else if(!modifier.ranked && modifier.hasTrait) {
            return(<>
                <div className={`grid_span${showPartialLocal() ? '2' : '3'}`}>
                    <ModTraitComponent 
                    modifier    = {modifier} 
                    hasPartial  = {showPartialLocal()}
                    onChange    = {props.onStore}
                    />
                </div>

                <ModPartial 
                modifier={modifier}
                power   ={props.power}
                onChange={props.onStore}
                />
            </>);
        }

        // Graduação, sem Texto
        else if(modifier.ranked && !modifier.hasTrait) {
            return(<>
                <div className={`${!isIncreasedMass && 'grid_span2'}`}>
                    {(modifier.id === 502202)
                    ? <ModMultipleMinion min={2} max={-1} rank={modRank} onChange={changeRank}/>
                    : <RankField 
                        min     = {1} 
                        max     = {maxCheck()} 
                        rank    = {modRank} 
                        onChange= {changeRank} 
                        />
                    }
                </div>
                
                {isIncreasedMass ? <>
                    <span className="grid_span2">
                        Massa Adicional: {findMass(modRank)}
                    </span>
                </>
                : <>
                    {showPartialLocal() 
                    ? <>
                        <ModPartial 
                        modifier={modifier}
                        power   ={props.power}
                        onChange={props.onStore}
                        />
                    </>
                    : <div />}
                </>}
            </>);
        }
        // Sem
        else {
            return(<>
                {showPartialLocal() 
                ? <>
                    <div className="grid_span2"/>
                    <ModPartial 
                    modifier={modifier}
                    power   ={props.power}
                    onChange={props.onStore}
                    />
                </>
                : <div className="grid_span3" />}
            </>
            );
        }
    }

    return <>
    <div className={`modifier_block ${hasErrors() && 'invalidMod'}`}>
        <ModHeader modifier={modifier} />

        {modifierComponents()}

        <button onClick={deleteModifier} 
        className   = {"dangerButton"}
        data-tip    = {"Deletar Modificador"} 
        data-class  = {'def_toolTipText'}>
            X
        </button>
    </div>
    <ReactTooltip />
    </>;

}