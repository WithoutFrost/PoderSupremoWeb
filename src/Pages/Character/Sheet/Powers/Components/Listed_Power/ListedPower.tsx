import { ReactElement, useEffect, useState } from "react";
import EffectDescriptionModal from "../Effect_Description_Modal/EffectDescriptionModal";
import Modal from "../../../../../../Components/Modals/Modal";
import { EnhancedTrait, MultiplePowers, Power, PowerArray, PowerOptions } from "../../../../../../Types/CharactersTraits/Power";
import TraitError from "../../../../../../Types/CharactersTraits/TraitError";
import { powerErrorTest } from "../../../../../../Utils/FindInCharacter/FindErrors";
import { nameClamping } from "../../../../../../Utils/StringUtils";
import { powerRankDisplay, showRanks, typeOfPower } from "../../../../../../Utils/TraitRendering/PowerRendering";
import PowerModal from "../Power_Modal/PowerModal";
import PowerExtraListing from "./Components/Extras/PowerExtraListing";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import ListedPowerMods from "./Components/ListMods/ListedMod";
import ListErrorsComp from "./Components/ListErrors/ListErrorsComp";
import { powerPointSpent } from "../../../../../../Utils/TraitRendering/PowerPoints";
import './style.css';

interface Props {
    power: Power;
    activate?: (id: number) => void;
    onChange: any;
    onDelete: any;
}

export default function ListedPower(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [localPower, setLocalPower] = useState<Power>(props.power);
    const [activePower, setActivePower] = useState<boolean>(props.power.isActive);
    const [showList, setShowList] = useState<boolean>(true);

    const [errorList, setErrors] = useState<TraitError[]>(powerErrorTest(localPower, character));
    const [hasErrors, setHasErrors] = useState<boolean>(errorList.length > 0);

    useEffect(() => {
        let newErrors: TraitError[] = powerErrorTest(props.power, character);
        setLocalPower(props.power);
        setActivePower(props.power.isActive);
        setErrors([...newErrors]);
        setHasErrors(newErrors.length > 0);
    }, [props]);    

    /**
     * Informa se devo apresentar a lista.
     * @returns {boolean}
    **/
    function doesContainList(): boolean { 
        return (
            (typeOfPower(props.power.effectID) === MultiplePowers 
            && (props.power as MultiplePowers).powers.length > 0) 
            || props.power.alternateEffects.length > 0
            || (typeOfPower(props.power.effectID) === PowerOptions 
            && (props.power as PowerOptions).powerOptions.length > 0) 
            || (typeOfPower(props.power.effectID) === EnhancedTrait 
            && (props.power as EnhancedTrait).enhancedTraits.length > 0) 
        );
    }

    const deletePower = () => { props.onDelete(props.power.id); }

    /**
     * Testa se o Poder está quebrando limites de Nível de Poder.
     * @param {Power} power - Poder a ser testado.
     * @returns {string} - Retorna classe apresentando se poder é válido ou inválido.
    **/
    function listedPowerClass(): string {
        let listedClassName: string = 'listed_power';
        // Se tem erros...
        if(hasErrors) listedClassName += ` lst--invalid`;
        if(!activePower) listedClassName += ` lst--disabled`

        return listedClassName;
    }

    /**
     * O nome que deve ser exibido para o Poder.
     * @returns {string}
    **/
    function powerTitle(): string {
        let ranks: string = (showRanks(localPower)) ? ` ${powerRankDisplay(localPower)}` : '';
        return `${props.power.name} ${ranks}`;
    }

    /**
     * Ativa ou desativa o poder.
    **/
    const activatePower = (): void => {
        let tempPower: Power = localPower;
        tempPower.isActive = !tempPower.isActive;
        for(let alt of tempPower.alternateEffects) { alt.isActive = false; }
        props.onChange(tempPower);
    }

    const activateOnArray = (id: number): void => {
        if(props.activate) props.activate(id);
    }

    return(<>
        <Modal 
        title       = {powerTitle()} 
        closeButton = {true} 
        show        = {showModal} 
        onClose     = {() => setShowModal(false)}
        >
            <PowerModal 
            power     = {props.power} 
            onChange  = {props.onChange}
            onDelete  = {props.onDelete}
            />
        </Modal>
        
        <div className="w_100" onClick={() => activateOnArray(localPower.id)}>
            <div className = {listedPowerClass()} >
                <header>
                    <section>
                        {(localPower.durationID === 3 && !localPower.isAlternateEffect) && 
                        <input 
                        type    = {"checkbox"}
                        checked = {activePower} 
                        onChange= {activatePower}
                        />}

                        <span 
                        className   ={"listed_power__name"}
                        data-tip    ={localPower.name} 
                        >
                            {nameClamping(localPower.name, 35)}
                            {showRanks(localPower) && <>{" "}{powerRankDisplay(localPower)}</>}
                        </span>
                    </section>

                    <button onClick={() => setShowModal(true)}>Editar Poder</button>

                    <span className="listed_power__spent">
                        <b>Pontos:</b> {powerPointSpent(localPower)}
                    </span>

                    <button className={"dangerButton"} onClick={deletePower}>X</button>
                </header>

                <section className="listed_power__name">
                    {showRanks(localPower) ? <>
                    <div className="listed_extras_flaws">
                        <EffectDescriptionModal effectID={props.power.effectID} />
                        <ListedPowerMods list={localPower.flats} type="Fixos" indexType={1} />
                        <ListedPowerMods list={localPower.extras} type="Extras" indexType={2} />
                        <ListedPowerMods list={localPower.flaws} type="Falhas" indexType={3} />
                        {hasErrors && <ListErrorsComp list={errorList} />}
                    </div>
                    </>
                    : <EffectDescriptionModal effectID={props.power.effectID} />}
                    {(doesContainList()) && <>
                        {" "}
                        <small><b>Exibir Lista?</b></small>
                        <input 
                        type    = {"checkbox"}
                        checked = {showList} 
                        onChange= {() => {setShowList(!showList)}}
                        />
                    </>}

                </section>

            </div>
            {showList && <PowerExtraListing power={props.power} />}
        </div>
    </>);
}