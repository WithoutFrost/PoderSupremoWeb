import { ReactElement, useEffect, useState } from "react";

import Character from "../../../../../../Types/Character";
import ChosenAttacks from "../../../../../../Types/CharactersTraits/ChosenAttacks";
import { CombatSkill } from "../../../../../../Types/CharactersTraits/Skill";
import { FindAllAttacks } from "../../../../../../Utils/FindInCharacter/FindTrait";
import CombatAttacksModal from "../../../Components/Attack_Selection/AttackSelectionModal";
import RankButton from "../../../../../../Components/RankButton";
import SkillDescription from "../../SkillDescriptionModal";
import { getSkillName } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import ReactTooltip from "react-tooltip";
import './style.css';

interface Props {
    skill: CombatSkill;
    character: Character;
    advantagesRanks: number;
    abilityRanks: number;
    enhancedRank: number;
    onChange: any;
    onDelete: any;
    nullAbi: boolean;
    isImmune: boolean;
}

export default function CombatSkillField(props: Props) {
    const [attackList] = useState<any[]>(FindAllAttacks(props.character, props.skill.isRanged));
    const [chosenAttacks, setChosenAttacks] = useState<ChosenAttacks>(props.skill.chosenAttacks);
    const [advantageRanks] = useState<number>(props.advantagesRanks);
    const [abilityRanks] = useState<number>(props.abilityRanks);
    const [enhancedRank] = useState<number>(props.enhancedRank);
    
    const [rank, setRank] = useState<number>(props.skill.rank);
    const [total, setTotal] = useState<number>(props.skill.rank + props.abilityRanks + props.enhancedRank + props.advantagesRanks);

    const [isNullAbi, setIsNullAbi] = useState<boolean>(props.nullAbi);
    const [isImmune, setIsImmuneAbi] = useState<boolean>(props.isImmune);

    /** * Caso haja alterações de ficha, atualizo os valores. * ***/
    useEffect(() => {
        setTotal(props.skill.rank + props.abilityRanks + props.enhancedRank + props.advantagesRanks);
        setRank(props.skill.rank);
        setChosenAttacks({...props.skill.chosenAttacks});
        setIsNullAbi(props.nullAbi);
        setIsImmuneAbi(props.isImmune);
    }, [props]);

    /**
     * Incrementa ou decrementa o valor da graduação da Perícia.
     * @param {number} val Valor a ser incrementado na graduação.
    **/
    const changeRank = (val: number): void => {
        let _newRank = rank + Number(val);
        let tempSkill = props.skill;
        tempSkill.rank = _newRank;
        props.onChange(tempSkill);
    }

    /**
     * Altera o valor do total da Perícia.
     * @param {number} val Valor do total. Será reajustado conforme os outros valores que se somam.
    **/
    function changeTotal(val: number) {
        let _newRank: number = val - (enhancedRank + abilityRanks + advantageRanks);
        if(_newRank < 0) _newRank = 0;
        let tempSkill = props.skill;
        tempSkill.rank = _newRank;
        props.onChange(tempSkill);
    }

    /**
     * Armazena a lista de Ataques alterada e armazena na Perícia.
     * @param {ChosenAttacks} chosenList Lista de Ataques Alterada.
    **/
    const changeAttacks = (chosenList: ChosenAttacks): void => {
        let tempSkill: CombatSkill = props.skill;
        let unique = new Set(chosenList.list);
        chosenList.list = Array.from(unique);
        
        tempSkill.chosenAttacks = chosenList;
        tempSkill.name = getSkillName(attackList, tempSkill);
        setChosenAttacks({...tempSkill.chosenAttacks});
    
        props.onChange(tempSkill);
    }

    // Remover uma Perícia.
    const deleteSkill = (): void => { props.onDelete(props.skill.id); }

    /**
     * Testa se devo bloquear o botão mínimo.
     * @returns {boolean} - Verdadeiro se deve bloquear.
    **/
    function minCheck(): boolean { return rank === 0 || blockRank(); }

    /**
     * Testa se devo bloquear o item de qualquer forma.
     * @returns {boolean} - Verdadeiro se deve bloquear.
    **/
    function blockRank(): boolean {
        if(isNullAbi && abilityRanks === -5) return true;
        return false;
    }

    /**
     * 
     * → Caso seja Habilidade Nula sem aumentos, escreve Nulo.
     * → Caso seja Imune, manda Imune.
     * @returns {ReactElement} Elemento HTML. 
    **/
    function skillTotalRendering(): ReactElement {
        if(isNullAbi && abilityRanks === -5) return <span>Nulo</span>;
        if(isImmune) return <span>Imune</span>;
        return <>
            <RankButton isPlus={false} blockTest={minCheck()} changeUnit={changeRank} />
            <input 
            type    = "number"
            min     = {0}
            value   = {total}
            onChange= {(e: any) => setTotal(Number(e.target.value))}
            onBlur  = {(e: any) => changeTotal(Math.floor(Number(e.target.value)))}
            data-tip= {
                `Graduação ${rank} + `
                + `Habilidade ${abilityRanks} + `
                + `Vantagens ${advantageRanks} + `
                + `Valor Aumentado ${enhancedRank} = `
                + `Total ${total}`
            }
            data-class={'def_toolTipText'}
            />
            <RankButton isPlus={true} blockTest={blockRank()} changeUnit={changeRank} />
        </>;
    }

    return(<>
        <div className="skill_item">
            <span> 
                <SkillDescription skillName={(props.skill.isRanged) ? 'Combate À Distância' : `Combate Corpo-a-corpo`} /> 
            </span>
        </div>

        <span>{rank}</span>
        
        <fieldset className={"skill_item flex"}>
            {skillTotalRendering()}
        </fieldset>

        <div>{(props.skill.isRanged) ? <>DES</> : <>LUT</>}</div>

        <div className="skill_item">
            <CombatAttacksModal 
            traitChosen = {chosenAttacks}
            attackList  = {attackList} 
            onChange    = {changeAttacks} 
            />
        </div>
        
        <div className="skill_item"> {rank/2} </div>

        <button onClick={deleteSkill} className="dangerButton">X</button>
    </>);
}