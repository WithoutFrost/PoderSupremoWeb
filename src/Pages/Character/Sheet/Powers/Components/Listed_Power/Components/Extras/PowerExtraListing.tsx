import { ReactElement } from "react";
import { EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions } from "../../../../../../../../Types/CharactersTraits/Power";
import { typeOfPower } from "../../../../../../../../Utils/TraitRendering/PowerRendering";
import ListOptions from "../ListPowerOptions";
import ListPowers from "../ListPowerPowers";
import ListTraitModifications from "../ListTraitMods";
import './style.css';

interface powerProps { power: Power }

export default function PowerExtraListing(props: powerProps): ReactElement {
    const power: Power = props.power;
    const effectID: number = props.power.effectID;
    
    return <>
        {typeOfPower(effectID) === PowerOptions 
        && <ListOptions optionList={(power as PowerOptions).powerOptions} />}

        {typeOfPower(effectID) === MultiplePowers && 
        <ListPowers powerList={(power as MultiplePowers).powers} isAlternates={false} />}
        
        {typeOfPower(effectID) === EnhancedTrait && 
        <ListTraitModifications 
        enhancements= {(power as EnhancedTrait).enhancedTraits} 
        advCount    = {power.enhancedAdvantages.length}
        />}

        <ListPowers powerList={power.alternateEffects} isAlternates={true} />
    </>;
}