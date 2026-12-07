import { ReactElement, useState } from "react";
import { MultiplePowers, Power, } from "../../../../../../Types/CharactersTraits/Power";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import DeviceHeader from "./Components/DeviceHeader";
import AlternativeFormHeader from "./Components/AlternativeFormHeader";
import { containsModifier, findEffectName, getModifier } from "../../../../../../Utils/FindInCharacter/FindPower";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import AddPowerComponent from "../../Components/AddPowerComponent";
import { shouldFilter } from "../../../../../../Utils/StringUtils";
import FilterHeader from "../../../../../../Components/Filter_Field/FilterHeader";
import ListedPower from "../../Components/Listed_Power/ListedPower";
import FilterCountView from "../Components/FilterCountView";
import { PowerTotal } from "../../View/PowerTotal";
import TitleHeader from "../../View/Headers/Components/TitleHeader";
import * as PowersManagement from "../../../../../../Utils/PowerListManagment";
import * as ModFactory from "../../../../../../Utils/Builders-Factories/ModifiersFactory";
import './style.css';
import InnateHeader from "./Components/DefaultMultipleHeader";
import { invalidEffects } from "../../../../../../Utils/FindInCharacter/FindErrors";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";

type powerProps = {
    power: MultiplePowers,
    storePower: any,
    onDelete: any
}

export default function MultiplePowersComponent(props: powerProps){
    const effectID = props.power.effectID;
    const { character } = useDisplayContext();
    const [removableType, setRemovableType]     = useState<number>(props.power.removable);
    const [activationType, setActivationType]   = useState<number>(checkActivation());
    const [powerList, setPowerList]             = useState<Power[]>(props.power.powers);
    const [filterText, setFilterText]           = useState<string>("");
    const [isInnate, setInnate]                 = useState<boolean>(containsModifier(props.power, 10022));
    const [isIndestructible, setIndestructible] = useState<boolean>(containsModifier(props.power, 10013));
    /**
     * Adiciona Poder ao Recipiente de Múltiplos Poderes.
     * @param effectID ID do Efeito a ser adicionado.
    **/
    const addPower = (effectID: number) => {
        let tempMultiPowers: MultiplePowers = props.power;
        let tempPowers: Power[] = powerList;
        PowersManagement.addEffect(tempPowers, effectID, tempMultiPowers.name);
        // setPowerList([...tempPowers]);
        props.storePower(tempMultiPowers);
    }

    /**
     * Adiciona Poder pronto da lista.
     * @param {number} powerID ID do Poder pronto a ser adicionado.
    **/
    const addListedPower = (powerID: number) => {
        let tempPowers: Power[] = powerList;
        let power = PowersManagement.addPower(tempPowers, powerID, props.power.name);
        if(character.isMinion || character.isMorph) { 
            power.removable = 0; 
            if(containsModifier(power, 11021)) {
                let index: number = power.flats.findIndex(elem => elem.id === 11021);
                if(index !== -1) { power.flats.splice(index, 1); }
            }
        }
        
        // setPowerList([...tempPowers]);
        props.storePower(props.power);
    }

    /**
     * Adiciona poder Copiado.
    **/
    const addCopiedPower = (): void => {
        let isInvalid: boolean = (GlobalVars._CopiedPower !== undefined) 
        ? (GlobalVars._CopiedPower.effectID === 5043) : false;
        let tempPowers: Power[] = powerList;
        let power = PowersManagement.addCopiedPower(tempPowers, isInvalid, props.power.name);
        if(character.isMinion || character.isMorph) { 
            power.removable = 0; 
            if(containsModifier(power, 11021)) {
                let index: number = power.flats.findIndex(elem => elem.id === 11021);
                if(index !== -1) { power.flats.splice(index, 1); }
            }
        }
        
        // setPowerList([...tempPowers]);
        props.storePower(props.power);
    }

    /**
     * Armazena Poder Alterado.
     * @param {Power} power Poder Alterado.
    **/
    const storePower = (power: Power) => {
        // let tempPowers: Power[] = powerList;
        // setPowerList([...tempPowers]);
        props.storePower(props.power);
    }

    /**
     * Remove poder do Recipiente de Múltiplos Poderes.
     * @param {number} powerID ID do Poder a ser deletado.
    **/
    const deletePower = (powerID: number) => {
        let tempPowers: Power[] = powerList;
        PowersManagement.deletePower(tempPowers, powerID, () => props.storePower(props.power));
        // setPowerList([...tempPowers]);
        props.storePower(props.power);
    }

    /**
     * Muda o Tipo de Removível do Recipiente de Múltiplos Poderes.
     * @param {number} remov Tipo de Removível
    **/
    const changeRemovable = (remov: number) => {
        let tempMultiPowers: MultiplePowers = props.power;
        tempMultiPowers.removable = remov;
        setActivationType(checkActivation())
        props.storePower(tempMultiPowers);
    }

    /**
     * Altera o Tipo de Ativação.
     * @returns {number} Altera a graduação do tipo de ativação.
    **/
    function checkActivation(): number {
        let tempMultiPowers: MultiplePowers = props.power;
        let tempMod: (Modifier|undefined) = undefined;
        if(containsModifier(tempMultiPowers, 11002)) {
            tempMod = getModifier(tempMultiPowers, 11002);
        }
        if(!(tempMod === undefined)) {
            if(tempMod!.rank === 1) return 1;
            else return 2;
        }
        return 0;
    }

    /**
     * Muda o tipo de ativação do Recipiente de Múltiplos Poderes.
     * @param {any} e e de Evento. Evento do Select para mudança de ativação.
    **/
    const changeActivation = (e: any): void => {
        let tempMultiPowers: MultiplePowers = props.power;
        let actType: number = Number(e.target.value);
        let activation: Modifier;

        let actIndex: number = tempMultiPowers.flats.findIndex(elem => elem.id === 11002);

        if(actIndex === -1) {
            if(actType === 0) return;
            else {
                activation = ModFactory.createActivationModifier(actType);
                tempMultiPowers.flats.push(activation);
            }
        }
        else {
            if(actType === 0) tempMultiPowers.flats.splice(actIndex, 1);
            else tempMultiPowers.flats[actIndex].rank = actType;
        }
        
        props.storePower(tempMultiPowers);
    }

    /**
     * Transforma o Múltiplos Poderes em um modelo racial.
     * @param {boolean} state Se devo ou não ser Inato.
     * @returns 
    **/
    const changeInnate = (state: boolean): void => {
        let tempMultiPowers: MultiplePowers = props.power;
        let innateMod: Modifier;

        let innateIndex: number = tempMultiPowers.flats.findIndex(elem => elem.id === 10022);

        if(innateIndex === -1) {
            if(!state) return;
            else {
                innateMod = ModFactory.createInnate();
                tempMultiPowers.flats.push(innateMod);
            }
        }
        else { tempMultiPowers.flats.splice(innateIndex, 1); }
        
        setInnate(state);
        props.storePower(tempMultiPowers);
    }

    const changeIndestructible = (state: boolean): void => {
        let tempMultiPowers: MultiplePowers = props.power;
        let feature: Modifier;

        let featureIndex: number = tempMultiPowers.flats.findIndex(elem => elem.id === 10013);

        if(featureIndex === -1) {
            if(!state) return;
            else {
                feature = ModFactory.createFeature(1, 'Indestrutível');
                tempMultiPowers.flats.push(feature);
            }
        }
        else { tempMultiPowers.flats.splice(featureIndex, 1); }
        
        setIndestructible(state);
        props.storePower(tempMultiPowers);
    }

    /**
     * Muda o cabeçalho se for Dispositivo ou Forma Alternativo.
     * @returns {ReactElement}
    **/
    function renderHeader(): ReactElement {       
        // Se sou Dispositivo.
        if(effectID === 5043) {
            return <>
            <DeviceHeader 
            isIndestructible= {isIndestructible}
            removableType   = {removableType} 
            changeIndestructible={changeIndestructible}
            changeRemovable = {changeRemovable} 
            />
            </>;
        }

        // Se sou Forma Alternativa.
        if(effectID === 5048) {
            return <>
            <AlternativeFormHeader 
            activationType  = {activationType} 
            changeActivation= {changeActivation} 
            />
            </>
        }

        return <InnateHeader isInnate={isInnate} setInnate={changeInnate} />;
    }

    return(<>
        <header className="grid_span2">
            <TitleHeader power={props.power} storePower={props.storePower} />
        </header>

        <header className="multiple_powers__header">
            <>{renderHeader()}</>
        </header>

        {/** Total Gasto do Poder */}
        <PowerTotal power={props.power} />

        <div className="grid_span2">
            <span className="powerElementInnerTitles">Filtro de Poderes: </span>
        </div>
        <div className="grid_span2">
            <FilterHeader 
            text        = {filterText} 
            placeholder = "Buscar por Nome ou Efeito..."
            changeText  = {setFilterText} 
            />
        </div>

        <section className="grid_span5">
            <AddPowerComponent
            modalTitle  = {"Adicionar Poder"}
            addPower    = {addPower}
            addCopied   = {addCopiedPower}
            addListed   = {addListedPower}
            invalidEffects = {[5043].concat(invalidEffects(character))}
            />
        </section>

        {/** Encapsulador para dar tamanho */}
        <section className="powerList__block">
            {(powerList.length > 0) && <>
            <div className='powerList__block__list'>
                {sortTraitList(powerList).filter(
                    power => (shouldFilter(power.name, filterText) || shouldFilter(findEffectName(power.effectID), filterText))
                ).map(
                    (power: Power) => 
                    <ListedPower
                    key         = {power.id}
                    power       = {power}
                    onChange    = {storePower}
                    onDelete    = {deletePower}
                    />
                )}
                
                <FilterCountView powerList={powerList} filterText={filterText} />
            </div>
            </>}
        </section>
    </>);
}