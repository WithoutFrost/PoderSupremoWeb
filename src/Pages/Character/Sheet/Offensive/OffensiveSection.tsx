import { ReactElement, useEffect, useState } from "react";
import { useDisplayContext } from "../../../../Components/Context/CharacterDisplayProvider";
import Character from "../../../../Types/Character";
import { PowerEquipment } from "../../../../Types/CharactersTraits/Equipment";
import { Power } from "../../../../Types/CharactersTraits/Power";
import { findCloseCombatBonus, findImprovedCriticalRanks, findInitiative, findRangedCombatBonus, throwDamageRanks, totalEquipHitBonus, totalPowerHitBonusByID } 
from "../../../../Utils/FindInCharacter/FindBonus";
import { getEnhancedAdvantageRanks } from "../../../../Utils/FindInCharacter/FindEnhancements";
import { findEquipmentByRange, findEquipmentPower } from "../../../../Utils/FindInCharacter/FindEquipment";
import { grabCheck, powerErrorTest, thrownCheck, unarmedCheck } from "../../../../Utils/FindInCharacter/FindErrors";
import { findPowerByID, findPowersByRange } from "../../../../Utils/FindInCharacter/FindPower";
import { containsAdvantage, findAdvantage, getEnhancedAbilityByID } from "../../../../Utils/FindInCharacter/FindTrait";
import DCBenchmarks from "./Components/DCBenchmarks";
import OffensiveItemComponent from "./Components/OffensiveComponent";
import './style.css';

interface offensiveProps { character?: Character }

export default function OffensiveSection(props: offensiveProps) {
    const { character } = useDisplayContext();

    const [localChar, setLocalChar] = useState<Character>(character);
    const [powerLevel, setPowerLevel] = useState<number>(character.powerLevel);

    const [initiativeRank, setInitiative] = useState<number>(findInitiative(character));
    const [strengthRank, setStrengthRank] = useState<number>(getEnhancedAbilityByID(1001, character));

    const [closeCombatBonus, setCloseCombatBonus] = useState<number>(findCloseCombatBonus(character));
    const [rangedCombatBonus, setRangedCombatBonus] = useState<number>(findRangedCombatBonus(character));
    const [closePowers, setClosePowers] = useState<Power[]>(findPowersByRange(character.powers, 1));
    const [closeEquipment, setCloseEquip] = useState<PowerEquipment[]>(findEquipmentByRange(character.equipment, 1));
    const [rangedPowers, setRangedPowers] = useState<Power[]>(findPowersByRange(character.powers, 2));
    const [rangedEquipment, setRangedEquip] = useState<PowerEquipment[]>(findEquipmentByRange(character.equipment, 2));
    const [perceptionPowers, setPerceptionPowers] = useState<Power[]>(findPowersByRange(character.powers, 3));
    const [perceptionEquipment, setPerceptionEquip] = useState<PowerEquipment[]>(findEquipmentByRange(character.equipment, 3));

    let dmgConditions: string[] = [
        '-1 em testes contra Dano', 
        '-1 em testes contra Dano e Tonto',
        '-1 em testes contra Dano e Abatido',
        '-1 em testes contra Dano e Inconsciente'
    ];

    // // Atualizando os valores caso atualize o personagem
    useEffect(() => {

        setInitiative(findInitiative(character));
        setLocalChar(character);
        setPowerLevel(character.powerLevel);

        setStrengthRank(getEnhancedAbilityByID(1001, character));
        setCloseCombatBonus(findCloseCombatBonus(character));
        setRangedCombatBonus(findRangedCombatBonus(character));

        setCloseEquip(findEquipmentByRange(character.equipment, 1));
        setRangedEquip(findEquipmentByRange(character.equipment, 2));
        setPerceptionEquip(findEquipmentByRange(character.equipment, 3));

        setClosePowers(findPowersByRange(character.powers, 1));
        setRangedPowers(findPowersByRange(character.powers, 2));
        setPerceptionPowers(findPowersByRange(character.powers, 3));

    }, [character]);


    function LimitBreak(id: number): boolean {
        if(!(character.isPC)) return false;

        switch(id) {
            case 0: 
                if(unarmedCheck(localChar).length > 0) return true; 
                else return false;
            case 1:
                if(grabCheck(localChar).length > 0) return true; 
                else return false;
            case 2: 
                if(thrownCheck(localChar).length > 0) return true; 
                else return false;
            default: break;
        }

        let isEquip: boolean = (findPowerByID(id, localChar.powers) === undefined) ? true : false;
        let power: (Power|undefined) = isEquip ? findEquipmentPower(localChar.equipment, id)! : findPowerByID(id, localChar.powers)!;

        if(power === undefined) return false;

        if(powerErrorTest(power, character).length > 0) return true;
        else return false;
    }

    /**
     * 
     * @returns {ReactElement}
    */
    function InitiativeRendering(): ReactElement {
        return initiativeRank > -1 ? <> +{initiativeRank}</>:<>{initiativeRank}</>;
    }

    /**
     * 
     * @returns {ReactElement}
    */
    function CloseBonusRendering(): ReactElement {
        return closeCombatBonus > -1 ? <> +{closeCombatBonus}</>:<> {closeCombatBonus}</>;
    }

    /**
     * 
     * @returns {ReactElement}
    */
    function RangedBonusRendering(): ReactElement {
        return rangedCombatBonus > -1 ? <> +{rangedCombatBonus}</>:<> {rangedCombatBonus}</>;
    }

    /**
     * 
     * @returns {ReactElement}
    */
    function CritRendering(id: number): ReactElement {
        let critRanks: number = findImprovedCriticalRanks(id, localChar);
        if(critRanks > 0) return <>{20-critRanks}-20</>
        return <>20</>;
    }

    /**
     * 
     * @returns {ReactElement}
    */
    function TotalBonusHitRendering(id: number): ReactElement {
        return totalPowerHitBonusByID(id, localChar) > -1 
        ? <>+{totalPowerHitBonusByID(id, localChar)}</> 
        :<>{totalPowerHitBonusByID(id, localChar)}</>;
    }
    
    /**
     * 
     * @returns {ReactElement}
    */
    function ImprovisedWeaponRendering(): ReactElement {
        if (containsAdvantage(4007, character)) {
            let damageRanks = strengthRank 
                + findAdvantage(4007, character.advantages)!.rank
                + getEnhancedAdvantageRanks(4007, character.powers);
            let validCellClass: string = (damageRanks + totalPowerHitBonusByID(0, localChar) > powerLevel * 2) ? "offensive_item--invalid" : "offensive_item";

            return <div className={validCellClass}>
                <div>• <strong>Armas Improvisadas</strong></div>
                <div>{TotalBonusHitRendering(0)}</div>
                <div>Crit {CritRendering(0)}</div>
                <div>CD {15 + damageRanks}{" "} vs Resistência</div>
            </div>
        }
        return <></>;
    }

    /**
     * 
     * @returns {ReactElement}
    */
    function ThrowDamageRendering(): ReactElement {
        if(containsAdvantage(4067, character)) 
            return <><div>CD {15 + throwDamageRanks(character)}
            {" "} vs Resistência</div></>;
        else return <div>CD {15 + strengthRank} vs Resistência</div>;
    }


    return(
        <div id="offensive-section">

            <div id="offensive-section__initiative">
                • <strong>Iniciativa</strong>: {InitiativeRendering()}
            </div>

            <div id="offensive-section__table">
                <div className="offensive-section__table__range-section">
                    Corpo-a-corpo: Bônus {CloseBonusRendering()}
                </div>

                <div className="offensive-section__table__traits-header">
                    <div>Nome</div>
                    <div>Bônus</div>
                    <div>Crítico</div>
                    <div>Salvamento</div>
                </div>

                <div className={`offensive_item${LimitBreak(0) ? '--invalid':''}`}>
                    <div>• <strong>Desarmado</strong></div>
                    <div>{TotalBonusHitRendering(0)}</div>
                    <div>Crit {CritRendering(0)}</div>
                    <div>CD {15 + strengthRank} vs Resistência</div>
                    <div className={'offensive_item__benchmarks'}>
                        <DCBenchmarks 
                        ranks   ={strengthRank} 
                        baseCD  ={15} 
                        isDamage={true} 
                        conditions={dmgConditions}
                        />
                    </div>
                </div>

                {ImprovisedWeaponRendering()}

                <div 
                className={`offensive_item${LimitBreak(1) ? '--invalid':''}`}>
                    <div>• <strong>Agarrar</strong> </div>
                    <div>{TotalBonusHitRendering(1)}</div>
                    <div>Crit {CritRendering(1)}</div>
                    <div>CD {10 + strengthRank} vs Esquiva ou Força/Atletismo ou Acrobacias</div>
                    <div className={'offensive_item__benchmarks'}>
                        <DCBenchmarks 
                        ranks   ={strengthRank} 
                        baseCD  ={10} 
                        isDamage={false} 
                        conditions={['Imóvel e Vulnerável', 'Indefeso, Imóvel e Prejudicado']}
                        />
                    </div>
                </div>

                {closePowers.map(
                    (elem: Power) => 
                    <div key={elem.id} className={`offensive_item${LimitBreak(elem.id) ? '--invalid':''}`}>
                        <OffensiveItemComponent 
                        key     = {elem.id}
                        name    = {elem.name}
                        power   = {elem}
                        crit    = {findImprovedCriticalRanks(elem.id, localChar)}
                        hitBonus= {totalPowerHitBonusByID(elem.id, localChar)} 
                        />
                    </div>
                )}

                {closeEquipment.map(
                    (elem: PowerEquipment) => 
                    <div key={elem.power.id} className={`offensive_item${LimitBreak(elem.power.id) ? '--invalid':''}`}>
                        <OffensiveItemComponent
                        name     = {elem.name}
                        power    = {elem.power}
                        crit     = {findImprovedCriticalRanks(elem.power.id, localChar)}
                        hitBonus = {totalEquipHitBonus(elem.power, localChar)} 
                        />
                    </div>
                )}

                <div className="offensive-section__table__range-section">
                    À Distância: Bônus {RangedBonusRendering()}
                </div>

                <div className="offensive-section__table__traits-header">
                    <div>Nome</div>
                    <div>Bônus</div>
                    <div>Crítico</div>
                    <div>Salvamento</div>
                </div>

                <div 
                className={`offensive_item${LimitBreak(2) ? '--invalid':''}`}>
                    <div>• <strong>Arremesso</strong> </div>
                    <div>{TotalBonusHitRendering(2)}</div>
                    <div>Crit {CritRendering(2)}</div>
                    {ThrowDamageRendering()}
                    <div className={'offensive_item__benchmarks'}>
                        <DCBenchmarks 
                        ranks={strengthRank} 
                        baseCD={15} 
                        isDamage={true} 
                        conditions={dmgConditions}
                        />
                    </div>
                </div>

                {rangedPowers.map(
                    (elem: Power) => 
                    <div key={elem.id} className={`offensive_item${LimitBreak(elem.id) ? '--invalid':''}`}>
                        <OffensiveItemComponent
                        name     = {elem.name}
                        power    = {elem}
                        crit     = {findImprovedCriticalRanks(elem.id, localChar)}
                        hitBonus = {totalPowerHitBonusByID(elem.id, localChar)} 
                        />
                    </div>
                )}

                {rangedEquipment.map(
                    (elem: PowerEquipment) => 
                    <div key={elem.power.id} className={`offensive_item${LimitBreak(elem.power.id) ? '--invalid':''}`}>
                        <OffensiveItemComponent
                        name     = {elem.name}
                        power    = {elem.power}
                        crit     = {findImprovedCriticalRanks(elem.id, localChar)}
                        hitBonus = {totalEquipHitBonus(elem.power, localChar)} 
                        />
                    </div>
                )}

                {perceptionPowers.length > 0 &&
                <div className="offensive-section__table__range-section"> Percepção </div>}

                {perceptionPowers.map(
                    (elem: Power) => 
                    <div key={elem.id} className={`offensive_item${LimitBreak(elem.id) ? '--invalid':''}`}>
                        <OffensiveItemComponent
                        name     = {elem.name}
                        power    = {elem}
                        crit     = {0}
                        hitBonus = {0} 
                        />
                    </div>
                )}

                {perceptionEquipment.map(
                    (elem: PowerEquipment) => 
                    <div key={elem.power.id} className={`offensive_item${LimitBreak(elem.power.id) ? '--invalid':''}`}>
                        <OffensiveItemComponent
                        name     = {elem.name}
                        power    = {elem.power}
                        crit     = {findImprovedCriticalRanks(elem.id, localChar)}
                        hitBonus = {totalEquipHitBonus(elem.power, localChar)} 
                        />
                    </div>
                )}
            </div>
        </div>
    );
}