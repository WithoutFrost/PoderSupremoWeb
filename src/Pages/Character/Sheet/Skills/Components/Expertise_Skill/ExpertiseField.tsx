import { useState, useEffect } from "react";
import { ExpertiseSkill } from "../../../../../../Types/CharactersTraits/Skill";
import RankButton from "../../../../../../Components/RankButton";
import SkillDescription from "../../SkillDescriptionModal";
import './style.css';
import ReactTooltip from "react-tooltip";

interface Props {
    skill: ExpertiseSkill;
    abilityAbrev?: string;

    abilityRanks: number;
    enhancedRank: number;
    onChange: any;
    onDelete: any;

    nullAbi: boolean;
    limitBreak: boolean;
}

export default function ExpertiseSkillComponent(props: Props){

    const [rank, setRank] = useState<number>(props.skill.rank);
    const [trait, setTrait] = useState<any>(props.skill.trait);

    const [abilityRanks] = useState<number>(props.abilityRanks);
    const [enhancedRank] = useState<number>(props.enhancedRank);
    const [total, setTotal] = useState<number>(props.skill.rank + props.abilityRanks + props.enhancedRank);

    const [isNullAbi, setIsNullAbi] = useState<boolean>(props.nullAbi);

    /** * Caso haja alterações de ficha, atualizo os valores. * **/
    useEffect(() => { 
        setTotal(props.skill.rank + props.abilityRanks + props.enhancedRank);
        setRank(props.skill.rank);
        setTrait(props.skill.trait);
        setIsNullAbi(props.nullAbi);
    }, [props]);

    // Altera Graduação.
    const changeRank = (val: number) => {
        let _newRank = rank + Number(val);
        let tempSkill = props.skill;
        tempSkill.rank = _newRank;
        props.onChange(tempSkill);
    }

    // Total de Tudo
    function changeTotal(val: number) {
        let _newRank: number = val - (enhancedRank + abilityRanks);
        if(_newRank < 0) _newRank = 0;
        let tempSkill = props.skill;
        tempSkill.rank = _newRank;
        props.onChange(tempSkill);
    }

    // Mudar a Descrição.
    const changeTrait = (e: any) => {
        let _newTrait: string = e.target.value;
        let tempSkill = props.skill;
        tempSkill.name = `Especialidade: ${_newTrait}`;
        tempSkill.trait = _newTrait;
        props.onChange(tempSkill);
    }

    // Remover uma Perícia.
    const deleteSkill = () => { props.onDelete(props.skill.id); }

    /**
     * Testa se devo bloquear o botão mínimo.
     * @returns {boolean} - Verdadeiro se deve bloquear.
    */
    function minCheck(): boolean { return rank === 0 || blockRank(); }

    /**
     * Testa se devo bloquear o item de qualquer forma.
     * @returns {boolean} - Verdadeiro se deve bloquear.
    */
    function blockRank(): boolean {
        if(isNullAbi && abilityRanks === -5) return true;
        return false;
    }

    // Rendering
    function skillTotalRendering () {

        if(isNullAbi && abilityRanks === -5) return <span>Nulo</span>;
        return <>
            <RankButton isPlus={false} blockTest={minCheck()} changeUnit={changeRank} />
            <input 
            type     = "number"
            min      = {0}
            value    = {total}
            onChange={(e: any) => setTotal(Number(e.target.value))}
            onBlur  = {(e: any) => changeTotal(Math.floor(Number(e.target.value)))}
            data-tip = {
                `Graduação ${rank} + `
                + `Habilidade ${abilityRanks} + `
                + `Valor Aumentado ${enhancedRank} = `
                + `Total ${total}`
            }
            data-class={'def_toolTipText'}
            />
            <RankButton isPlus={true} blockTest={blockRank()} changeUnit={changeRank} />
        </>;
    }

    return(<>
        <div className={`skill_item ${(props.limitBreak) && 'invalidCell'}`}>
            <span> <SkillDescription skillName="Especialidade" /> </span>
        </div>

        <span>{rank}</span>

        <fieldset className={`skill_item flex ${(props.limitBreak) && 'invalidCell'}`}>
            {skillTotalRendering()} 
        </fieldset>

        <div> {(props.abilityAbrev) ? <>{props.abilityAbrev}</> : <>INT</>} </div>

        <div className="skill_item">
            <input 
            type      = "text" 
            value     = {trait} 
            onChange  = {(e: any) => setTrait(e.target.value)}
            onBlur    = {changeTrait} 
            placeholder="Campo..."
            className = "expertise-input"
            />
        </div>

        <div className="skill_item"> {rank/2} </div>

        <div>
            <button onClick={deleteSkill} className="dangerButton">X</button>
        </div>
        <ReactTooltip />
    </>);
}
