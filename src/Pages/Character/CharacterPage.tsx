import './style.css'
import { useEffect, useState } from "react";
import Character, { PersonalInfo } from "../../Types/Character";
import { Ability } from "../../Types/CharactersTraits/Ability";
import Defense from "../../Types/CharactersTraits/Defense";
import { Skill } from "../../Types/CharactersTraits/Skill";
import { Advantage } from "../../Types/CharactersTraits/Advantage";
import { Power } from "../../Types/CharactersTraits/Power";
import {Equipment} from "../../Types/CharactersTraits/Equipment";
import TextTrait from "../../Types/CharactersTraits/TextTrait";
import AbilitiesSection from "./Sheet/Abilities/AbilitiesSection"
import DefensesSection from "./Sheet/Defenses/DefensesSection";
import SkillsSection from "./Sheet/Skills/SkillsSection";
import AdvantagesSection from "./Sheet/Advantages/AdvantagesSection";
import PowersSection from "./Sheet/Powers/PowersSection";
import EquipmentSection from "./Sheet/Equipment/EquipmentSection";
import OffensiveSection from "./Sheet/Offensive/OffensiveSection";
import ComplicationsSection from "./Sheet/Complications/ComplicationsSection";
import PersonalSection from "./Sheet/Personal/PersonalSection";
import ProgressionSection from "./Sheet/Progression/ProgressionSection";
import ConfigurationSection from "./Sheet/Configuration/ConfigurationSection";
import Header from "./Header/Header";
import TabPanel from "../../Components/Tabs/TabPanel";
import SidePanel from "./SidePanel/SidePanel";
import { findAllErrors } from "../../Utils/FindInCharacter/FindErrors";
import { Complication } from "../../Types/CharactersTraits/Complication";
import { getPowerLevel } from "../../Utils/NPCCalculation";
import { Journal } from "../../Types/CharactersTraits/Journal";
import { _PortControl } from "../../Utils/IDGenerator";
import { updateCombatSkills, updateMorphPoints, updateStrength, updateSummonsPoints } from "../../Utils/CharacterTreatment/UpdateCharacter";
import { CharacterDisplayProvider } from "../../Components/Context/CharacterDisplayProvider";
import { formatCharacter } from '../../Utils/Export/PDF/Utils/FormatData';

interface characterProps {
    character: Character;
    updatePort: any;
}

export default function CharacterPage(props: characterProps) {
    const [character, setCharacter] = useState<Character>(props.character);
    const [tabIndex, setTabIndex] = useState<number>(0);
    const [showPanel, setShow] = useState<boolean>(() =>
        typeof window !== 'undefined' ? window.innerWidth > 960 : true
    );

    useEffect(() => { 
        setCharacter({...props.character}); 
        if(props.character.isMinion && tabIndex >= 9) {
            setTabIndex(0);
        }
        // 08/05: Atualizar força em poderes.
        updateStrength(props.character);
        // 11/04/23: Atualizar Invocações
        updateSummonsPoints(props.character);
        // 01/07/23: Atualizar Morfar
        updateMorphPoints(props.character);
    }, [props.character]);

    const onAbilitiesSave = (abilities: Ability[]) => {
        let tempChar: Character = character;
        tempChar.abilities = [...abilities];
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onDefensesSave = (defenses: Defense[]) => {
        let tempChar: Character = character;
        tempChar.defenses = defenses;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onSkillsSave = (skills: Skill[], extraSkills: Skill[]) => {
        let tempChar: Character = character;
        tempChar.skills = skills;
        tempChar.extraSkills = extraSkills;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onAdvantagesSave = (advantages: Advantage[], languages: TextTrait[]) => {
        let tempChar: Character = character;
        tempChar.advantages = advantages;
        tempChar.languages = languages;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onPowersSave = (powers: Power[]) => {
        let tempChar: Character = character;
        tempChar.powers = [...powers];
        tempChar.errors = findAllErrors(tempChar);
        // 10/02/23: Atualizar Perícias
        updateCombatSkills(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onEquipmentsSave = (equipment: Equipment[]) => {
        let tempChar: Character = character;
        tempChar.equipment = equipment;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onComplicationsSave = (complications: Complication[]) => {
        let tempChar: Character = character;
        tempChar.complications = complications;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onPersonalSave = (personalInfo: PersonalInfo) => {
        let tempChar: Character = character;
        tempChar.name = personalInfo.heroicName;
        tempChar.personalInfo = personalInfo;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onProgressionSave = (journals: Journal[]) => {
        let tempChar: Character = character;
        tempChar.journals = journals;
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const onConfigSave = (otherConfig: any) => {
        let tempChar: Character = character;
        tempChar.playerName = otherConfig.playerName;
        tempChar.powerLevel = otherConfig.powerLevel;
        tempChar.pointsPerLevel = otherConfig.pointsPerLevel;
        tempChar.totalPoints = (otherConfig.powerLevel * otherConfig.pointsPerLevel);

        if(!tempChar.isMinion) {
            _PortControl.currentPowerLevel = otherConfig.powerLevel;
            _PortControl.currentPointsPerLevel = otherConfig.pointsPerLevel;
            _PortControl.currentIsPC = otherConfig.isPC;
        }

        if(!tempChar.isPC && otherConfig.isPC) {
            tempChar.powerLevel = _PortControl.latestPowerLevel;
            tempChar.pointsPerLevel = _PortControl.currentPointsPerLevel;
            tempChar.totalPoints = tempChar.powerLevel * tempChar.pointsPerLevel;
        }
        else if(tempChar.isPC && !otherConfig.isPC) {
            tempChar.powerLevel = getPowerLevel(tempChar);
        }
        tempChar.isPC = otherConfig.isPC;
        tempChar.errors = findAllErrors(tempChar);
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }

    const storeSidePanelChanges = (newGallery: string[]) => {
        let tempChar: Character = props.character;
        tempChar.gallery = [...newGallery];
        props.updatePort({...tempChar, exportDat: formatCharacter(tempChar)});
    }
        
    return (<>
        <div id={`characterPage--${(showPanel) ? "panelFull" : "panelLess"}`}>
            <Header 
            index       = {tabIndex} 
            character   = {character}
            indexChange = {(index: number) => setTabIndex(index)} 
            />

            <CharacterDisplayProvider character={character}>
                <TabPanel index={tabIndex}>
                    <AbilitiesSection onChange={onAbilitiesSave} />
                    <DefensesSection onChange={onDefensesSave} />
                    <SkillsSection onChange={onSkillsSave} />
                    <AdvantagesSection onChange={onAdvantagesSave} />
                    <PowersSection onChange={onPowersSave} />
                    <EquipmentSection onChange={onEquipmentsSave} />
                    <OffensiveSection />
                    <ComplicationsSection onChange={onComplicationsSave} />
                    <PersonalSection charInfo={character.personalInfo} onChange={onPersonalSave} 
                    />
                    <ProgressionSection onChange={onProgressionSave} />
                    <ConfigurationSection onChange={onConfigSave} />
                </TabPanel>
            </CharacterDisplayProvider>

            <section id="characterPage__sidePanel">
                <button id='sidePanel__hideButton' onClick={() => setShow(!showPanel)} title={(showPanel) ? 'Esconder Painel' : 'Mostrar Ficha'} >
                    <span id="sidePanel__hideButton__text">{(showPanel) ? ">" : "<"}</span>
                </button>
                {showPanel && 
                <SidePanel 
                character   = {character} 
                pageIndex   = {tabIndex} 
                storeGallery= {storeSidePanelChanges} 
                />}
            </section>
            <button
                type="button"
                className="mobile-sheet-fab"
                onClick={() => setShow(!showPanel)}
                aria-label={showPanel ? 'Fechar Ficha' : 'Ver Ficha Resumida'}
            >
                {showPanel ? '✕ Fechar Ficha' : '📄 Ver Ficha'}
            </button>
        </div>
    </>);
}