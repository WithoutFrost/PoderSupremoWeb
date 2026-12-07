import './style.css';
import { useEffect, useState } from "react";
import Character from "../../../../Types/Character";
import { Power } from "../../../../Types/CharactersTraits/Power";
import AddPowerComponent from "./Components/AddPowerComponent";
import { sortTraitList } from "../../../../Utils/TraitRendering/TraitsRendering";
import { shouldFilter } from "../../../../Utils/StringUtils";
import ListedPower from "./Components/Listed_Power/ListedPower";
import { containsModifier, findEffectName } from "../../../../Utils/FindInCharacter/FindPower";
import *  as PowersManagement from "../../../../Utils/PowerListManagment";
import { GlobalVars } from "../../../../Utils/SystemControl";
import { useDisplayContext } from "../../../../Components/Context/CharacterDisplayProvider";
import { invalidEffects } from "../../../../Utils/FindInCharacter/FindErrors";
import { EffectFilter } from '../../../../Components/EffectFilter/EffectFilter';

interface Props {
    character?: Character;
    onChange: (powers: Power[]) => void;
}

export default function PowersSection(props: Props) {
    const { character } = useDisplayContext();
    const [powerList, setPowerList] = useState<Power[]>(character.powers);
    const [filterText] = useState<string>("");

    /**
     * Com UseEffect, caso haja alteração no Personagem, se atualiza toda a lista de poderes.
     * Isso é necessário em virtude que a troca de personagem não acusaria troca de poderes 
     * se fosse feito tudo localmente.
    **/
    useEffect(() => { setPowerList([...character.powers]); }, [character]);

    /**
     * Adiciona poder à lista de Poderes.
     * @param {number} effectID ID do Efeito.
    **/
    const addEffect = (effectID: number) => {
        let tempPowers: Power[] = powerList;
        PowersManagement.addEffect(tempPowers, effectID);
        setPowerList([...tempPowers]);
        props.onChange(tempPowers);
    }

    /**
     * Adiciona um Poder pronto à lista de Poderes.
     * @param {number} powerID ID do Poder da Lista de Poderes pronta.
    **/
    const addListedPower = (powerID: number) => {
        let tempPowers: Power[] = character.powers;
        let power = PowersManagement.addPower(tempPowers, powerID);
        if(character.isMinion || character.isMorph) { 
            power.removable = 0; 
            if(containsModifier(power, 11021)) {
                let index: number = power.flats.findIndex(elem => elem.id === 11021);
                if(index !== -1) { power.flats.splice(index, 1); }
            }
        }
        
        setPowerList([...tempPowers]);
        props.onChange(tempPowers);
    }

    /**
     * Adiciona Poder Copiado, encontrado nos atributos globais.
    **/
    const addCopiedPower = (): void => {
        let isInvalid: boolean = ((GlobalVars._CopiedPower !== undefined) && (character.isMinion && GlobalVars._CopiedPower.effectID === 5022));
        let tempPowers: Power[] = character.powers;
        let power = PowersManagement.addCopiedPower(tempPowers, isInvalid, 'Lista de Poderes', "Capangas não podem ter Invocações");
        if(character.isMinion || character.isMorph) { 
            power.removable = 0; 
            if(containsModifier(power, 11021)) {
                let index: number = power.flats.findIndex(elem => elem.id === 11021);
                if(index !== -1) { power.flats.splice(index, 1); }
            }
        }

        setPowerList([...tempPowers]);
        props.onChange(tempPowers);
    }

    /**
     * Armazena Poder Alterado.
     * @param {Power} power Poder Alterado.
    **/
    const storePower = (power: Power) => { 
        let tempPowers: Power[] = powerList;
        let index: number = tempPowers.findIndex(elem => elem.id === power.id);
        tempPowers[index] = power;
        setPowerList([...tempPowers]);
        props.onChange(tempPowers);
    }

    const deletePower = (powerID: number) => {
        let tempPowers: Power[] = character.powers;
        PowersManagement.deletePower(tempPowers, powerID, () => props.onChange(tempPowers));
        // setPowerList([...tempPowers]);
        props.onChange(tempPowers);
    }

    return(<>
        <section id="power_tab">
            <header className="section__addButton__block" id='power_tab__add_pwr'>
                <div className="flex align_center">
                    <AddPowerComponent 
                    modalTitle  = {"Adicionar Poder"} 
                    addPower    = {addEffect} 
                    addCopied   = {addCopiedPower}
                    addListed   = {addListedPower}
                    invalidEffects = {invalidEffects(character)}
                    />
                    {/* <EffectFilter powerList={powerList} /> */}
                </div>
            </header>
            
            <div id="powers_table">
                {/* .filter(
                    power => (shouldFilter(power.name, filterText) || shouldFilter(findEffectName(power.effectID), filterText))
                ) */}
                {sortTraitList(powerList).map((power: Power) => 
                    <ListedPower
                    key       = {power.id}
                    power     = {power}
                    onChange  = {storePower}
                    onDelete  = {deletePower}
                    /> 
                )}
            </div>
        </section>
    </>);
}