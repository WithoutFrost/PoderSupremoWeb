import { useState, ReactElement, useEffect } from 'react';
import ReactTooltip from 'react-tooltip';
import { Skill } from '../../../../../../Types/CharactersTraits/Skill';
import RankButton from '../../../../../../Components/RankButton';
import SkillDescription from '../../SkillDescriptionModal';
import './style.css';

interface Props {
    skill: Skill;
    enhancedRank: number;
    abilityRanks: number;
    abilityAbrev: string;
    powerRanks: number;
    onChange: any;

    nullAbi: boolean;
    isImmune: boolean;
    limitBreak: boolean;
}

export default function DefaultSkillComponent(props : Props) {

    const [skillRank, setRank] = useState<number>(props.skill.rank);
    const [abilityRanks] = useState<number>(props.abilityRanks);
    const [enhancedRank] = useState<number>(props.enhancedRank);
    const [powerRanks] = useState<number>(props.powerRanks);
    const [total, setTotal] = useState<number>(props.skill.rank + props.abilityRanks + props.enhancedRank + props.powerRanks);

    const [isNullAbi, setIsNullAbi] = useState<boolean>(props.nullAbi);
    const [isImmune, setIsImmuneAbi] = useState<boolean>(props.isImmune);

    /*** Caso haja alterações de ficha, atualizo os valores. ***/
    useEffect(() => { 
        setTotal(props.skill.rank + props.abilityRanks + props.enhancedRank + props.powerRanks);
        setRank(props.skill.rank);
        setIsNullAbi(props.nullAbi);
        setIsImmuneAbi(props.isImmune);
    }, [props]);

    /**
     * Incrementa ou decrementa graduação da Perícia.
     * @param {number} rank - Incremento ou Decremento.
    **/
    const changeRank = (rank: number) => {
        let _newRank: number = skillRank + Number(rank);
        let tempSkill = props.skill;
        tempSkill.rank = _newRank;
        props.onChange(tempSkill);
    }

    /**
     * Muda o total da perícia.
     * @param {number} val - O novo valor de total da perícia.
    **/
    function changeTotal(val: number) {
        let _newRank: number = val - (enhancedRank + abilityRanks + powerRanks);
        if(_newRank < 0) _newRank = 0;
        let tempSkill = props.skill;
        tempSkill.rank = _newRank;
        props.onChange(tempSkill);
    }

    /**
     * Testa se devo bloquear o botão mínimo.
     * @returns {boolean} - Verdadeiro se deve bloquear.
    **/
    function minCheck(): boolean { return skillRank === 0 || blockRank(); }

    /**
     * Testa se devo bloquear o item de qualquer forma.
     * @returns {boolean} - Verdadeiro se deve bloquear.
    **/
    function blockRank(): boolean {
        if(isNullAbi && abilityRanks === -5) return true;
        return false;
    }

    /**
     * Renderizo o valor total de Perícia. 
     * → Caso seja Nula ou Imune, esse total é apresentado apenas como texto.
     * → Do contrário, apresenta o Input editável.
     * @returns {ReactElement} - Elemento Renderizado.
    **/
    function skillTotalRendering(): ReactElement {

        if(isNullAbi && abilityRanks === -5) return <span>Nulo</span>;
        if(isImmune) return <span>Imune</span>;
        return <>
            <RankButton isPlus={false} blockTest={minCheck()} changeUnit={changeRank} />
            <input 
            type     = "number"
            value    = {total}
            onChange= {(e: any) => setTotal(Number(e.target.value))}
            onBlur  = {(e: any) => changeTotal(Math.floor(Number(e.target.value)))}
            data-tip = {
                `Graduação ${skillRank} + `
                + `Habilidade ${abilityRanks} + `
                + `Valor Aumentado ${enhancedRank} = `
                + `Total ${total}`
            }
            data-class={'def_toolTipText'}
            />
            <RankButton isPlus={true} blockTest={blockRank()} changeUnit={changeRank} />
        </>;
    }

    return (<>
        <div className={`skill_item ${(props.limitBreak) && 'invalidCell'}`}> 
            <span> <SkillDescription skillName={props.skill.name} /> </span>
        </div>

        <span>{skillRank}</span>

        <fieldset className={`skill_item flex ${(props.limitBreak) && 'invalidCell'}`}>
            {skillTotalRendering()}
        </fieldset>

        <div>{props.abilityAbrev}</div>

        <div />

        <div className="skill_item"> {skillRank/2} </div>

        <div />
    </>);
}