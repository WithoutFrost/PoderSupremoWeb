import { useEffect, useState } from "react";

import { Power } from "../../../../../../Types/CharactersTraits/Power";
import {ListedModifier, Modifier} from "../../../../../../Types/CharactersTraits/Modifier";

import {
    _ModifiersList, AttackMods, CloseMods, RangedMods,
    _GrowthModifier, _CreateModifiers, _HealingModifiers,
    _DamageModifiers, _DeflectionModifiers, _ShrinkingModifiers,
    _AfflictionModifiers, _ConcealmentModifiers, _CommunicationModifier,
    _WeakenModifiers, _IllusionModifiers, _ImmunityModifiers,
    _InsubstantialModifiers, _MorphModifiers, _MindReadingModifiers, _TeleportModifiers, _FlightModifiers, _SummonModifiers, _MoveObjectsModifiers, _QuicknessModifiers, _RemoteSensesModifiers, _RegenerationModifiers, _NullifyModifiers, _VariableModifiers
} from "../../../../../../Database/Modifiers";
import { containsModifier, findEffect } from "../../../../../../Utils/FindInCharacter/FindPower";
import FilterHeader from "../../../../../../Components/Filter_Field/FilterHeader";
import { shouldFilter } from "../../../../../../Utils/StringUtils";
import { Effect } from "../../../../../../Types/CharactersTraits/Effect";
import ListedModButton from "./ListedModButton";
import { isInvalidMod, whyInvalidMod } from "../../../../../../Utils/CharacterTreatment/ModifierTreatment";


interface Props {
    power: Power;
    onSelected: any;
}

export default function ModifiersModal(props: Props) {
    const [filterText, setFilterText] = useState<string>("");
    const [localPower, setLocalPower] = useState<Power>(props.power);
    const [exclusiveMods] = useState<ListedModifier[]>(setExclusiveModifiers());
    const [avaliableModList] = useState<ListedModifier[]>(setModifiers());
    const [hoverMod, setHoverM] = useState<ListedModifier|undefined>(undefined);

    useEffect(() => { setLocalPower(props.power); }, [props.power]);

    /**
     * Define a lista de Modificadores.
     * @returns {ListedModifier[]} Lista de Modificadores.
    **/
    function setModifiers(): ListedModifier[] {
        let modList: ListedModifier[] = [];
        modList = _ModifiersList.concat(exclusiveMods);
        return modList;
    }

    /**
     * Organizo de forma alfabética a lista de Modificadores.
     * @param {ListedModifier[]} modList Lista de Modificadores.
     * @returns {ListedModifier[]} Lista de Modificadores ordenada.
    **/
    function sortListedMods(modList: ListedModifier[]): ListedModifier[] {
        let extraList: ListedModifier[] = modList.filter(elem => elem.extra);
        extraList = extraList.sort((itemA, itemB) => {return itemA.name.localeCompare(itemB.name)});
        let flawList: ListedModifier[] = modList.filter(elem => !elem.extra);
        flawList = flawList.sort((itemA, itemB) => {return itemA.name.localeCompare(itemB.name)});
        return extraList.concat(flawList);
    }

    /**
     * Apresento os Modificadores Exclusivos dependendo do Poder.
     * @returns {ListedModifier[]} Lista de Modificadores.
    **/
    function setExclusiveModifiers(): ListedModifier[]{
        let effectID = Number(props.power.effectID);
        let allModsList: ListedModifier[] = _AfflictionModifiers.concat(
            _ConcealmentModifiers, 
            _CommunicationModifier, 
            _GrowthModifier, 
            _CreateModifiers, 
            _HealingModifiers, 
            _DamageModifiers,
            _DeflectionModifiers, 
            _ShrinkingModifiers, 
            _WeakenModifiers, 
            _IllusionModifiers, 
            _ImmunityModifiers, 
            _InsubstantialModifiers, 
            _SummonModifiers, 
            _MindReadingModifiers, 
            _MorphModifiers, 
            _MoveObjectsModifiers, 
            _QuicknessModifiers, 
            _RemoteSensesModifiers, 
             _TeleportModifiers, 
            _FlightModifiers, 
            _RegenerationModifiers, 
            _NullifyModifiers, 
            _VariableModifiers
        );

        allModsList = sortListedMods(allModsList);

        switch(effectID) {
            case 5001: return _AfflictionModifiers;
            case 5004: return _ConcealmentModifiers;
            case 5008: return _CommunicationModifier;
            case 5010: return _GrowthModifier;
            case 5011: return _CreateModifiers;
            case 5012: return _HealingModifiers;
            case 5013: return _DamageModifiers;
            case 5014: return _DeflectionModifiers;
            case 5015: return _ShrinkingModifiers;
            case 5016: return _WeakenModifiers;
            case 5018: return _IllusionModifiers;
            case 5020: return _ImmunityModifiers;
            case 5021: return _InsubstantialModifiers;
            case 5022: return _SummonModifiers;
            case 5023: return _MindReadingModifiers;
            case 5025: return _MorphModifiers;
            case 5026: return _MoveObjectsModifiers;
            case 5029: return _NullifyModifiers;
            case 5031: return _QuicknessModifiers;
            case 5032: return _RegenerationModifiers;
            case 5034: return _RemoteSensesModifiers;
            case 5036: return _TeleportModifiers;
            case 5038: return _VariableModifiers;
            case 5040: return _FlightModifiers;
            // Feitos de Força - Dano
            case 5047: return _DamageModifiers;
            // Extra Aumentado
            case 5049: return allModsList;
            default: return [];
        }
    }

    /**
     * Mostra a descrição do Modificador.
     * @param e - e de Evento. OnMouseOver, encaminhando o ID do Modificador.
     * @returns {void}
     */
    const showDescription = (modID: number): void => {
        let mod: ListedModifier = avaliableModList.find(elem => elem.id === modID)!;
        if (mod === undefined) return;
        setHoverM(mod);
    }

    /**
     * Adiciona o modificador, encaminhando seu ID acima.
     * @param e - e de Evento. 
    **/
    const addModifier = (modID: number) => {
        let mod: ListedModifier = avaliableModList.find(elem => elem.id === modID)!;
        if (!mod) return;
        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
        if (isMobile) {
            setHoverM(mod);
            return;
        }
        props.onSelected(mod);
    }

    const canAddHoverMod = hoverMod
        ? !isInvalidMod(localPower, hoverMod.id) && !listContainsModifier(hoverMod)
        : false;

    /**
     * Filtro para lista de Modificadores. 
     * @param {ListedModifier} modifier O modificador atual na iteração.
     * @returns {boolean}
    **/
    const listContainsModifier = (modifier: ListedModifier): boolean => {
        if(!modifier.exclusive) return false;
        let tempPowersModifiers: Modifier[] = 
            props.power.extras.concat(props.power.flaws, props.power.flats);
        let foundAdv = tempPowersModifiers.find(elem => elem.id === modifier.id);
        if(foundAdv === undefined) return false;
        else return true;
    }

    return(
        <div className="add_trait_modal">
            <div className="add_trait_wrapper">
                <FilterHeader text={filterText} changeText={setFilterText} />
                
                <div className="add_trait_wrapper__list">
                    {exclusiveMods.filter(elem => shouldFilter(elem.name, filterText)).map(
                        (mod: ListedModifier) => 
                        <ListedModButton key = {mod.id}
                        mod         = {mod}
                        addMod      = {addModifier}
                        mouseOver   = {showDescription}
                        exclusive   = {true}
                        contains    = {listContainsModifier(mod)}
                        isInvalid   = {isInvalidMod(localPower, mod.id)}
                        />
                    )}
                    {_ModifiersList.filter(elem => shouldFilter(elem.name, filterText)).map(
                        (mod: ListedModifier) => 
                        <ListedModButton key = {mod.id}
                        mod         = {mod}
                        addMod      = {addModifier}
                        mouseOver   = {showDescription}
                        exclusive   = {false}
                        contains    = {listContainsModifier(mod)}
                        isInvalid   = {isInvalidMod(localPower, mod.id)}
                        />
                    )}
                </div>
            </div>
            <div className="add_trait_wrapper__description">
                {hoverMod ? <>
                    <div className="mobile-preview-bar">
                        <strong className="mobile-preview-bar__title">{hoverMod.name}</strong>
                        <button
                            type="button"
                            className="mobile-preview-add-btn"
                            disabled={!canAddHoverMod}
                            onClick={() => canAddHoverMod && props.onSelected(hoverMod)}
                        >
                            {canAddHoverMod ? `+ Adicionar` : 'Indisponível'}
                        </button>
                    </div>
                    {isInvalidMod(localPower, hoverMod.id) && <h4 className="invalidCell">{whyInvalidMod()}</h4>}
                    {hoverMod.descriptionElement && <>{hoverMod.descriptionElement}</>}
                </> : <p className="mobile-preview-hint">Toque em um modificador acima para ler sua descrição antes de adicionar.</p>}
            </div>
        </div>
    );
}