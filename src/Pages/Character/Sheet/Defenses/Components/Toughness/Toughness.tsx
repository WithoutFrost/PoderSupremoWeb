import { useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import Defense from "../../../../../../Types/CharactersTraits/Defense";
import { getGrowthShrinkRanksByTrait } from "../../../../../../Utils/FindInCharacter/FindEnhancements";
import { findDefensiveRoll, FindProtection } from "../../../../../../Utils/FindInCharacter/FindToughness";
import { findImmunity } from "../../../../../../Utils/FindInCharacter/FindTrait";
import { getAbilityRankByDefenseID, getTotalDefense, getTotalToughness } from "../../../../../../Utils/GetRanks/Defense";
import DefenseHeaderComponent from "../Header/DefenseHeader";
import './style.css';
import ToughAbility from "./Components/ToughAbility";
import ToughnessDescriptionComp from "./Components/ToughDescription";
import ToughAdvantages from "./Components/ToughAdvantage";
import ToughPowerEquip from "./Components/ToughPowerEquip";
import { findArmorBonus } from "../../../../../../Utils/FindInCharacter/FindBonus";
import { getPowerLevel } from "../../../../../../Utils/NPCCalculation";

interface toughnessProps {
    defense: Defense;
}

export default function ToughnessComponent(props : toughnessProps) {
    const { character } = useDisplayContext();
    const toughness: Defense = props.defense;

    const [abilityRanks, setAbilityRanks]   = useState<number>(getAbilityRanks());
    const [powerRanks, setPowerRanks]       = useState<number>(getPowerRanks());
    const [advRanks, setAdvRanks]           = useState<number>(getAdvantageRanks());
    const [enhancedRank, setEnhancedRank]   = useState<number>(getEnhancedRanks());
    const [isNullAbi, setNull]              = useState<boolean>(isAbilityNull());
    const [limitBreak, setLimitedBreak]     = useState<boolean>(limitCheck());
    const [isImmune, setImmune]             = useState<boolean>(getImmunity());

    // Atualizar valores do props.
    useEffect(() => {
        setAbilityRanks(getAbilityRanks());
        setPowerRanks(getPowerRanks());
        setAdvRanks(getAdvantageRanks());
        setEnhancedRank(getEnhancedRanks());
        setImmune(getImmunity());
        setNull(isAbilityNull());
        setLimitedBreak(limitCheck());
    }, [character]);


    function getAbilityRanks(): number { 
        return getAbilityRankByDefenseID(toughness.id, character); 
    }
    function getPowerRanks(): number { 
        let powerRanks: number = FindProtection(character.powers);
        let equipRanks: number = findArmorBonus(character.equipment);
        return (powerRanks >= equipRanks) ? powerRanks : equipRanks;
    }
    function getAdvantageRanks(): number { return findDefensiveRoll(character); }
    function getEnhancedRanks(): number { 
        // Chamando aqui porque sem função vai me dar problema de inicialização.
        let vigorNull: boolean = isAbilityNull();
        if(!vigorNull) return 0;
        return getGrowthShrinkRanksByTrait(2003, character.powers);
    }
    function getImmunity(): boolean { return findImmunity(toughness.id, character.powers); }
    function isAbilityNull(): boolean { return character.abilities[1].isNull; }

    function limitCheck(): boolean {
        if(!character.isPC) return false;
        let powerLevel: number = getPowerLevel(character);

        let isImmune: boolean = findImmunity(2003, character.powers);


        let parryRanks: number = getTotalDefense(2001, character);
        let dodgeRanks: number = getTotalDefense(2002, character);
        
        let toughRanks = getTotalToughness(character);

        if(isImmune && (parryRanks > powerLevel || dodgeRanks > powerLevel)) {
            return true;
        }

        let anyDefenseBreak: boolean = (parryRanks + toughRanks > (powerLevel * 2)) || (dodgeRanks + toughRanks > (powerLevel * 2));
        
        if(anyDefenseBreak) return true;
        
        return false;
    }

    // Rendering
    function defenseTotalRendering () {
        if(isNullAbi) {
            return <>
            <span className='defense_comp__totalText'> 
                {0 + powerRanks + advRanks + enhancedRank} 
            </span>
            </>;
        }

        if(isImmune) return <span className='defense_comp__totalText'>Imune</span>;

        return <>
        <span >
            {abilityRanks + powerRanks + advRanks + enhancedRank}
            {(advRanks > 0) && <>/{abilityRanks + powerRanks + enhancedRank} vulnerável</>}
        </span>
        </>;
    }

    return (<>
        <div className={`defense_comp${limitBreak ? '--invalid':''}`}>

            <DefenseHeaderComponent defense={props.defense} />

            <div id='toughness_section'>
                <ToughnessDescriptionComp />
                
                <div id="toughness__total" className="defense_comp__body__section">
                    {defenseTotalRendering()}
                </div>
                
                <ToughAbility rank={abilityRanks} isNull={isNullAbi} />

                <ToughPowerEquip rank={powerRanks + enhancedRank} />

                <ToughAdvantages rank={advRanks} />
            </div>
        </div>
        <ReactTooltip />
    </>);
}