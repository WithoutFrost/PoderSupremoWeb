import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { EnhancedTrait, MultiplePowers, Power, PowerArray } from "../../../../../../Types/CharactersTraits/Power";
import TraitError from "../../../../../../Types/CharactersTraits/TraitError";
import { powerErrorTest } from "../../../../../../Utils/FindInCharacter/FindErrors";
import { typeOfPower } from "../../../../../../Utils/TraitRendering/PowerRendering";
import ModifiersList from "../../View/Modifiers_List/ModifiersList";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import ExtraPowerTraitList from "./ExtraPowerTraitList";
import { ReactElement, useState } from "react";
import Modal from "../../../../../../Components/Modals/Modal";
import AlternateEffectField from "../Alternate_Effects_View/AlternateEffectField";
import ExtraEffortComponent from "../Extra_Efforts/ExtraEffort";
import EnhancedAdvantagesList from "../Enhanced_Advantages/EnhancedAdvantagesList";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import './style.css';

interface Props {
    power: Power;
    modList: Modifier[];
    storeModifiers: any;
    storePower: any;
}

export default function LowerPowerBody(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const [showAlt, setShowAlt] = useState<boolean>(false);
    const [showAdv, setShowAdv] = useState<boolean>(false);
    const [showExtra, setShowExtra] = useState<boolean>(false);

    /**
     * Informo se há erros de Modificadores no poder.
     * @returns {boolean}
    */
    function hasModErrors(): boolean {
        let modErrors: TraitError[] = powerErrorTest(props.power, character).filter(elem => elem.errorCode === 9006);
        return modErrors.length > 0;
    }

    /**
     * Informo se o Poder é um de Característica Aumentada.
     * @returns {boolean}
    */
    function isEnhancedTrait(): boolean { 
        return typeOfPower(props.power.effectID) === EnhancedTrait;
    }

    /**
     * Informo se tenho que apresentar Modificadores no efeito.
     * @returns {boolean}
    */
    function showMods(): boolean {
        return !(typeOfPower(props.power.effectID) === MultiplePowers || typeOfPower(props.power.effectID) === PowerArray);
    }

    /**
     * Informo se apresento campo de Efeitos Alternativos.
     * @returns {boolean}
    */
    function showAlternatePowers(): boolean {
        return !props.power.isAlternateEffect && !(typeOfPower(props.power.effectID) === PowerArray);
    }

    /**
     * Informo se tenho que mostrar Esforços Extras.
     * @returns 
    */
    function showExtraEffort(): boolean { return !props.power.isAlternateEffect; }

    return(<>
        {showMods()  &&
        <ModifiersList
        power    = {props.power}
        modList  = {props.modList} 
        storeMod = {props.storeModifiers}
        hasErrors = {hasModErrors()}
        />}

        <div className="power_extras">
            {showAlternatePowers() && <div className="power_extras__section">
                <ExtraPowerTraitList 
                title   = "Poderes Alternativos" 
                list    = {props.power.alternateEffects} 
                openModal={() => setShowAlt(true)}
                />
            </div>}
            {!isEnhancedTrait() && <div className="power_extras__section">
                <ExtraPowerTraitList 
                title   = "Vantagens" 
                list    = {props.power.enhancedAdvantages} 
                openModal={() => setShowAdv(true)}
                />
            </div>}
            {showExtraEffort() && <div className="power_extras__section">
                <ExtraPowerTraitList 
                title   = "Esforço Extras" 
                list    = {props.power.extraEfforts} 
                openModal={() => setShowExtra(true)}
                />
            </div>}
        </div>
        
        {/** Poderes Alternativos */}
        <Modal title="Adicionar Poderes Alternativos" show={showAlt} onClose={() => setShowAlt(false)}>
            <AlternateEffectField power = {props.power} onChange = {props.storePower} />
        </Modal>

        {/** Esforço Extra */}
        <Modal title="Simular Esforço Extra" show={showExtra} onClose={() => setShowExtra(false)}>
            <ExtraEffortComponent power = {props.power} onChange = {props.storePower} />
        </Modal>

        {/** Vantagens Aumentadas */}
        <Modal title="Adicionar Vantagens ao Poder" show={showAdv} onClose={() => setShowAdv(false)}>
            <div className="power_config__advantages">
                <EnhancedAdvantagesList power = {props.power} onChange = {props.storePower} />
            </div>
        </Modal>
    </>);
}