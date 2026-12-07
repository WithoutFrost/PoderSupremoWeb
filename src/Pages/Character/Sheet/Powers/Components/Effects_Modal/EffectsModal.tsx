import './style.css';
import { ReactElement, useEffect, useMemo, useRef, useState } from "react";
import { Effect } from "../../../../../../Types/CharactersTraits/Effect";
import { GlobalVars }  from '../../../../../../Utils/SystemControl';
import FilterHeader from "../../../../../../Components/Filter_Field/FilterHeader";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import { shouldFilter, shouldFilterPowerEffect } from "../../../../../../Utils/StringUtils";
import { _EffectManager } from "../../../../../../Database/Effects";
import AddPowerHeader from "./Components/Header/AddPowerHeader";
import ListedAddPower from "./Components/ListedAddPower/ListedAddPower";
import { _AllListedPowers, _coreBookPowers } from "../../../../../../Utils/PowerLists/DefaultPowersUtil";
import { _strengthPowers } from "../../../../../../Utils/PowerLists/StrengthPowers";
import { _gravitionalPowers } from "../../../../../../Utils/PowerLists/GravitationalPowers";
import { _mindPowersProfile } from "../../../../../../Utils/PowerLists/MindPowers";
import { _metaPowersProfile } from "../../../../../../Utils/PowerLists/MetaPowers";
import { _firePowersProfile } from "../../../../../../Utils/PowerLists/FirePowers";
import { _airPowersProfile } from "../../../../../../Utils/PowerLists/AirPowers";
import { _speedPowerProfile } from "../../../../../../Utils/PowerLists/SpeedPowers";
import { _cosmicPowerProfile } from "../../../../../../Utils/PowerLists/CosmicPowers";
import { _armorPowerProfile } from "../../../../../../Utils/PowerLists/ArmorPowerProfile";
import { _animalPowerProfile } from "../../../../../../Utils/PowerLists/AnimalPowerProfile";
import { copiedPowerDescriptionElement } from '../../../../../../Utils/TraitRendering/PowerRendering';
import { _talentPowerProfile } from '../../../../../../Utils/PowerLists/TalentPowerProfile';
import { _timePowerProfile } from '../../../../../../Utils/PowerLists/TimePowerProfile';
import { _martialPowerProfile } from '../../../../../../Utils/PowerLists/MartialPowerProfile';
import { _technologyPowerProfile } from '../../../../../../Utils/PowerLists/TechnologyPowerProfile';
import { _morphingPowerProfile } from '../../../../../../Utils/PowerLists/MorphingPowerProfile';
import { _elementPowerProfile } from '../../../../../../Utils/PowerLists/ElementPowerProfile';

interface Props {
    invalidEffects: number[];
    onListedSelected: any;
    onSelected: any;
    storeCopiedPower: any;
}

const totalPowerList: Power[]   = _AllListedPowers;
const corePowers: Power[]       = _coreBookPowers;
const airPowers: Power[]        = _airPowersProfile;
const gravityPowers: Power[]    = _gravitionalPowers; 
const strengthPowers: Power[]   = _strengthPowers;
const mentalPowers: Power[]     = _mindPowersProfile;
const metaPowers: Power[]       = _metaPowersProfile;
const firePowers: Power[]       = _firePowersProfile;
const speedPowers: Power[]      = _speedPowerProfile;
const cosmicPowers: Power[]     = _cosmicPowerProfile;
const armorPower: Power[]       = _armorPowerProfile;
const animalPower: Power[]      = _animalPowerProfile;
const talentPower: Power[]      = _talentPowerProfile;
const timePower: Power[]        = _timePowerProfile;
const martialPower: Power[]     = _martialPowerProfile;
const technologyPower: Power[]  = _technologyPowerProfile;
const morphingPower: Power[]    = _morphingPowerProfile;
const elementPowers: Power[]    = _elementPowerProfile;
const baseEffects: Effect[]     = _EffectManager.getBaseEffects();

import { ipcRenderer } from '../../../../../../Utils/WebBridge';

export default function EffectsModal(props: Props) {
    
    const [filterText, setFilterText] = useState<string>("");
    const [effectTab, setTab] = useState<boolean>(true);
    const [currList, setList] = useState<number>(0);
    const [description, setDescription] = useState<ReactElement|undefined>(<></>);
    const [selectedPreview, setSelectedPreview] = useState<{
        key: string;
        name: string;
        onConfirm: () => void;
    } | null>(null);
    const [copiedPower, setCopiedPower] = useState<(Power|undefined)>(GlobalVars._CopiedPower);

    const powerList = useMemo(() => {
        switch(currList) {
          default: return sortTraitList(totalPowerList);
          case 1: return sortTraitList(corePowers);
          case 2: return sortTraitList(airPowers);
          case 3: return sortTraitList(animalPower);
          case 5: return sortTraitList(armorPower);
          case 9: return sortTraitList(cosmicPowers);
          case 11: return sortTraitList(elementPowers);
          case 13: return sortTraitList(firePowers);
          case 14: return sortTraitList(strengthPowers);
          case 15: return sortTraitList(gravityPowers);
          case 21: return sortTraitList(martialPower);
          case 22: return sortTraitList(mentalPowers);
          case 23: return sortTraitList(metaPowers);
          case 31: return sortTraitList(talentPower);
          case 33: return sortTraitList(technologyPower);
          case 35: return sortTraitList(timePower);
          case 37: return sortTraitList(morphingPower);
          case 40: return sortTraitList(speedPowers);
        }
      }, [currList]);

    useEffect(() => { setCurrentPage(0); }, [currList, filterText]);
    
    useEffect(() => {
        const handler = () => setCopiedPower(undefined);
        ipcRenderer.on('clean-power-component', handler);
        return () => ipcRenderer.off('clean-power-component', handler);
    }, []);

    const pageLength: number = 12;
    const [currPage, setCurrentPage] = useState<number>(0);
    
    /**
     * Informa se o efeito é válido.
     * @param {Effect} effect Efeito a ser conferido.
     * @returns {boolean}
    **/
    const isValidEffect = (effect: Effect): boolean => {
        if(props.invalidEffects.includes(effect.id)) return false;
        return true;
    }

    // Adicionar Efeitos, Poderes e Poderes Copiados (no celular, 1º toque abre descrição e botão Adicionar).
    const handleSelectOrAdd = (
        key: string,
        name: string,
        desc: ReactElement | undefined,
        onConfirm: () => void
    ) => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
        setDescription(desc);
        setSelectedPreview({ key, name, onConfirm });
        if (isMobile) {
            return;
        }
        onConfirm();
    };

    const addPower = (effectID: number) => {
        const ef = baseEffects.find((e) => e.id === effectID);
        handleSelectOrAdd(`eff-${effectID}`, ef?.name || 'Efeito', ef?.descriptionElement, () =>
            props.onSelected(effectID)
        );
    };
    const addListedPower = (powerID: number) => {
        const pw = powerList.find((p) => p.id === powerID);
        handleSelectOrAdd(`pwr-${powerID}`, pw?.name || 'Poder', pw?.descriptionElement, () =>
            props.onListedSelected(powerID)
        );
    };
    const addCopiedPower = () => {
        handleSelectOrAdd(
            `copied-${copiedPower?.id ?? 0}`,
            copiedPower?.name || 'Poder Copiado',
            copiedPower ? copiedPowerDescriptionElement(copiedPower) : undefined,
            () => props.storeCopiedPower()
        );
    };

    const renderCounter  = useRef(0);
    renderCounter.current = renderCounter.current + 1;

    // Lista a ser exibida.
    function displayList(): Power[] {
        return powerList.filter(elem => shouldFilterPowerEffect(elem, filterText)).slice(
            (currPage * pageLength), (pageLength + (currPage * pageLength))
        );
    }

    /**
     * Testa se a próxima página seria vazia para desativar o botão.
     * @returns {boolean}
    **/
    function blankNextPage(): boolean {
        let diffRange = currPage + 1;
        let tempList = powerList.filter(elem => shouldFilterPowerEffect(elem, filterText)).slice(
            (diffRange * pageLength), (pageLength + (diffRange * pageLength))
        );
        return (tempList.length === 0);
    }

    return(<>
    {/* <div style={{gridColumn: 'span 1'}}>Counter {renderCounter.current}</div>  */}
    <div className="add_trait_modal">
        <div className="add_power__wrapper">
            <FilterHeader 
            text        ={filterText} 
            placeholder ="Buscar poder ou efeito..." 
            changeText  ={setFilterText}  
            />
            
            <AddPowerHeader 
            powerTab    = {effectTab}
            changeTab   = {setTab}
            currentList ={currList}
            changeList  ={setList}
            />

            <section 
            id          ={`add_trait__${effectTab ? 'effects' : 'powers'}`}
            className   ="add_trait_wrapper__effect_list"
            >
                {(copiedPower !== undefined) && 
                <>
                    <ListedAddPower
                    key         = {copiedPower.id}
                    listedItem  = {copiedPower} 
                    addPower    = {addCopiedPower} 
                    typeIndex   = {2}
                    mouseOver   = {() => setDescription(copiedPowerDescriptionElement(copiedPower))} 
                    />
                </>}
                {(effectTab) ? <>
                    {baseEffects.filter(isValidEffect).filter(elem => shouldFilter(elem.name, filterText)).map(
                    (effect: Effect) => 
                    <ListedAddPower
                    key         = {effect.id}
                    listedItem  = {effect} 
                    addPower    = {addPower} 
                    typeIndex   = {0}
                    mouseOver   = {() => setDescription(effect?.descriptionElement)} 
                    />
                )}
                </>                
                : <>
                {displayList().map((power: Power) => 
                    <ListedAddPower
                    key         = {power.id}
                    listedItem  = {power} 
                    addPower    = {addListedPower} 
                    typeIndex   = {1}
                    mouseOver   = {() => setDescription(power?.descriptionElement)} 
                    />
                )}
                </>}
            </section>

            {!effectTab && <>
            <footer className="grid_column">
                <button 
                className="power_page__buttons"
                disabled= {currPage === 0}
                onClick ={() => setCurrentPage(currPage - 1)}
                >
                    Pág. Anterior
                </button>
                <button 
                className="power_page__buttons"
                disabled= {(blankNextPage())}
                onClick ={() => setCurrentPage(currPage + 1)}
                >
                    Próx. Página
                </button>
            </footer>
            </>}
        </div>
        <aside className="add_trait_wrapper__description">
            {selectedPreview && (
                <div className="mobile-preview-bar">
                    <strong className="mobile-preview-bar__title">{selectedPreview.name}</strong>
                    <button
                        type="button"
                        className="mobile-preview-add-btn"
                        onClick={selectedPreview.onConfirm}
                    >
                        + Adicionar
                    </button>
                </div>
            )}
            {description && <>{description}</>}
            {!selectedPreview && (
                <p className="mobile-preview-hint">Toque em um efeito ou poder acima para ler a descrição antes de adicionar.</p>
            )}
        </aside>
    </div>
    </>);
}