import { useRef, useState } from "react";
import Character from "../../../../../../Types/Character";
import { PowerArray, Damage, EnhancedTrait, MultiplePowers, Power, StrengthEffect, EnhancedExtra, } from "../../../../../../Types/CharactersTraits/Power";
import DefaultPowerComponent from "../../Effects/DefaultPowerComponent";
import DamagePowerComponent from "../../Effects/Damage/DamagePower";
import PowerArrayComponent from "../../Effects/Power_Array/PowerArrayComponent";
import { getEnhancedAbilityByID } from "../../../../../../Utils/FindInCharacter/FindTrait";
import LowerPowerBody from "../Lower_Power_View_Section/LowerPowerBody";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { _NotificationStyle } from "../../../../../../Utils/TraitRendering/NotificationRendering";
import StrengthEffectView from "../../Effects/Strenght_Effect/StrengthEffectField";
import EnhancedTraitComponent from "../../Effects/Enhanced_Trait/EnhancedTrait";
import MultiplePowersComponent from "../../Effects/Multiple_Powers/MultiplePowersComponent";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import './style.css';
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";

type powerProps = {
    power: Power,
    onChange: any,
    onDelete: any,
}

export default function PowerModal(props: powerProps){
    const { character } = useDisplayContext();
    const localPower = props.power;
    const [modList, setModList] = useState<Modifier[]>(props.power.extras.concat(props.power.flats, props.power.flaws));


    const storePower = (power: Power) => { props.onChange(power); }
    const deletePower = (powerIndex: number) => { props.onDelete(powerIndex); }

    function powerSelection(power: Power) {
        switch(power.effectID) {
            // Poder Padrão.
            default: return <DefaultPowerComponent
                key         = {power.id} 
                power       = {power}
                storePower  = {storePower}
                onDelete    = {deletePower}
                />;
            // Característica Aumentada - Selecionar qualquer característica.
            case 5006: return <EnhancedTraitComponent
                key         = {power.id} 
                power       = {power as EnhancedTrait}
                storePower  = {storePower}
                onDelete    = {deletePower}
                />;
            // Dano
            case 5013: return <DamagePowerComponent 
                key         = {power.id} 
                power       = {power as Damage}
                storePower  = {storePower}
                onDelete    = {deletePower}
                strength    = {getEnhancedAbilityByID(1001, character)}
            />
            // Extra Aumentado
            /*
            case 5049: return <EnhancedExtraField
                power       = {power as EnhancedExtra}
                storePower  = {storePower}
                onDelete    = {deletePower}
            />;*/
            // Arranjo
            case 5042: return <PowerArrayComponent 
                key         = {power.id} 
                power       = {power as PowerArray}
                storePower  = {storePower}
                onDelete    = {deletePower}
            />;
            // Dispositivo, Efeitos Ligados, Múltiplos Efeitos
            case 5048:
            case 5045: 
            case 5043: 
            case 5046: return <MultiplePowersComponent
                key         = {power.id} 
                power       = {power as MultiplePowers}
                storePower  = {storePower}
                onDelete    = {deletePower}
                />
            // Feito de Poder
            case 5047: return <StrengthEffectView 
                power       = {power as StrengthEffect}
                strength    = {getEnhancedAbilityByID(1001, character)}
                storePower  = {storePower}
                onDelete    = {deletePower}
            />;
        }
    }

    /**
     * Armazena todos modificadores do poder.
     * @param {Modifier[]} modList - Lista de Modificadores Alterada.
    **/
    const storeModifiers = (modList: Modifier[]) => {
        let tempPower: Power = props.power;

        tempPower.flats  = modList.filter((elem: Modifier) => elem.flat);
        tempPower.extras = modList.filter((elem: Modifier) => !elem.flat && elem.extra);
        tempPower.flaws  = modList.filter((elem: Modifier) => !elem.flat && !elem.extra);
        
        // Por alguma razão, devolver o setState, não está atualizando corretamente.
        // let allMods = tempPower.flats.concat(tempPower.extras, tempPower.flaws);
        // setModList([...allMods]);

        props.onChange(props.power);
    }

    const renderCounter  = useRef(0);
    renderCounter.current = renderCounter.current + 1;

    return(<>
        {/* <div style={{gridColumn: 'span 5'}}>Counter {renderCounter.current}</div> */}
        <div className="powerElement">
            {powerSelection(localPower)}
            <LowerPowerBody 
            power       = {props.power}
            modList     = {modList}
            storePower  = {props.onChange}
            storeModifiers= {storeModifiers} 
            />
        </div>
    </>);
}