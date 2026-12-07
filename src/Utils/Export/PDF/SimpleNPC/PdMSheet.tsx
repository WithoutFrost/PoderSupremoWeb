import React, { ReactElement } from "react";
import Character, { PersonalInfo } from "../../../../Types/Character";
import { getPowerLevel } from "../../../NPCCalculation";
import './PdMSheetStyle.css';
import { useTheme } from "../../../../Components/Context/SheetThemeProvider";
import { AbilityData, AttackData, DefenseData, EquipmentData, MnMCharacterData, OffensiveData, PowerData, SkillData } from "../Utils/Types/CharacterDataTypes";
import { formatAdvantagesAsText, formatCharacter } from "../Utils/FormatData";
import PdMPowerRender from "./components/PdMSPowerRender";
import PdMSAttackRender from "./components/PdMSAttackRender";
import PdMSEquipRender from "./components/PdMSEquipRender";

export default function NPCSheet(character: Character): ReactElement {
    const { theme } = useTheme();
    
    const headerPriStyle: React.CSSProperties = {
        backgroundColor: theme.headerBackgroundColorPri,
        color: theme.headerTextColor
    }
    const headerSecStyle: React.CSSProperties = {
        backgroundColor: theme.headerBackgroundColorSec,
        color: theme.headerTextColor
    }
    const bodyStylePri: React.CSSProperties = {
        backgroundColor: theme.bodyBackgroundColorPri,
        color: theme.bodyTextColor,
    }
    const bodyStyleSec: React.CSSProperties = {
        backgroundColor: theme.bodyBackgroundColorSec,
        color: theme.bodyTextColor,
    }

    const characterData: MnMCharacterData   = formatCharacter(character);
    const abilitiesDisplay: AbilityData[]   = characterData.abilities;
    const defensesDisplay: DefenseData[]    = characterData.defenses;
    const skillDisplay: SkillData[]         = characterData.skills;
    const advantageDisplayText: string      = formatAdvantagesAsText(character);
    const powerDisplay: PowerData[]         = characterData.powers;
    const equipmentDisplay: EquipmentData[] = characterData.equipments;
    const offensiveDisplay: OffensiveData = characterData.offensive;
    const personalInfo: PersonalInfo = characterData.personalInfo;
    const pointsDisplay = characterData.points;

    return <>
    <div className="npcs_character-sheet">
        {/** Cabeçalho */}
        <header className="sheet_header" style={headerPriStyle}>
            <span className="">{character.name}
                {personalInfo.realName.length > 0 && <>{" "}({personalInfo.realName})</>}
            </span>
            <span className="sheet_header__powerLevel">NP {getPowerLevel(character)}</span>
        </header>

        {/** Habilidades */}
        <section className="sheet_abilities__block" style={bodyStylePri}>
            {abilitiesDisplay.map((elem: AbilityData) => <span key={elem.id}><b>{elem.abrev}</b> {elem.total}</span>)}
        </section>

        {/** Habilidades */}
        <section className="sheet_defenses__block" style={bodyStyleSec}>
            {defensesDisplay.map((elem: DefenseData) => <React.Fragment key={elem.id}>
                <span><b>{
                    (elem.id === 2004 ? <>{elem.name.substring(0, 4).toUpperCase()}</>
                    : <>{elem.name.substring(0, 3).toUpperCase()}</>)
                }</b> {elem.total}</span>
            </React.Fragment>)}
        </section>

        {/** Poderes */}
        <section className="sheet_powers__block" style={bodyStylePri}>
            <b>Poderes:</b> {powerDisplay.map((power: PowerData) => <p><PdMPowerRender {...power} /></p>)}
        </section>

        {/** Vantagens */}
        <section className="sheet_advantages__block" style={bodyStyleSec}>
            <strong>Vantagens:</strong> {advantageDisplayText}
        </section>
        
        {/** Perícias */}
        <section className="sheet_skills__block" style={bodyStylePri}>
            <strong>Perícias:</strong> {skillDisplay.map((elem: SkillData, index: number) => <>
                {elem.name} {elem.total}
                {index !== skillDisplay.length - 1 && <> • </>}
            </>)}
        </section>
        
        {/** Ofensiva */}
        <section className="sheet_offensive__block" style={bodyStyleSec}>
            <strong>Ofensiva:</strong>{" "}
            <span>Iniciativa {offensiveDisplay.initiative} • {" "}</span>
            {offensiveDisplay.attacks.map((elem: AttackData, index: number) => <>
                <PdMSAttackRender {...elem} />
                {index !== offensiveDisplay.attacks.length - 1 && <> • </>}
            </>)}            
        </section>
        
        {/** Equipamento */}
        {characterData.equipments.length > 0 && <>
        <section className="sheet_equipment__block" style={bodyStylePri}>
            <strong>Equipamentos:</strong> {equipmentDisplay.map((elem: EquipmentData, index: number) => <>
                <PdMSEquipRender {...elem} />
                {index !== equipmentDisplay.length - 1 && <> • </>}
            </>)}
        </section>
        </>}

        <section className={`sheet_footer`} style={headerSecStyle}> 
            <b>Pontos Gastos:</b> {
                pointsDisplay.abilities + pointsDisplay.advantages + 
                pointsDisplay.defenses + pointsDisplay.powers + pointsDisplay.skills
            } 
        </section>
    </div>
    </>;
}