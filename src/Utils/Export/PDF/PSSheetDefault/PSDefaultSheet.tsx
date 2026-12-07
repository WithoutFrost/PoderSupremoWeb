import { ReactElement } from "react";
import Character, { PersonalInfo } from "../../../../Types/Character";
import TraitError from "../../../../Types/CharactersTraits/TraitError";
import { getPowerLevel } from "../../../NPCCalculation";
import PSSSkillRender from "./Components/PSSSkillRender";
import { Journal } from "../../../../Types/CharactersTraits/Journal";
import PSSAbilityRender from "./Components/PSSAbilityRender";
import PSSDefenseRender from "./Components/PSSDefenseRender";
import { AbilityData, AttackData, CharacterOtherTraits, DefenseData, EquipmentData, MnMCharacterData, PowerData, SkillData } from "../Utils/Types/CharacterDataTypes";
import { useTheme } from "../../../../Components/Context/SheetThemeProvider";
import PSSPowerRender from "./Components/PSSPowerRender";
import PSSEquipmentRender from "./Components/PSSEquipmentRender";
import { formatAdvantagesAsText, formatCharacter } from "../Utils/FormatData";
import PSSAttackRender from "./Components/PSSAttackRender";
import './PSSheet_Style.css';
import { Complication } from "../../../../Types/CharactersTraits/Complication";

export function PSDefaultSheet(character: Character): ReactElement {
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
    
    const mainImage: string = character.gallery[0];

    const characterData: MnMCharacterData   = formatCharacter(character);
    const abilitiesDisplay: AbilityData[]   = characterData.abilities;
    const defensesDisplay: DefenseData[]    = characterData.defenses;
    const skillDisplay: SkillData[]         = characterData.skills;
    const advantageDisplayText: string      = formatAdvantagesAsText(character);
    // const advantageDisplayText: string      = characterData.advantages;
    const powerDisplay: PowerData[]         = characterData.powers;
    const equipmentDisplay: EquipmentData[] = characterData.equipments;
    const offensiveDisplay: any = characterData.offensive;
    const pointsDisplay: any = characterData.points;
    const otherTraits: CharacterOtherTraits = characterData.otherTraits;
    const personalInfo: PersonalInfo = characterData.personalInfo;
    const complications: Complication[] = characterData.complications;
    const bgSplit: string[] = personalInfo.story.split('\n');

    const initiativeDisplay: string = (offensiveDisplay.initiative >= 0) ? `+${offensiveDisplay.initiative}` : `${offensiveDisplay.initiative}`;
    const closeBonusDisplay: string = (offensiveDisplay.closeBonus >= 0) ? `+${offensiveDisplay.closeBonus}` : `${offensiveDisplay.closeBonus}`;
    const rangedBonusDisplay: string = (offensiveDisplay.rangedBonus >= 0) ? `+${offensiveDisplay.rangedBonus}` : `${offensiveDisplay.rangedBonus}`;

    const totalSpent: number = pointsDisplay.abilities + pointsDisplay.defenses + pointsDisplay.skills + pointsDisplay.advantages + pointsDisplay.powers;

    return <>
    <div className="character-sheet">
        <header className="main_header section-title" style={headerPriStyle}>
            <span>{character.name}</span>
            <span>NP {getPowerLevel(character)}</span>
        </header>

        {/* Cabeçalho de Imagem */}
        {(mainImage) && <img alt="Foto do Personagem" src={mainImage} className={`sheet_char_image align_self_center`} />}
        
        {/* Habilidades */}
        <div className="grid grid_column">
            <div className="grid">
                <header style={headerPriStyle}>
                    <div className="section-title">HABILIDADES ({pointsDisplay.abilities} pontos)</div>
                </header>
                <div className="ps_abilities-block" style={bodyStylePri}>
                    {abilitiesDisplay.map((ability: AbilityData) => <>
                        <PSSAbilityRender  key={ability.id}
                        ability = {ability} 
                        styles = {{
                            headerPri: headerPriStyle, 
                            headerSec: headerSecStyle, 
                            bodyPri: bodyStylePri, 
                            bodySec: bodyStylePri
                        }} />
                    </>)}
                </div>
            </div>

            {/* Defesas */}
            <div className="grid">
                <header style={headerPriStyle}>
                    <div className="section-title">Defesas ({pointsDisplay.defenses} pontos)</div>
                </header>
                <div className="ps_defenses-block">
                    {defensesDisplay.map(elem => <>
                        <PSSDefenseRender 
                        defense = {elem} 
                        styles  = {{headerPri: headerPriStyle, headerSec: headerSecStyle, bodyPri: bodyStylePri, bodySec: bodyStylePri}}
                        />
                    </>)}
                </div>
            </div>

        </div>
        
        {/* Perícias */}
        <>
        <header style={headerPriStyle}>
            <div className="section-title">Perícias ({pointsDisplay.skills} pontos)</div>
        </header>
        <div className="ps_skills-block">
            <header style={headerSecStyle}>Nome</header>
            <header style={headerSecStyle} className="txt_center">Total</header>
            <header style={headerSecStyle} className="txt_center">Grad.</header>
            <header style={headerSecStyle} className="txt_center">Hab.</header>
            <header style={headerSecStyle} className="txt_center">Outros</header>

            {skillDisplay.map((elem: SkillData, index: number) => <>
                <PSSSkillRender key={elem.id}
                skill   = {elem} 
                style   = {(index % 2) ? bodyStylePri : bodyStyleSec}
                />
            </>)}
        </div>
        </>

        {/* Vantagens */}
        {advantageDisplayText.length > 0 && <>
        <header style={headerPriStyle}>
            <div className="section-title">VANTAGENS ({pointsDisplay.advantages} pontos)</div>
        </header>
        <div className="body-block" style={bodyStylePri}><p>{advantageDisplayText}</p></div>
        </>}
        
        {/* Poderes */}
        {powerDisplay.length > 0 && <>
        <header style={headerPriStyle}>
            <div className="section-title">PODERES ({pointsDisplay.powers} pontos)</div>
        </header>
        <div className="ps_powers-block body-block" style={bodyStylePri}>
            {powerDisplay.map(elem => <PSSPowerRender key={elem.id} {...elem} />)}
        </div>
        </>}

        {/* Equipamentos */}
        {equipmentDisplay.length > 0 && <>
        <header style={headerPriStyle}>
            <div className="section-title">EQUIPAMENTOS ({pointsDisplay.equipment} pontos)</div>
        </header>
        <div className="ps_equipment-block body-block" style={bodyStylePri}>
            {equipmentDisplay.map((elem: EquipmentData) => <PSSEquipmentRender key={elem.id} {...elem} />)}
        </div>
        </>}

        {/* Ofensiva */}
        <>
        <header style={headerPriStyle}>
            <div className="section-title">Ofensiva</div>
        </header>
        <div className="ps_offensive-block body-block" style={bodyStylePri}>
            <div id="ps_initiative"><b>Bônus de Iniciativa:</b> {initiativeDisplay}</div>

            <div>
                <b>Defesas Ativas</b>: Esquiva CD {10 + defensesDisplay[0].total} • 
                Aparar CD {10 + defensesDisplay[1].total}
            </div>
            
            {/* Corpo-a-corpo */}
            <div><b>Bônus Corpo-a-corpo:</b> {closeBonusDisplay}</div>
            <ul>
                {offensiveDisplay.attacks.filter((attack: AttackData) => attack.range === 1).map(
                    (elem: AttackData) => <li><PSSAttackRender key={elem.id} {...elem} /></li>
                )}
            </ul>

            {/* À Distância */}
            <div><b>Bônus À Distância:</b> {rangedBonusDisplay}</div>
            <ul>
                {offensiveDisplay.attacks.filter((attack: AttackData) => attack.range === 2).map(
                    (elem: AttackData) => <li><PSSAttackRender key={elem.id} {...elem} /></li>
                )}
            </ul>

            {/* Percepção */}
            {offensiveDisplay.attacks.filter((attack: AttackData) => attack.range === 3).length > 0 && <>
                <div><b>Percepção</b></div>
                <ul>
                    {offensiveDisplay.attacks.filter((attack: AttackData) => attack.range === 3).map(
                        (elem: AttackData) => <li><PSSAttackRender key={elem.id} {...elem} /></li>
                    )}
                </ul>
            </>}
        </div>
        </>

        {/* Pontuação */}
        <div style={{pageBreakInside: 'avoid'}}>
            <header style={headerPriStyle}>
                <div className="section-title">Pontuação</div>
            </header>
            <div className="body-block txt_center" style={bodyStylePri}>
                <h2><b>{totalSpent} pontos</b></h2>
                <p>Habilidades {pointsDisplay.abilities} + Defesas {pointsDisplay.defenses} + Perícias {pointsDisplay.skills} + Vantagens {pointsDisplay.advantages} + Poderes {pointsDisplay.powers}</p>
            </div>
        </div>

        {/* Outras Características */}
        <>
        <header style={headerPriStyle}> 
            <div className="section-title">Outras Características</div>
        </header>
        <div className="body-block" style={bodyStylePri}>
            <ul>
                <li><b>Idiomas</b>: {otherTraits.languages}</li>
                <li><b>Carga Base</b>: {otherTraits.liftingCap}</li>
                <li><b>Tamanho</b>: {otherTraits.size}</li>
                <li><b>Velocidade Terrestre</b>: {otherTraits.groundSpeed}</li>
                {otherTraits.flightSpeed.length > 0 && <li><b>Velocidade de Voo</b>: {otherTraits.flightSpeed}</li>}
            </ul>
        </div>
        </>

        {/* Complicações */}
        <>
        <header style={headerPriStyle}>
            <div className="section-title">Complicações</div>
        </header>
        {complications.length === 0 ? <div style={bodyStylePri}><p>Sem complicações</p></div>
        : <div style={bodyStylePri}>
            <ul className="ps_complication-list">
                {complications.map((elem: Complication) => <li key={elem.id}><b>{elem.title}</b>: {elem.description}</li>)}
            </ul>
        </div>}
        </>

        {/* Pessoal */}
        <>
        <header style={headerPriStyle}>
            <div className="section-title">Pessoal</div>
        </header>
        <div style={bodyStylePri} className="ps_personal-traits">
            <ul>
                {(personalInfo.heroicName.length > 0) && <li><b>Nome Heroico:</b> {personalInfo.heroicName}.</li>}
                {(personalInfo.realName.length > 0) && <li><b>Nome real:</b> {personalInfo.realName}.</li>}
                <li><b>Idade:</b> {character.personalInfo.age}.</li>
                {(personalInfo.gender.length > 0) && <li><b>Gênero:</b> {personalInfo.gender}.</li>}
                <li><b>Altura:</b> {character.personalInfo.height} cm.</li>
                <li><b>Peso:</b> {character.personalInfo.weight} kgs.</li>
                {(personalInfo.hair.length > 0) && <li><b>Cor do Cabelo:</b> {personalInfo.hair}.</li>}
                {(personalInfo.eyes.length > 0) && <li><b>Cor dos Olhos:</b> {personalInfo.eyes}.</li>}
            </ul>
        </div>
        {(personalInfo.story.length > 0) && <>
            <header style={bodyStyleSec} className="subsection-title">História</header>
            <div style={bodyStylePri} className="body-block">
                {bgSplit.map(elem => <p style={{pageBreakInside: 'avoid'}}>{elem}</p>)}
            </div>
        </>}
        </>
        
        {/* Erros */}
        {characterData.errors.length > 0 && <>
        <header style={headerPriStyle}>
            <div className="section-title">Pessoal</div>
        </header>
        <div style={bodyStylePri}>
            <ul>
                {characterData.errors.map((elem: TraitError) => <li key={elem.errorCode + elem.traitID}>{elem.description}</li>)}
            </ul>
        </div>
        </>}

        {/* Condições e etc. */}
        <>
        {/* <div className="grid grid_column">
            <div className="ps_conditions-block">
                <header className="section-title">Condições</header>
            </div>
            <div className="ps_notes">
                <header className="section-title">Anotações</header>
            </div>
        </div> */}
        </>
    </div>
    </>;
}

function conditionsBlock(): ReactElement { 
    return <>
    <div className="format1__condition_block">
        <div className="conditions__section">Condições</div>
        <div className="conditions__section"><span>Dano</span></div>
        <div className="twoColGrid defLine-Two">
            <span>Ferimentos</span> <input type="text" className="conditions__wounds" />
        </div>
        <div className="twoColGrid defLine-One">
            <span>Tonto</span> <input type="checkbox" />
        </div>
        <div className="twoColGrid defLine-Two">
            <span>Abatido</span> <input type="checkbox" />
        </div>
        <div className="twoColGrid defLine-One">
            <span>Incapacitado</span> <input type="checkbox" />
        </div>
        <div className="conditions__section"><span>Fadiga</span></div>
        <div className="twoColGrid defLine-One">
            <span>Fadigado</span> <input type="checkbox" />
        </div>
        <div className="twoColGrid defLine-Two">
            <span>Exausto</span> <input type="checkbox" />
        </div>
    </div>
    </>;
}

function journalBlock(): ReactElement {
    return <>
    {/* Progressão */}
    {/* {characterData.journals.length > 0 && <div id="ps_journal-block">
        <header style={headerPriStyle}>
            <div className="section-title">Histórico de Campanha</div>
        </header>
        <div className="body-block" style={bodyStylePri}>
            {characterData.journals.map((journal: Journal) => <>
            <header style={bodyStyleSec}>{journal.title} - {journal.date}</header>
            <div className="grid grid_column">
                <div><b>Ajuste de NP:</b> {journal.powerLevel}</div>
                <div><b>Ajuste de Pontos de Poder:</b> {journal.powerPoints}</div>
            </div>
            {journal.description.split('\n').map((paragraph: string) => <p>{paragraph}</p>)}
            </>)}
        </div>
    </div>} */}
    </>
}