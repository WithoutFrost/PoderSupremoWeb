import React, { ReactElement, useEffect, useState } from "react";
import { Power, StrengthEffect } from "../../../../../../Types/CharactersTraits/Power";
import { getEnhancedAbilityByID } from "../../../../../../Utils/FindInCharacter/FindTrait";
import { GlobalVars } from "../../../../../../Utils/SystemControl";
import { _NotificationHub } from "../../../../../../Utils/TraitRendering/NotificationRendering";
import { typeOfPower } from "../../../../../../Utils/TraitRendering/PowerRendering";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import AddPowerComponent from "../AddPowerComponent";
import ListedPower from "../Listed_Power/ListedPower";
import ReactTooltip from "react-tooltip";
import { _PowersManagement } from "../../../../../../Utils/PowerListManagment";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import './style.css';
import { alternatePowerPointsMax, powerPointSpent } from "../../../../../../Utils/TraitRendering/PowerPoints";

interface Props {
    power: Power;
    onChange: any;
}

export default function ExtraEffortComponent(props: Props): ReactElement {
    const { character } = useDisplayContext();

    const localPower: Power = props.power;
    const maxPointSpent: number = alternatePowerPointsMax(props.power, character);
    const [powerList, setList] = useState<Power[]>(props.power.extraEfforts);

    useEffect(() => { setList([...props.power.extraEfforts]); }, [props]);

    /**
     * Adiciona Poder aos Efeitos Alternativos.
     * @param {number} effectID ID do Efeito a ser Adicionado.
    */
    const addPower = (effectID: number) => {
        let power: Power = _PowersManagement.addEffect(props.power.extraEfforts, effectID, `Esforços Extras de ${localPower.name}`);
        power.isAlternateEffect = true;
        
        setList([...props.power.extraEfforts]);
        props.onChange(localPower);
    }

    /**
     * Adiciona Poder pronto da lista de poderes.
     * @param {number} powerID Adiciona Poder com ID da lista.
    */
    const addListedPower = (powerID: number) => {
        let power: Power = _PowersManagement.addPower(props.power.extraEfforts, powerID, `Esforços Extras de ${localPower.name}`);
        power.isAlternateEffect = true;
        
        setList([...props.power.extraEfforts]);
        props.onChange(localPower);     
    }

    /**
     * Adiciona poder copiado.
    */
    const addCopiedPower = () => {
        let isInvalid: boolean = (GlobalVars._CopiedPower !== undefined) && ([5043, 5042].includes(GlobalVars._CopiedPower.effectID));
        let power: Power = _PowersManagement.addCopiedPower(
            props.power.extraEfforts, 
            isInvalid, 
            `Esforços Extras de ${localPower.name}`, 
            'Não é possível adicionar Dispositivos e Arranjos como Efeitos Alternativos.'
        );
        power.isAlternateEffect = true;
        power.isActive = false;power.isActive = false;

        setList([...props.power.extraEfforts]);
        props.onChange(localPower);
    }

    /**
     * Armazena alterações ao poder.
     * @param {Power} power Poder a ser alterado na estrutura.
    */
    const storePower = (power: Power) => { 
        props.onChange(localPower); 
        setList([...props.power.extraEfforts]);
    }

    /**
     * Deleta poder removido.
     * @param {number} powerID ID do Poder a ser removido da estrutura.
    */
    const deletePower = (powerID: number) => {
        _PowersManagement.deletePower(props.power.extraEfforts, powerID, () => { 
            props.onChange(localPower); 
            setList([...props.power.extraEfforts]);
        });
        setList([...props.power.extraEfforts]);
        props.onChange(localPower); 
    }

    /**
     * Confere se a pontuação está de acordo.
     * @param {Power} power Poder a ser realizado o teste.
     * @returns {string} A classe de exibição do item. Inválido, caso dê erro.
    */
    function brokeLimit(power: Power): boolean {
        let strengthAsPoints: number = 0;
        if(typeOfPower(props.power.effectID) === StrengthEffect) {
            strengthAsPoints = getEnhancedAbilityByID(1001, character) * 2;
            if(powerPointSpent(power) > strengthAsPoints) return true;
            return false;
        }
        if(powerPointSpent(power) > maxPointSpent) return true;
        return false;
    }

    if(props.power.isAlternateEffect) { return <></>; }
    else return(<>
        <div className="extraEffort__container">
            <div className="power_element__sectionTitles">
                <b>Máximo de Pontos:</b> {(maxPointSpent > -1) ? <>{maxPointSpent}</> : <>0</>}
            </div>
    
            <p className="text_center">Use esta página para simular poderes alternativos como esforço extras.</p>

            <AddPowerComponent 
            modalTitle= "Adicionar Esforço Extra" 
            addPower  = {addPower} 
            addCopied = {addCopiedPower}
            addListed = {addListedPower}
            invalidEffects={[5043, 5042]} 
            />

            <div className={'extraEffort-listed-grid'}>
                {sortTraitList(powerList).map(
                    (elem: Power) => <React.Fragment key={elem.id}>
                    <div 
                    className ={`extraEffort${brokeLimit(elem) ? '--invalid' : ''}`}
                    data-tip  ={brokeLimit(elem) 
                        ? 'O poder está passando o máximo de pontos' : ''} 
                    data-class={"def_toolTipText"}
                    >
                        <p>
                            {brokeLimit(elem) ? 'O poder está passando o máximo de pontos' : ''}
                        </p>
                        <ListedPower
                        power     = {elem}
                        onChange  = {storePower}
                        onDelete  = {deletePower}
                        />
                    </div>
                    </React.Fragment>
                )}
            </div>
        </div>
        <ReactTooltip />
    </>);
}