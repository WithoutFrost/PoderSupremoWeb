import './style.css';
import { ReactElement, useState } from "react";
import { Affliction, Morph, Power, PowerOptions, Summon, Variable } from "../../../../../Types/CharactersTraits/Power";
import OptionsHeader from "../View/Headers/OptionsHeader/OptionsHeader";
import { typeOfPower } from "../../../../../Utils/TraitRendering/PowerRendering";
import PowerBenefitsField from "../View/PowerBenefitsField";
import AfflictionComponent from "./Affliction/AfflictionComponent";
import CommunicationComponent from "./Communication/Communication";
import PowerOptionsComponent from "./Power_Options/PowerOptionsComponent";
import AffectsTraitComponent from "./Affects_Trait/AffectsTrait";
import AffectSenseComponent from "./Affects_Senses/AffectSense";
import ImperviousDefenseComponent from "./Impervious_Defense/ImperviousDefense";
import VariableComponent from "./Variable/Variable";
import TransformComponent from "./Transform/Transform";
import PowerHeader from "../View/Headers/PowerHeader";
import FeatureDescription from "./Feature/FeatureDescription";
import MorphComponent from "./Morph/MorphComponent";

interface Props {
    power: Power;
    storePower: any;
    onDelete: any;
}

export default function DefaultPowerComponent(props: Props){
    const [effectID] = useState<number>(props.power.effectID);
    
    function ExtraEffectComponent(): ReactElement {
        switch(effectID){
            default: return <></>;
            // Aflição
            case 5001: return <AfflictionComponent power={props.power as Affliction} 
                onChange={props.storePower} />;
            // Comunicação - Opção de Sentido e Descrição
            case 5008: return <CommunicationComponent power={props.power} onChange={props.storePower} />;
            // Característica e Nulificar
            case 5005: 
            case 5029: 
                return <FeatureDescription power={props.power} onChange={props.storePower} />;
            // Enfraquecer
            case 5016:
                return <AffectsTraitComponent power={props.power} onChange={props.storePower} />;
            // Opções de Poder
            case 5003: 
            case 5004: 
            case 5007: 
            case 5009: 
            case 5020: 
            case 5027: 
            case 5035: return <PowerOptionsComponent power={props.power as PowerOptions} onChange={props.storePower} />;
            // Morfar
            case 5025: return <MorphComponent power={props.power as Morph} onChange={props.storePower} />;
            // Ilusão e Sentido Remoto - Quantidade de Sentidos e Descrição.
            case 5018: 
            case 5034: 
                return <AffectSenseComponent power={props.power} onChange={props.storePower} />;
            // Defesa Impenetrável
            case 5044:
                return <ImperviousDefenseComponent power={props.power} onChange={props.storePower} />;
            // Variável - Permitir criar poderes.
            case 5038: return <VariableComponent power={props.power as Variable} onChange={props.storePower} />
            // Transformar - Selecionar Nível.
            case 5037: return <TransformComponent power={props.power} onChange={props.storePower} />
        }
    }

    return(<>
        {(typeOfPower(props.power.effectID) === PowerOptions)
        ? <OptionsHeader power={props.power as PowerOptions} onStore={props.storePower} />
        : <PowerHeader power={props.power} onStore={props.storePower} />}

        <PowerBenefitsField power={props.power} />

        <>{ExtraEffectComponent()}</>
    </>);
}