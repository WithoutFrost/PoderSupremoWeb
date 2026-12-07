import { useEffect, useState } from 'react';
import Character from '../../../../Types/Character';
import Defense from "../../../../Types/CharactersTraits/Defense";
import { Power } from '../../../../Types/CharactersTraits/Power';
import ToughnessComponent from './Components/Toughness/Toughness';
import { findEnhancements } from '../../../../Utils/FindInCharacter/FindEnhancements';
import { findImmunity } from '../../../../Utils/FindInCharacter/FindTrait';
import { getAbilityRankByDefenseID, getTotalDefense, getTotalToughness } from '../../../../Utils/GetRanks/Defense';
import DefenseComponent from './Components/Defense';
import { getPowerLevel } from '../../../../Utils/NPCCalculation';
import { useDisplayContext } from '../../../../Components/Context/CharacterDisplayProvider';
import './style.css'

type DefenseTabProps = {
    character?: Character,
    onChange: any,
}

export default function DefensesSection(props: DefenseTabProps) {
    const { character } = useDisplayContext();

    const [defenses, setDefenses] = useState(character.defenses);
    const [powerList, setPowerList] = useState<Power[]>(character.powers);
    const [powerLevel, setPowerLevel] = useState<number>(getPowerLevel(character));
    
    // Atualizar Coisas conforme o personagem muda
    useEffect(() => {
        setDefenses([...character.defenses]);
        setPowerLevel(getPowerLevel(character));
        setPowerList([...character.powers]);
    }, [character]);

    /**
     * Armazena alterações numa Defesa.
     * @param {Defense} defense Defesa Alterada
    **/
    const storeDefenseRank = (defense: Defense) => {
        let index: number = defenses.findIndex((elem: Defense) => elem.id === defense.id);
        let tempDefenses = defenses;
        tempDefenses[index] = defense;        
        // Subo o state.
        props.onChange(tempDefenses);
    }

    /**
     * Informa se as Defesas Ativas estão quebrando Nível de Poder com 
     * Resistência.
     * A função toma em consideração se o personagem é Imune também.
     * @param activeDef Defesa Ativa (Esquiva ou Aparar).
     * @returns {boolean} True: Quebrando Limite.
     */
    function toughLimitCheck(activeDef: Defense): boolean {
        if(!character.isPC) return false;

        let isImmune: boolean = findImmunity(2003, powerList);

        let defRanks: number = getTotalDefense(activeDef.id, character);

        let toughRanks = getTotalToughness(character);

        if(isImmune && defRanks > powerLevel) return true;
        if((defRanks + toughRanks) > (powerLevel * 2)) return true;
        
        return false;
    }

    /**
     * Testa os limites de Nível de Poder com Fortitude e Vontade.
     * @param {Defense} fort Defesa Fortitude
     * @param {Defense} will Defesa Vontade.
     * @returns {boolean}
    **/
    function fortWillLimitCheck(fort: Defense, will: Defense): boolean {
        if(!character.isPC) return false;
        
        let fortRanks: number = fort.rank 
            + getAbilityRankByDefenseID(fort.id, character)
            + findEnhancements(fort.id, character);
        let willRanks: number = will.rank 
            + getAbilityRankByDefenseID(will.id, character)
            + findEnhancements(will.id, character);

        let isImmune: boolean = findImmunity(fort.id, powerList) || findImmunity(will.id, powerList);

        if(isImmune && (fortRanks > powerLevel || willRanks > powerLevel)) return true;
        if((fortRanks + willRanks) > (powerLevel * 2)) { return true; }
        return false;
    }

    return (<>
        <div id="defenses-section">
            <section className={'defenses-section__activeDefense'}>
                <DefenseComponent
                defense      = {defenses[0]} 
                onChange     = {storeDefenseRank}
                abilityText = {"Agilidade"}
                limitBreak  = {toughLimitCheck(defenses[0])}
                />

                <div />

                <DefenseComponent 
                defense      = {defenses[1]} 
                onChange     = {storeDefenseRank}
                abilityText = {"Luta"}
                limitBreak  = {toughLimitCheck(defenses[1])}
                />

                <div id={'defenses-section__toughness'}>
                    <ToughnessComponent defense = {defenses[2]} />
                </div>

            </section>

            <section id={'defenses-section__passiveDefenses'}>
                <DefenseComponent 
                defense     = {defenses[3]}
                onChange    = {storeDefenseRank}
                abilityText = {"Vigor"}
                limitBreak  = {fortWillLimitCheck(defenses[3], defenses[4])}
                />

                <div />

                <DefenseComponent 
                defense     = {defenses[4]}
                onChange    = {storeDefenseRank}
                abilityText = {"Prontidão"}
                limitBreak  = {fortWillLimitCheck(defenses[3], defenses[4])}
                />
            </section>
        </div>
    </>);
}