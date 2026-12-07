import { useEffect, useState } from "react";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { getModifierDescription } from "../../../../../../Utils/FindInCharacter/FindPower";
import showParcial from "../../../../../../Utils/CharacterTreatment/ModifierTreatment";
import { getBaseRank } from "../../../../../../Utils/TraitRendering/PowerRendering";
import RankField from "../../../Components/RankField/RankField";
import ReactTooltip from "react-tooltip";
import ModHeader from "./Components/ModHeader";
import './style.css';

interface Props {
    modifier: Modifier;
    power: Power;
    onStore: any;
    onDelete: any;
}

export default function AreaModifier(props: Props) {
    const [powerRank, setPowerRank] = useState<number>(getBaseRank(props.power));
    const [modRank, setModRank] = useState<number>(props.modifier.rank);
    const [areaType, setAreaType] = useState<string>(props.modifier.traitText);
    const [modParcial, setModParcial] = useState<number>(props.modifier.parcial);
    const modDescription = getModifierDescription(props.modifier.id);

    useEffect(() => {
        let _powerRank: number = getBaseRank(props.power);
        setPowerRank(_powerRank);
        setModRank(props.modifier.rank);
        if(_powerRank - props.modifier.parcial < 0) {
            props.modifier.parcial = _powerRank;
            setModParcial(_powerRank);
        }
        else setModParcial(props.modifier.parcial);
        setAreaType(props.modifier.traitText);
    }, [props]);

    /**
     * Altera a Área do Modificador.
     * @param e - e de Evento. Mudança no Select.
    **/
    const changeArea = (e: any) => {
        let tempMod = props.modifier;
        let _newArea = e.target.value;
        tempMod.traitText = _newArea;

        setAreaType(_newArea);
        props.onStore(tempMod);
    }

    /**
     * Muda graduação do Modificador.
     * @param {number} val - Número novo de graduação.
    **/
    const changeRank = (val: number) => {
        let tempMod = props.modifier;
        tempMod.rank = val;
        setModRank(val);
        props.onStore(tempMod);
    }

    /**
     * Muda a graduação do modificador parcial.
     * @param {number} val - Número novo de parcial.
    **/
    const changePartialRank = (val: number) => {
        let tempMod = props.modifier;
        tempMod.parcial = ((powerRank - val) < 0) ? 0 : (powerRank - val);
        setModParcial(tempMod.parcial);
        props.onStore(tempMod);
    }

    /**
     * Encaminha remoção do Modificador.
    **/
    const deleteModifier = () => { props.onDelete(props.modifier); }

    /** Testa se o Modificador está com área válida.
     * → Caso nenhuma escolhida, marca tudo em vermelho.
     * 
     * @returns {string} - Classe Válida ou inválida.
    **/
    function emptyAreaValidation(): string {
        return (areaType === "") ? "invalidCell" : "";
    }

    /**
     * Testo se a graduação do Poder é a mesma do Modificador Parcial para que eu envie
     * classes diferentes de Parcial, mudando a cor.
     * @returns {boolean} - Se a quantidade de graduações do Parcial é a mesma do Poder.
    **/
    function isPartialPwrRank(): boolean {
        if(modParcial === 0) return true;
        return false;
    }

    return(
        <>
        <div className={`modifier_block ${emptyAreaValidation()}`}>
            <ModHeader modifier={props.modifier} />
            
            <div>
                <RankField 
                min     = {1} 
                max     = {props.modifier.maxRank} 
                rank    = {modRank} 
                onChange= {changeRank} 
                />
            </div>
            <div>
                <select className="area_mod__selection" defaultValue={areaType} onChange={changeArea}>
                    <option value="" disabled={true}>
                        -Área-
                    </option>
                    <option value="Cone">Cone</option>
                    <option value="Cilindro">Cilindro</option>
                    <option value="Explosão">Explosão</option>
                    <option value="Linha">Linha</option>
                    <option value="Moldável">Moldável</option>
                    <option value="Nuvem">Nuvem</option>
                    <option value="Percepção">Percepção</option>
                </select>
            </div>
            <div className={(isPartialPwrRank() ? "mod_block__partial_ranks" : '')}>
                {!(props.modifier.flat && showParcial(props.modifier.id)) && 
                <RankField 
                min     = {0} 
                max     = {powerRank} 
                rank    = {powerRank - modParcial} 
                blockMax= {(powerRank - modParcial) >= powerRank}
                onChange= {changePartialRank} 
                />}
            </div>
            <button onClick={deleteModifier} className="dangerButton">
                X
            </button>
        </div>
        <ReactTooltip />
        </>
    );
}