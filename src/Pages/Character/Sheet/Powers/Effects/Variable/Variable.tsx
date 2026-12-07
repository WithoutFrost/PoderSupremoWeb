import React, { useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { Modifier } from "../../../../../../Types/CharactersTraits/Modifier";
import { Power, Variable } from "../../../../../../Types/CharactersTraits/Power";
import * as ModFactory from "../../../../../../Utils/Builders-Factories/ModifiersFactory";
import * as PowersManagement from "../../../../../../Utils/PowerListManagment";
import { modifierTreatment } from "../../../../../../Utils/CharacterTreatment/ModifierTreatment";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import { _NotificationStyle } from "../../../../../../Utils/TraitRendering/NotificationRendering";
import { getBaseRank } from "../../../../../../Utils/TraitRendering/PowerRendering";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import AddPowerComponent from "../../Components/AddPowerComponent";
import ListedPower from "../../Components/Listed_Power/ListedPower";
import VariableLimiter from "./Components/SelfLimiter/VariableLimiter";
import { powerPointSpent } from "../../../../../../Utils/TraitRendering/PowerPoints";
import './style.css';

interface Props {
    power: Variable;
    onChange: any;
}

export default function VariableComponent(props: Props){
    const currPower: Variable = props.power;

    const [descriptor, setDescriptor] = useState<string>(props.power.affectedTrait)
    const [powerList, setList] = useState<Power[]>(props.power.powers);
    const [varPoints, setPoints] = useState<number>(powerList.reduce((total, power) => { return (power.isActive) ? total + powerPointSpent(power) : 0}, 0));

    useEffect(() => {
        setPoints(powerList.reduce((total, power) => {
            return total + ((power.isActive) ? powerPointSpent(power) : 0);
        }, 0));
    }, [powerList]);

    /**
     * Adiciona Efeito ao Variável.
     * @param {number} effectID ID do Efeito a ser adicionado.
    **/
    const addPower = (effectID: number) => {
        let power: Power = PowersManagement.addEffect(currPower.powers, effectID, currPower.name);
        
        // Se for Permanente, vira sustentado
        let sustained: Modifier = ModFactory.createSustained();
        if(power.durationID === 0) {
            power.extras.push(sustained);
            modifierTreatment(power, sustained);
        }
        setList([...currPower.powers]);
        props.onChange(currPower);
    }

    /**
     * Adiciona Poder pronto da lista.
     * @param {number} powerID ID do Poder pronto a ser adicionado.
    **/
    const addListedPower = (powerID: number): void => {
        let power: Power = PowersManagement.addPower(currPower.powers, powerID, currPower.name);
        // Se for Permanente, vira sustentado
        let sustained: Modifier = ModFactory.createSustained();
        if(power.durationID === 0) {
            power.extras.push(sustained);
            modifierTreatment(power, sustained);
        }
        setList([...currPower.powers]);
        props.onChange(currPower);
    }

    /**
     * Adiciona poder Copiado.
    **/
    const addCopiedPower = (): void => {
        let isInvalid: boolean = ((GlobalVars._CopiedPower !== undefined) && [5043, 5038].includes(GlobalVars._CopiedPower.effectID));
        PowersManagement.addCopiedPower(currPower.powers, isInvalid, currPower.name, 'Não pode ter Dispositivos ou Variáveis dentro de um Variável');
        setList([...currPower.powers]);
        props.onChange(currPower);
    }

    /**
     * Armazena Poder Alterado.
     * @param {Power} power Poder Alterado.
    */
    const storePower = (power: Power) => {
        setList([...currPower.powers]);
        props.onChange(currPower);
    }

    /**
     * Remove poder do Variável
     * @param {number} powerID ID do Poder a ser deletado.
    **/
    const deletePower = (powerID: number) => {
        PowersManagement.deletePower(currPower.powers, powerID, () => { 
            setList([...currPower.powers]);
            props.onChange(currPower);
        });

        setList([...currPower.powers]);
        props.onChange(currPower);
    }

    /**
     * Adiciona/Muda o Descritor do Variável.
     * @param {string} _newDescriptor Descritor Auto-Limitante do Variável.
    **/
    const changeDescriptor = (_newDescriptor: string) => {
        let tempPower: Variable = props.power;
        tempPower.affectedTrait = _newDescriptor;
        setDescriptor(_newDescriptor);
        props.onChange(tempPower);
    }

    /**
     * Informa se os poderes estão passando da conta.
     * @returns {boolean}
    **/
    function variableTest(): boolean {
        if(varPoints > (getBaseRank(props.power) * 5)) return true;
        return false;
    }

    /**
     * Ativa ou Desativa Poder do Variável.
     * @param {Power} power Poder a ser ativado.
    **/
    function powerActivation(power: Power) {
        power.isActive = !power.isActive;
        setList([...currPower.powers]);
        props.onChange(currPower);
    }

    return(<>
        <header className="variable__header">
            <VariableLimiter descriptor={descriptor} changeDescriptor={changeDescriptor} />
            {/* <span>|</span> */}
            <span className="variable__allocated"><b>Pontos Alocados:</b> {varPoints}/{getBaseRank(props.power) * 5}</span>
        </header>

        <div className="grid_span5">
            <AddPowerComponent
            modalTitle = {"Adicionar Exemplo de Poder"} 
            addPower = {addPower} 
            addCopied= {addCopiedPower}
            addListed= {addListedPower}
            invalidEffects = {[5043]}
            />
        </div>
        
        {(powerList.length > 0) && 
        <div className="variable-list-grid">
            {sortTraitList(powerList).map(
                (power: Power) => <React.Fragment key={power.id}>
                <div className="txt_center"> 
                    <span>Ativo?</span>
                    <br />
                    <input 
                    type    = {"checkbox"}
                    checked = {power.isActive}
                    onChange= {() => powerActivation(power)}
                    />
                </div>
                <div className={(variableTest()) ? "invalidCell" : ""}>
                    <ListedPower
                    power       = {power}
                    onChange    = {storePower}
                    onDelete    = {deletePower}
                    />
                </div>
                </React.Fragment>
            )}
        </div>}
        
        <ReactTooltip />
    </>);
}