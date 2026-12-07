import { useState, useEffect, ReactElement } from 'react';
import Defense from '../../../../../Types/CharactersTraits/Defense';
import ReactTooltip from 'react-tooltip';
import { useDisplayContext } from '../../../../../Components/Context/CharacterDisplayProvider';
import { getAbilityRankByDefenseID, getEnhancedDefense } from '../../../../../Utils/GetRanks/Defense';
import DefenseAbilityComponent from './Ability/DefenseAbilityComp';
import DefenseTotalComponent from './Total/DefenseTotal';
import DefenseRankComponent from './BaseRank/DefenseRankComp';
import { findDefenseNull, findImmunity, findIsPartialImmune } from '../../../../../Utils/FindInCharacter/FindTrait';
import DefenseHeaderComponent from './Header/DefenseHeader';
import './style.css'
import EnhancedDefense from './Enhanced/EnhancedDefenseComp';

interface defensesProps {
    defense : Defense;
    abilityText: string;
    limitBreak: boolean;
    onChange: (defense: Defense) => void;
}

export default function DefenseComponent(props: defensesProps) {
    const { character } = useDisplayContext();
    const defense: Defense = props.defense;

    const [baseRank, setBaseRank] = useState<number>(props.defense.rank);
    const [abilityRanks, setAbilityRanks] = useState<number>(getAbilityRanks());
    const [enhancedRank, setEnhancedRanks] = useState<number>(getEnhancedRanks());
    const [isAbilityNull, setNull] = useState<boolean>(getAbilityNull());
    const [isImmune, setImmune] = useState<boolean>(getImmunity());
    const [isPartialImmune, setPartialImmune] = useState<boolean>(getPartial());
    const [limitBreak, setLimitedBreak] = useState<boolean>(props.limitBreak);

    // Atualiza os valores vindo dos props.
    useEffect(() => {
        setBaseRank(props.defense.rank);
        setAbilityRanks(getAbilityRanks());
        setEnhancedRanks(getEnhancedRanks());
        setImmune(getImmunity());
        setNull(getAbilityNull());
        setPartialImmune(getPartial());
        setLimitedBreak(props.limitBreak);
    }, [props]);

    function getAbilityRanks(): number { 
        // Vontade 
        if(defense.id === 1005) {
            let willNull: boolean = findDefenseNull(1005, character);
            return !(willNull) ? getAbilityRankByDefenseID(1005, character) : -5;
        }
        return getAbilityRankByDefenseID(defense.id, character);
    }

    function getEnhancedRanks(): number {
        return getEnhancedDefense(defense.id, character);
    }

    function getImmunity(): boolean { return findImmunity(defense.id, character.powers) }
    function getPartial(): boolean { return findIsPartialImmune(defense.id, character.powers); }
    function getAbilityNull(): boolean { return findDefenseNull(defense.id, character); }

    // ***********************
    // Funções do Componente.
    // ***********************
    const changeRank = (value: number): void => {
        let tempDefense = props.defense;
        let newRank: number = 0;
        if(value > 0) newRank = value;
        tempDefense.rank = Math.floor(newRank);
        // setBaseRank(tempDefense.rank);
        props.onChange(tempDefense);
    }    

    return (<>
        <div className={`defense_comp${limitBreak ? '--invalid' : ''}`}>
            <DefenseHeaderComponent defense={defense} />

            <section className='defense_comp__body'>
                {/** Campo de Graduação */}
                <DefenseRankComponent 
                rank        = {baseRank} 
                enhanced    = {enhancedRank}
                isImmune    = {isImmune}
                isNull      = {isAbilityNull}
                changeRank  = {changeRank} 
                />

                {/** Campo da Habilidade */}
                <DefenseAbilityComponent 
                rank    ={abilityRanks} 
                abiName ={props.abilityText} 
                />

                {/** Campo do Total */}
                <DefenseTotalComponent 
                defense     = {defense}
                baseRank    = {baseRank}
                abilityRanks= {abilityRanks}
                enhancedRanks= {enhancedRank}
                isImmune    = {isImmune}
                changeRank  = {changeRank}
                abilityNull = {isAbilityNull}
                />
            </section>

            {(isPartialImmune && !isImmune) && <>
            <div className='defense_comp__footer'>
                <span>Esta Defesa é imune a metade da graduação dos efeitos.</span>
            </div>
            </>}
        </div>
        <ReactTooltip />
    </>);
}