import { useState } from "react";
import ReactTooltip from "react-tooltip";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { getModifierDescription } from "../../../../../../Utils/FindInCharacter/FindPower";
import ModTypeSnippet from "../Components/ModTypeSnippet";
import ModHeader from "./Components/ModHeader";
import './style.css';

type modProps = {
    modifier: Modifier,
    onStore: any,
    onDelete: any
}

export default function AttackModifier(props: modProps) {
    const [chosenResistance, setResistence] = useState<string>(props.modifier.traitText);
    const modDescription = getModifierDescription(props.modifier.id);

    /**
     * Altera o tipo de resistência.
     * @param {any} e - e de Evento. Mudança no Input de Texto.
    */
    const changeResistance = (e: any): void => {
        let tempMod = props.modifier;
        let _newArea = e.target.value;
        tempMod.traitText = _newArea;

        setResistence(_newArea);
        props.onStore(tempMod);
    }

    /**
     * Encaminha a remoção do Modificador
    */
    const deleteModifier = (): void => { props.onDelete(props.modifier); }

    /** Testa se a defesa de Ataque está vazia.
     * → Caso vazia, marca em vermelho.
     * 
     * @returns {string} - Classe Válida ou inválida.
    */
    function emptyAreaValidation(): string {
        return (chosenResistance === "") ? "invalidCell" : "";
    }

    return(<>
        <div className={`modifier_block ${emptyAreaValidation()}`}>
            <ModHeader modifier={props.modifier} />

            <div className="grid_span2">
                <select defaultValue={chosenResistance} onChange={changeResistance}>
                    <option value="" disabled={true}>
                        -Salvamento-
                    </option>
                    <option value="Esquiva">Esquiva</option>
                    <option value="Aparar">Aparar</option>
                    <option value="Resistência">Resistência</option>
                    <option value="Fortitude">Fortitude</option>
                    <option value="Vontade">Vontade</option>
                </select>
            </div>
            <div />
            <div>
                <button 
                className   = {"dangerButton"}
                data-tip    = {'Deletar Modificador'} 
                data-class  = {'def_toolTipText'} 
                onClick     = {deleteModifier}
                >
                    X
                </button>
            </div>
        </div>
        <ReactTooltip />
    </>);
}