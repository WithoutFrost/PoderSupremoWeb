import './style.css';
import { ReactElement, useEffect, useState } from "react";
import { EnhancedTrait, Morph, Power, Summon } from "../../../../../../../Types/CharactersTraits/Power";
import { GlobalVars } from "../../../../../../../Utils/SystemControl";
import { toast } from 'react-toastify';
import { nameClamping } from "../../../../../../../Utils/StringUtils";
import { _NotificationHub, _NotificationStyle } from "../../../../../../../Utils/TraitRendering/NotificationRendering";
import Modal from "../../../../../../../Components/Modals/Modal";
import EnhancedAdvantagesList from "../../../Components/Enhanced_Advantages/EnhancedAdvantagesList";
import AlternateEffectField from "../../../Components/Alternate_Effects_View/AlternateEffectField";
import ExtraEffortComponent from "../../../Components/Extra_Efforts/ExtraEffort";
import { typeOfPower } from "../../../../../../../Utils/TraitRendering/PowerRendering";
import PowerDescriptorsModal from "../../DescriptorsModal/PowerDescriptorsModal";
import ReactTooltip from "react-tooltip";
import * as CopyFactory from "../../../../../../../Utils/Builders-Factories/CopyFactory";
// Imagens
import ConfigN from '../../../../../../../Media/Icones/PowerConfig/Config-Normal.png';
import ConfigH from '../../../../../../../Media/Icones/PowerConfig/Config-HoverW.png';
import WarnN from '../../../../../../../Media/Icones/PowerConfig/Warning-Redder.png';
import WarnH from '../../../../../../../Media/Icones/PowerConfig/Warning-Black.png';
import { powerErrorTest } from "../../../../../../../Utils/FindInCharacter/FindErrors";
import { useDisplayContext } from "../../../../../../../Components/Context/CharacterDisplayProvider";
import PowerErrorsModal from "./PowerErrorsModal";
import { powerPointSpent } from "../../../../../../../Utils/TraitRendering/PowerPoints";
import { containsModifier } from "../../../../../../../Utils/FindInCharacter/FindPower";
import { SummonMorphManager } from "./SummonMorph/SummonMorphManager";

interface Props { 
    power: Power;
    storePower: any;
}

import { ipcRenderer } from '../../../../../../../Utils/WebBridge';

export function PowerConfigOpts(props: Props): ReactElement {
    const { character} = useDisplayContext();
    const [configIMG, setIMG]       = useState(ConfigN);
    const [showAlt, setShowAlt]     = useState<boolean>(false);
    const [showAdv, setShowAdv]     = useState<boolean>(false);
    const [showExtra, setShowExtra] = useState<boolean>(false);
    const [showDesc, setShowDesc]   = useState<boolean>(false);
    const [showErrors, setShowErros]= useState<boolean>(false);
    const [hasErrors, setErrors]    = useState<boolean>(checkPower());

    useEffect(() => {
        let errorsFound: boolean = checkPower();
        if(errorsFound) {
            setIMG(WarnN);
            setErrors(errorsFound);
        }
        else {
            setIMG(ConfigN);
            setErrors(errorsFound);
        }
    }, [props]);

    const hoverIn = () => { setIMG((hasErrors) ? WarnH : ConfigH); }
    const hoverOut= () => { setIMG((hasErrors) ? WarnN : ConfigN); }

    function checkPower(): boolean { 
        return (powerErrorTest(props.power, character).length > 0);
    }

    const copyPower = () => { 
        GlobalVars._CopiedPower = CopyFactory.copyPowerAsNew(props.power);
        ipcRenderer.invoke('copied-power-name', nameClamping(props.power.name, 20), powerPointSpent(props.power));

        toast.info(<>
            <div className="grid_display">
                <b>Poder "{nameClamping(props.power.name)}" Copiado!</b>
                <span>Cole ele a vontade em outra estrutura de poder.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 1000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationHub.style
        });
    }

    function isEnhancedTrait(): boolean {
        return typeOfPower(props.power.effectID) === EnhancedTrait;
    }

    function isSummonOrMetamorph(): boolean {
        // Invocar 5022, Morfo 5025, Mod Metamorfose 502501
        return (props.power.effectID === 5022 || containsModifier(props.power, 502501));
    }

    return <>
        <div 
        className={`power_configuration ${hasErrors && 'power--invalid'}`} 
        onMouseOver={hoverIn} 
        onMouseOut ={hoverOut}
        >
            <img src={configIMG} 
            className   = {'header__button__icon'} 
            data-tip    = {(hasErrors ? 'Seu poder tem erros' : 'Opções para o Poder')} 
            data-class  = {`def_toolTipText ${hasErrors && 'warning-tooltip'}`} 
            />

            <div className="power_config__dropdown">
                <div className="dropdown-content">
                    
                    {hasErrors && <>
                    <div className="power_config__opt pwr_error_bt" 
                    onClick={() => setShowErros(true)}>
                        Exibir Erros
                    </div>
                    </>}
                    <div className="power_config__opt" onClick={copyPower}>
                        Copiar Poder
                    </div>
                    {isSummonOrMetamorph() && <>
                    <SummonMorphManager 
                    power   = {props.power as (Summon|Morph)}
                    onChange={props.storePower}
                    />
                    </>}
                    <div className="power_config__opt" onClick={() => setShowDesc(true)}>
                        Adicionar Descrição e Descritores
                    </div>
                    {(props.power.effectID !== 5042)  && <>
                    <div className="power_config__opt" onClick={() => setShowAlt(true)}>
                        Adicionar Poderes Alternativos
                    </div>
                    </>}
                    {!isEnhancedTrait() && <>
                    <div className="power_config__opt" onClick={() => setShowAdv(true)}>
                        Adicionar Vantagens
                    </div>
                    </>}
                    <div className="power_config__opt" onClick={() => setShowExtra(true)}>
                        Simular Esforço Extra
                    </div>
                </div>
            </div>
        </div>

        {/* Erros */}
        <Modal title="Erros no Poder" show={showErrors} onClose={() => setShowErros(false)}>
            <PowerErrorsModal power={props.power} />
        </Modal>

        {/** Descritores e Descrição */}
        <Modal title="Descritores e Descrição" show={showDesc} onClose={() => setShowDesc(false)}>
            <PowerDescriptorsModal power = {props.power} onChange = {props.storePower} />
        </Modal>

        {/** Poderes Alternativos */}
        {(props.power.effectID !== 5042) && <>
        <Modal title="Adicionar Poderes Alternativos" show={showAlt} onClose={() => setShowAlt(false)}>
            <AlternateEffectField power = {props.power} onChange = {props.storePower} />
        </Modal>
        </>}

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
        <ReactTooltip />
    </>;
}