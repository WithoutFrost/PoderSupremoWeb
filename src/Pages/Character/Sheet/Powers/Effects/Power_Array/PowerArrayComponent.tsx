
import React, { useState } from "react";
import * as PowersManagement from "../../../../../../Utils/PowerListManagment";
import * as ModFactory from "../../../../../../Utils/Builders-Factories/ModifiersFactory";
import { Power, PowerArray, } from "../../../../../../Types/CharactersTraits/Power";
import { findBiggest } from "../../../../../../Utils/TraitRendering/PowerRendering";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import AddPowerComponent from "../../Components/AddPowerComponent";
import { nameClamping, shouldFilter } from "../../../../../../Utils/StringUtils";
import FilterHeader from "../../../../../../Components/Filter_Field/FilterHeader";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import ListedPower from "../../Components/Listed_Power/ListedPower";
import FilterCountView from "../Components/FilterCountView";
import { PowerTotal } from "../../View/PowerTotal";
import TitleHeader from "../../View/Headers/Components/TitleHeader";
import { containsModifier, findEffectName } from "../../../../../../Utils/FindInCharacter/FindPower";
import ReactTooltip from "react-tooltip";
import { modifiersTreatment } from "../../../../../../Utils/CharacterTreatment/ModifierTreatment";
import './style.css';
import { powerPointSpent } from "../../../../../../Utils/TraitRendering/PowerPoints";
import { invalidEffects } from "../../../../../../Utils/FindInCharacter/FindErrors";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";

interface Props {
    power: PowerArray;
    storePower: any;
    onDelete: any;
}

export default function PowerArrayComponent(props: Props) {
    const { character } = useDisplayContext();
    const [basePower, setBasePower] = useState<(Power | undefined)>(findBiggest(props.power));
    const [powerList, setPowerList] = useState<Power[]>(props.power.alternateEffects);
    const [removableType, setRemovableType] = useState<number>(props.power.removable);
    const [filterText, setFilterText] = useState<string>("");

    /**
     * Adiciona poder ao Arranjo.
     * @param {number} effectID ID do Efeito.
    **/
    const addPower = (effectID: number): void => {
        let tempArray: PowerArray = props.power;
        let tempPowers: Power[] = powerList;
        
        let power: (Power|undefined) = PowersManagement.addEffect(tempPowers, effectID, tempArray.name);
        power.isAlternateEffect = true;
        // Se for Permanente, vira sustentado
        if(power.durationID === 5) {
            let sustained: Modifier = ModFactory.createSustained();
            power.extras.push(sustained);
            modifiersTreatment(power, sustained);
        }

        setBasePower(findBiggest(tempArray));
        turnOffPowers();
        power.isActive = true;
        // setPowerList([...tempPowers]);
        props.storePower(tempArray);
    }

    /**
     * Adiciona Poder pronto ao Arranjo.
     * @param {number} powerID ID do Poder.
    **/
    const addListedPower = (powerID: number) => {       
        let tempArray: PowerArray = props.power;
        let tempPowers: Power[] = powerList;
        
        let power: (Power|undefined) = PowersManagement.addPower(tempPowers, powerID, tempArray.name);
        power.isAlternateEffect = true;
        if(character.isMinion || character.isMorph) { 
            power.removable = 0; 
            if(containsModifier(power, 11021)) {
                let index: number = power.flats.findIndex(elem => elem.id === 11021);
                if(index !== -1) { power.flats.splice(index, 1); }
            }
        }
        
        // Se for Permanente, vira sustentado
        let sustained: Modifier = ModFactory.createSustained();
        if(power.durationID === 5) {
            power.extras.push(sustained);
            modifiersTreatment(power, sustained);
        }

        setBasePower(findBiggest(tempArray));
        turnOffPowers();
        power.isActive = true;
        // setPowerList([...tempPowers]);
        props.storePower(tempArray);
    }

    /**
     * Adiciona Poder Copiado, encontrado nos atributos globais.
    **/
    const addCopiedPower = (): void => {
        let isInvalid: boolean = (GlobalVars._CopiedPower) ? GlobalVars._CopiedPower.effectID === 5042 : false;
        
        let tempArray: PowerArray = props.power;
        
        let power: Power = PowersManagement.addCopiedPower(tempArray.alternateEffects, isInvalid, props.power.name);
        power.isAlternateEffect = true;
        if(character.isMinion || character.isMorph) { 
            power.removable = 0; 
            if(containsModifier(power, 11021)) {
                let index: number = power.flats.findIndex(elem => elem.id === 11021);
                if(index !== -1) { power.flats.splice(index, 1); }
            }
        }
        
        // Se for Permanente, vira sustentado
        let sustained: Modifier = ModFactory.createSustained();
        if(power.durationID === 5) {
            power.extras.push(sustained);
            modifiersTreatment(power, sustained);
        }

        // Inicio com ele desligado
        setBasePower(findBiggest(tempArray));
        turnOffPowers();
        power.isActive = true;
        // setPowerList([...powerList]);
        
        props.storePower(tempArray);
    }

    /**
     * Armazena alterações a um poder do Arranjo.
     * @param {Power} power Poder Alterado.
    **/
    const storePower = (power: Power) => {
        // setPowerList([...powerList]);
        let tempArray: PowerArray = props.power;
        
        let tempPowers: Power[] = powerList;
        let index: number = tempPowers.findIndex(elem => elem.id === power.id);
        tempPowers[index] = power;
        turnOffPowers();
        power.isActive = true;
        // setPowerList([...tempPowers]);
        setBasePower(findBiggest(tempArray));
        
        props.storePower(tempArray);
    }

    /**
     * Remove Poder do Arranjo.
     * @param {number} powerID ID do Poder a ser deletado.
    **/
    const deletePower = (powerID: number) => {
        let tempArray: PowerArray = props.power;
        PowersManagement.deletePower(tempArray.alternateEffects, powerID, () => {
            // setPowerList([...tempArray.alternateEffects]);
            props.storePower(tempArray);
        });
        props.storePower(tempArray);
        setBasePower(findBiggest(tempArray));
    }

    /**
     * Define poder selecionado como um poder dinâmico.
     * @param {number} powerID Define poder selecionado como um efeito dinâmico.
    **/
    function setDynamic(powerID: number) {
        let index: number;
        let tempArray: PowerArray = props.power;
        
        index = tempArray.alternateEffects.findIndex(elem => elem.id === powerID);
        let tempPower: Power = tempArray.alternateEffects[index];
        tempPower.isDynamicEffect = !(tempPower.isDynamicEffect);
        
        storePower(tempPower);
    }

    /**
     * Define poder selecionado como poder Ativo.
     * @param {number} powerID ID do poder.
    **/
    function setActiveArrayPower(powerID: number){
        let tempAltEffects: Power[] = props.power.alternateEffects;
        for(let power of tempAltEffects) {
            if(power.id !== powerID) power.isActive = false;
            else power.isActive = true;
        }
        let tempArray: PowerArray = props.power;
        tempArray.alternateEffects = tempAltEffects;
        
        props.storePower(tempArray);
    }

    /**
     * Muda o tipo de Removível do Arranjo.
     * @param {any} e e de Evento. Evento Select.. 
    **/
    const changeRemovable = (e: any) => {
        let tempArray: PowerArray = props.power;
        let _removableValue = Number(e.target.value);
        tempArray.removable = _removableValue;

        setRemovableType(_removableValue);
        
        props.storePower(tempArray);
    }

    const turnOffPowers = (): void => {
        let tempAltEffects: Power[] = props.power.alternateEffects;
        for(let power of tempAltEffects) power.isActive = false;
        let tempArray: PowerArray = props.power;
        tempArray.alternateEffects = tempAltEffects;
        
        props.storePower(tempArray);
    }

    return(<>
        <header className="grid_span2">
            <TitleHeader power={props.power} storePower={props.storePower} />
        </header>

        {/** Select para alterar o tipo de Removível */}
        <header className="array_removable">
            <span>Removível?</span> 
            <br/>
            <select 
            className="power__select"
            disabled={character.isMinion || character.isMorph}
            value   ={removableType} 
            onChange={changeRemovable} 
            >
                <option value={0}>Não removível</option>
                <option value={1}>Difícil de Remover</option>
                <option value={2}>Fácil de Remover</option>
            </select>
        </header>
        <div> <PowerTotal power={props.power} /> </div>

        {/** Poder Base do Arranjo */}
        <div className="array_base_power grid_span2">
            <span className="powerElementInnerTitles">Poder Base</span>: {" "}
            {(basePower === undefined) ? <>Adicione um poder...</>
            : <> 
            <span data-tip={basePower.name} data-class={'def_toolTipText'} >
                {nameClamping(basePower.name)}
            </span> 
            {" "} ({powerPointSpent(basePower)} pontos)</>}
        </div>
        <div className="grid_span2">
            <FilterHeader 
            text        = {filterText} 
            placeholder = "Buscar por Nome ou Efeito..."
            changeText  = {setFilterText} 
            />
        </div>
        <button className="array_comp__off_button" onClick={turnOffPowers}>
            Desligar Todos
        </button>

        {/** Cobrindo buraco no Grid */}
        <div />

        <section className="grid_span5">
            <AddPowerComponent 
            modalTitle  = {"Adicionar Poder"}
            addPower    = {addPower}
            addCopied   = {addCopiedPower}
            addListed   = {addListedPower}
            invalidEffects = {[5042].concat(invalidEffects(character))}
            />
        </section>

        {/** Encapsulador para definir tamanho fixo */}
        <section className="powerList__block">
            <div className={(powerList.length > 0) ? "arrayList__block__list" : ""}>
                {powerList.filter(
                    power => (shouldFilter(power.name, filterText) || shouldFilter(findEffectName(power.effectID), filterText))
                ).map(
                (power: Power) => 
                <React.Fragment key={power.id}>
                    <div>
                        <small><b>Ativo?</b></small>
                        <input 
                        type    = "radio"
                        checked = {power.isActive} 
                        onChange= {() => setActiveArrayPower(power.id)}
                        />
                    </div>
                    <ListedPower
                    power       = {power}
                    activate    = {() => setActiveArrayPower(power.id)}
                    onChange    = {storePower}
                    onDelete    = {deletePower}
                    />
                    <div>
                        {(power.isDynamicEffect) ? <>2 pontos </> : <>1 ponto </>}
                        Dinâmico? 
                        <input 
                        type    = 'checkbox' 
                        checked = {power.isDynamicEffect}
                        onChange= {() => setDynamic(power.id)}
                        />
                    </div>
                </React.Fragment>
                )}

                <footer className="grid_span2">
                    <FilterCountView powerList={powerList} filterText={filterText} />
                </footer>
            </div>
        </section>

        {((powerList.length < 2)) && <div className="grid_span5" />}
        <ReactTooltip />
    </>);
}