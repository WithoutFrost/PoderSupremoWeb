import { useEffect, useState } from 'react';
import { useDisplayContext } from '../../../../Components/Context/CharacterDisplayProvider';
import Character from '../../../../Types/Character';
import { Ability } from '../../../../Types/CharactersTraits/Ability';
import AbilityComponent from './Ability/AbilityComponent'
import './style.css';

interface AbilityTabProps {
    character?: Character;
    onChange: any;
}

export default function AbilitiesSection(props: AbilityTabProps) {
    const { character } = useDisplayContext();
    const [abilities, setAbilities] = useState<Ability[]>(character.abilities);

    // Atualiza a lista de poderes.
    useEffect(() => { setAbilities([...character.abilities]); }, [character]);

    /**
     * Armazena a Habilidade alterada.
     * @param ability {Ability}
    **/
    const storeAbility = (ability: Ability) => {
        let tempAbilities: Ability[] = abilities;
        let index: number = tempAbilities.findIndex(elem => elem.id === ability.id);
        tempAbilities[index] = ability;
        
        // Subo o state.
        props.onChange(tempAbilities);
    }

    return (<>
        <div id="abilities-page">
            <div id={'ability__grid'}>
                {abilities.map((ability: Ability) => 
                    <AbilityComponent 
                    key             = {ability.id}
                    ability         = {ability} 
                    enhancedRank    = {0}
                    onChange        = {storeAbility} 
                    />
                )}
            </div>
        </div>
    </>);
}