import { useState, useEffect, ReactElement } from 'react';
import Character from '../../../../Types/Character';
import { Skill, ExpertiseSkill, CombatSkill } from '../../../../Types/CharactersTraits/Skill';
import Modal from '../../../../Components/Modals/Modal';
import DefaultSkillComponent from './Components/Default_Skill/DefaultSkill'
import { findEnhancedAdvantage, findEnhancements, getGrowthShrinkRanksByTrait } from '../../../../Utils/FindInCharacter/FindEnhancements';
import { Power } from '../../../../Types/CharactersTraits/Power';
import { Ability } from '../../../../Types/CharactersTraits/Ability';
import { findAdvantage, getEnhancedAbilityByID } from '../../../../Utils/FindInCharacter/FindTrait';
import { findAbilityBySkill, getAbilityRankBySkill } from '../../../../Utils/GetRanks/Skills';
import { skillsRank } from '../../../../Utils/GetPoints';
import { sortTraitList, typeOfSkill } from '../../../../Utils/TraitRendering/TraitsRendering';
import { Advantage } from '../../../../Types/CharactersTraits/Advantage';
import CombatSkillField from './Components/Combat_Skill/CombatSkill';
import ExpertiseSkillComponent from './Components/Expertise_Skill/ExpertiseField';
import ExtraSkillsModal from './Components/Modal/ExtraSkillsModal';
import { findAbilityByID } from '../../../../Utils/GetRanks/Abilities';
import { getPowerLevel } from '../../../../Utils/NPCCalculation';
import { _CharacterManager } from '../../../../Utils/Builders-Factories/CharacterManager';
import { useDisplayContext } from '../../../../Components/Context/CharacterDisplayProvider';
import './style.css';

interface Props {
    character?: Character;
    onChange: any;
}

export default function SkillsSection(props: Props) {
    const { character } = useDisplayContext();

    const [abilities, setAbilities] = useState<Ability[]>(character.abilities);
    const [skills, setSkills] = useState<Skill[]>(character.skills);
    const [extras, setExtras] = useState<Skill[]>(character.extraSkills);
    const [powerList, setPowerList] = useState<Power[]>(character.powers);
    const [showModal, setShow] = useState<boolean>(false)

    useEffect(() => {
        setAbilities([...character.abilities]);
        setSkills([...character.skills]);
        setExtras([...character.extraSkills]);
        setPowerList([...character.powers]);
    }, [character]);

    /**
     * Adiciona uma Perícia extra.
     * @param {number} skillType Tipo ID de Perícia
    **/
    const addExtraSkill = (skillType: number): void => {
        _CharacterManager.createSkill(extras, skillType);
        props.onChange(skills, extras);
    }

    /**
     * Armazena uma Perícia alterada.
     * @param {Skill} skill Perícia Alterada.
    */
    const storeSkill = (skill: Skill) => {
        // let tempSkills: Skill[] = skillls;
        // let skillIndex: number = tempSkills.findIndex(elem => elem.id === skill.id);
        // tempSkills[skillIndex] = {...skill};
        // setSkills([...tempSkills]);
        props.onChange(skills, extras); 
    }

    /**
     * Armazena Perícia Extra Alterada.
     * @param {Skill} skill Perícia (extra) Alterada.
    */
    const storeExtraSkill = (skill: Skill) => {
        // let tempExtras: Skill[] = extras;
        // let skillIndex: number = tempExtras.findIndex(elem => elem.id === skill.id);
        // tempExtras[skillIndex] = {...skill};
        props.onChange(skills, extras);
    }

    /**
     * Deleta Perícia Extra.
     * @param {number} skillID ID da Perícia.
    */
    const deleteSkill = (skillID: number) => {
        let tempExtras: Skill[] = extras;
        _CharacterManager.deleteSkill(tempExtras, skillID, () => { 
            props.onChange(skills, tempExtras); 
        });
        props.onChange(skills, tempExtras);
    }

    /**
     * Retorna graduações de Vantagem de Ataque para Perícias de Combate.
     * @param isRanged Se perícia de Combate é À Distância
     * @returns {number} Graduações de Vantagens de Ataque.
    */
    function getAdvantageHitBonus(isRanged: boolean): number {
        let bonusRanks: number = 0;
        let advID: number = (isRanged) ? 4011 : 4013;
        let bonusAdv: (Advantage|undefined) = findAdvantage(advID, character.advantages);
        let enhancedAdvs: Advantage[] = findEnhancedAdvantage(advID, character.powers);
        if(bonusAdv) bonusRanks += bonusAdv.rank;
        bonusRanks += enhancedAdvs.reduce((total, adv) => { return total + adv.rank; }, 0);
        return bonusRanks;
    }

    /**
     * Retorna componente de renderização de perícia a partir do 
     * tipo de perícia.
     * 
     * @param {Skill} skill Perícia a ser Renderizada
     * @returns {ReactElement} Componente de Perícia 
    */
    function renderSkills(skill: Skill): ReactElement {        
        // Close Combat abilities 3
        if(typeOfSkill(skill) === 3){
            return <CombatSkillField key = {skill.id} 
                character       = {character}
                skill           = {skill as CombatSkill} 
                advantagesRanks = {getAdvantageHitBonus((skill as CombatSkill).isRanged)}
                abilityRanks    = {getEnhancedAbilityByID(abilities[4].id, character)}
                enhancedRank    = {findEnhancements(skill.id, character)}
                onChange        = {storeExtraSkill}
                onDelete        = {deleteSkill}
                nullAbi  = {abilities[3].isNull}
                isImmune = {false}
            />
        }
        // Ranged Combat abilities 4
        else if(typeOfSkill(skill) === 2) {
            return <CombatSkillField key = {skill.id}
                character       = {character}
                skill           = {skill as CombatSkill} 
                advantagesRanks = {getAdvantageHitBonus((skill as CombatSkill).isRanged)}
                abilityRanks    = {getEnhancedAbilityByID(abilities[3].id, character)}
                enhancedRank    = {findEnhancements(skill.id, character)}
                onChange        = {storeExtraSkill}
                onDelete        = {deleteSkill}
                nullAbi  = {abilities[4].isNull}
                isImmune = {false}
            />
        }
        // Expertise abilities 5
        else if(typeOfSkill(skill) === 1) {
            return <ExpertiseSkillComponent key = {skill.id} 
                skill   = {skill as ExpertiseSkill} 
                abilityRanks = { getEnhancedAbilityByID((skill as ExpertiseSkill).abilityID, character) }
                abilityAbrev = { findAbilityByID((skill as ExpertiseSkill).abilityID, character)!.abrev }
                enhancedRank = { findEnhancements(skill.id, character) }
                onChange   = {storeExtraSkill}
                onDelete   = {deleteSkill}
                nullAbi    = { findAbilityByID((skill as ExpertiseSkill).abilityID, character)!.isNull }
                limitBreak = {brokenLimit(skill)}
            />
        }
        else {
            return <DefaultSkillComponent key = {skill.id}
                skill = {skill}
                abilityRanks = {getAbilityRankBySkill(skill, character)}
                abilityAbrev = {findAbilityBySkill(skill, character).abrev}
                enhancedRank = {findEnhancements(skill.id, character)}
                powerRanks   = {getGrowthShrinkRanksByTrait(skill.id, powerList)}
                onChange   = {storeSkill}
                nullAbi    = {findAbilityBySkill(skill, character).isNull}
                isImmune   = {false}
                limitBreak = {brokenLimit(skill)}
            /> 
        }
    }

    /**
     * Testa se a Perícia quebrou os limites de Nível de Poder.
     * @param {Skill} skill Perícia a ser testada
     * @returns {boolean} Informa se a perícia quebrou os limites de NP.
    **/
    function brokenLimit(skill: Skill): boolean {
        if(!character.isPC) return false;
        
        let enhancedRank: number = findEnhancements(skill.id, character);
        let abilityRanks: number = getAbilityRankBySkill(skill, character);

        if((skill.rank + enhancedRank + abilityRanks) > (getPowerLevel(character) + 10)) {
            return true;
        }
        return false;
    }

    return (<>
        <Modal title={"Adicionar Perícia"} show={showModal} closeButton={true} onClose={() => setShow(false)}>
            <ExtraSkillsModal onChange={addExtraSkill} />
        </Modal>

        <div id="skills_section">
            <div className="section__header__text" id="skill_header">
                <span>{skillsRank(character)} graduações de Perícias</span>
            </div>

            {/**
             Perícias ({Math.ceil(SkillsSpent(character))} pontos/{SkillsRank(character)} grad.)
            */}

            <div className='section__addButton__block'>
                <button onClick={() => setShow(true)} className='section__addButton__button'>
                    Adicionar Perícia
                </button> 
            </div>
            
            <div id={'skill_table'}>
                <small>Nome</small>
                <small data-tip={'Graduações'}>Grad.</small>
                <small>Total</small>
                <small data-tip={'Habilidade'}>Habi.</small>
                <small>Campo</small>
                <small>Pontos</small>
                <small></small>

                <div id={'skill_body'}>
                    {sortTraitList(skills.concat(extras)).map((elem: Skill) => renderSkills(elem))}
                </div>
            </div>
        </div>
    </>);
}