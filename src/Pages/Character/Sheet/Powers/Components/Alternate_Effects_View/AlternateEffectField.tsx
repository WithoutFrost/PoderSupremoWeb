import { useState } from "react";
import { Power, StrengthEffect } from "../../../../../../Types/CharactersTraits/Power";
import { getEnhancedAbilityByID } from "../../../../../../Utils/FindInCharacter/FindTrait";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import AddPowerComponent from "../AddPowerComponent";
import { _PowersManagement } from "../../../../../../Utils/PowerListManagment";
import AlternateEffectsList from "./Components/PowerList/AlternateEffectsList";
import AlternateEffectsHeader from "./Components/AlternateEffectsHeader/AlternateEffectsHeader";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import { typeOfPower } from "../../../../../../Utils/TraitRendering/PowerRendering";
import { alternatePowerPointsMax, powerPointSpent } from "../../../../../../Utils/TraitRendering/PowerPoints";
import './style.css';

interface Props {
    power: Power;
    onChange: any;
}

export default function AlternateEffectField(props: Props) {
    const { character } = useDisplayContext();

    const localPower: Power = props.power;
    const maxPPs = alternatePowerPointsMax(props.power, character);
    const [isDynamic, setIsDynamic] = useState<boolean>(props.power.isDynamicEffect);
    const [powerList] = useState<Power[]>(props.power.alternateEffects);

    /**
     * Adiciona Poder aos Efeitos Alternativos.
     * @param {number} effectID ID do Efeito a ser Adicionado.
    **/
    const addPower = (effectID: number) => {
        let power: Power = _PowersManagement.addEffect(powerList, effectID, localPower.name);
        power.isAlternateEffect = true;
        power.isActive = false;
        props.onChange(localPower);
    }

    /**
     * Adiciona Poder pronto da lista de poderes.
     * @param {number} powerID Adiciona Poder com ID da lista.
    **/
    const addListedPower = (powerID: number) => {
        let power: Power = _PowersManagement.addPower(powerList, powerID, localPower.name);
        power.isAlternateEffect = true;
        power.isActive = false;
        props.onChange(localPower);      
    }

    /**
     * Adiciona poder copiado.
    **/
    const addCopiedPower = () => {
        let isInvalid: boolean = (GlobalVars._CopiedPower !== undefined) && ([5043, 5042].includes(GlobalVars._CopiedPower.effectID));
        let power: Power = _PowersManagement.addCopiedPower(powerList, isInvalid, localPower.name, 'Não é possível adicionar Dispositivos e Arranjos como Efeitos Alternativos.');
        power.isAlternateEffect = true;
        power.isActive = false;power.isActive = false;

        props.onChange(localPower);
    }

    /**
     * Armazena alterações ao poder.
     * @param {Power} power - Poder a ser alterado na estrutura.
    */
    const storePower = (power: Power) => { props.onChange(localPower); }

    /**
     * Deleta poder removido.
     * @param {number} powerID ID do Poder a ser removido da estrutura.
    */
    const deletePower = (powerID: number) => {
        _PowersManagement.deletePower(powerList, powerID, () => {
            props.onChange(localPower);
        });
        props.onChange(localPower);
    }

    /**
     * Confere se a pontuação está de acordo com o máximo do personagem.
     * @param {Power} power Poder a ser realizado o teste.
     * @returns {boolean}
    **/
    function brokenLimit(power: Power): boolean {
        let strengthAsPoints: number = 0;
        if(typeOfPower(props.power.effectID) === StrengthEffect) {
            strengthAsPoints = getEnhancedAbilityByID(1001, character) * 2;
            if(powerPointSpent(power) > strengthAsPoints) return true;
            return false;
        }
        if(powerPointSpent(power) > maxPPs) return true;
        return false;
    }

    /**
     * Ativa o Poder de acordo com o ID.
    */
    const activatedPower = (powerID: number): void => {
        _PowersManagement.activateAlternateEffect(powerList, powerID, localPower);
        props.onChange(localPower);
    }

    /**
     * Define Poder selecionado como Dinâmico.
     * @param powerID ID do Poder Alternativo.
    */
    const setDynamic = (powerID: number): void => {
        _PowersManagement.activateDynamicEffect(powerList, powerID, localPower);
        props.onChange(localPower);
    }

    return(<>
        <div className="altEffect__container">

            <AlternateEffectsHeader 
            power       = {props.power}
            activate    = {activatedPower}
            isDynamic   = {isDynamic}
            maxPoints   = {maxPPs}
            setDynamic  ={() => {
                setDynamic(props.power.id); 
                setIsDynamic(!isDynamic);
            }}
            />

            <AddPowerComponent 
            modalTitle  = "Adicionar Poder Alternativo" 
            addPower ={addPower} 
            addCopied= {addCopiedPower}
            addListed= {addListedPower}
            invalidEffects={[]}
            />

            <AlternateEffectsList 
            list        = {powerList}
            activate    = {activatedPower}
            dynamic     = {setDynamic}
            limitCheck  = {brokenLimit}
            storePower  = {storePower}
            deletePower = {deletePower}
            />
        </div>
    </>);
}