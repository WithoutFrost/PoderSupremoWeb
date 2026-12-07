import { useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { Affliction } from "../../../../../../Types/CharactersTraits/Power";
import { containsModifier, getModifierRank } from "../../../../../../Utils/FindInCharacter/FindPower";
import { limitedDegreeLevel, showFirstDegree, showSecondDegree, showThirdDegree } from "../../../../../../Utils/TraitRendering/PowerRendering";
import ConditionDegree from "./Components/ConditionDegree";
import './style.css';

interface Props  { 
    power: Affliction;
    onChange: any;
}

export default function AfflictionComponent(props: Props){
    const [firstDegree, setfirstDegree]= useState<string>(props.power.conditions.firstDegree);
    const [secondDegree, setSecondDegree]= useState<string>(props.power.conditions.secondDegree);
    const [thirdDegree, setThirdDegree] = useState<string>(props.power.conditions.thirdDegree);
    const [resistedBy, setResistedBy] = useState<string>(props.power.resistedBy);
    const [overcomedBy, setOvercomedBy] = useState<string>(props.power.overcomedBy);
    const [allFull, setFull] = useState<boolean>(conditionEmptyValidation())

    useEffect(() => { 
        setfirstDegree(props.power.conditions.firstDegree);
        setSecondDegree(props.power.conditions.secondDegree);
        setThirdDegree(props.power.conditions.thirdDegree);
        setFull(conditionEmptyValidation()); 
    }, [props]);

    const degrees: any[] = [
        { 
            title: '1º Grau', 
            subtitle: 'Primeiro Grau...', 
            conditions: 'Fadigado, Impedido, Prejudicado, Tonto, Transe, ou Vulnerável'
        },
        {
            title: '2º Grau',
            subtitle: 'Segundo grau...',
            conditions: 'Atordoado, Caído, Compelido, Desabilitado, Exausto, Imóvel, ou Indefeso'
        },
        {
            title: '3º Grau',
            subtitle: 'Terceiro grau...',
            conditions: 'Adormecido, Controlado, Desatento, Incapacitado, Paralisado, ou Transformado'
        },
    ];

    /**
     * Muda a defesa usada para resistir a Aflição.
     * @param {string} resistedBy - Nome da Defesa.
    */
    const ChangeResistedBy = (changedResisted: string) => {
        let tempPower: Affliction = props.power;
        tempPower.resistedBy = changedResisted;
        // setResistedBy(tempPower.resistedBy);
        props.onChange(tempPower);
    }

    /**
     * Muda a defesa ou perícias usada para superar a Aflição.
     * @param {string} overcomedBy - Nome da Defesa ou Perícias.
    */
    const ChangeOvercomedBy = (changedOvercomed: string) => {
        let tempPower: Affliction = props.power;
        tempPower.overcomedBy = changedOvercomed;
        // setOvercomedBy(tempPower.overcomedBy);
        props.onChange(tempPower);
    }

    /**
     * Muda a primeira condição e armazena o poder.
     * @param {string} firstDegree - Primeiro grau da Aflição.
    */
    const changeFirstDegree = (firstDegree: string) => {
        let tempPower: Affliction = props.power;
        tempPower.conditions.firstDegree = firstDegree;
        // setFirstDegree(tempPower.conditions.firstDegree);
        props.onChange(tempPower);
    }

    /**
     * Muda a segunda condição e armazena o poder.
     * * @param {string} secondDegree - Primeiro grau da Aflição.
    */
    const changeSecondDegree = (secondDegree: string) => {
        let tempPower: Affliction = props.power;
        tempPower.conditions.secondDegree = secondDegree;
        // setSecondDegree(tempPower.conditions.secondDegree);
        props.onChange(tempPower);
    }

    /**
     * Muda a terceira condição e armazena o poder.
     * * @param {string} thirdDegree - Primeiro grau da Aflição.
    */
    const changeThirdDegree = (thirdDegree: string) => {
        let tempPower: Affliction = props.power;
        tempPower.conditions.thirdDegree = thirdDegree;
        // setThirdDegree(tempPower.conditions.thirdDegree);
        props.onChange(tempPower);
    }

    /**
     * Testo se os campos estão vazios conforme o Grau Limitado e afins.
     * @returns {string}
    */
    function conditionEmptyValidation(): boolean {
        // Não preciso mexer aqui com busca do Condição Variável.

        let isEmptyFirst: boolean = (thirdDegree === "")    && showThirdDegree(props.power);
        let isEmptySecond: boolean = (secondDegree === "")  && showSecondDegree(props.power);
        let isEmptyThird: boolean = (thirdDegree === "")    && showThirdDegree(props.power);

        switch(limitedDegreeLevel(props.power)){
            default: return false;
            case 0: 
                if(isEmptyThird) return true;
                else return false;
            case 1: 
                if(isEmptyFirst) return true;
                else return false;
            case 2: 
                if(isEmptyFirst || isEmptySecond) return true;
                else return false;
            case 3: 
                if(isEmptyFirst || isEmptySecond || isEmptyThird) return true;
                else return false;
        }
    }

    function showConditions(): boolean {
        if(containsModifier(props.power, 500102)) {
            if(getModifierRank(props.power, 500102) === 2) return false;
            return true;
        }
        else return true;
    }

    

    return(<>
        <div className="grid_span2">
            <span 
            className   = {`powerElement__header_field ${(resistedBy) ? '' : 'affli__invalid'}`}
            data-tip    = {`Alvos que são atingidos pela Aflição devem inicialmente fazer teste de salvamento com esta Defesa escolhida.`} 
            data-class  = {"def_toolTipText"}
            >
                <b>RESISTIDO POR...:</b>
            </span>
            <input 
            type        = "text" 
            className   = {`affliction__input ${(resistedBy) ? '' : 'affli__invalid'}`}
            value       = {resistedBy}
            placeholder = "Defesas (Fort, Vont...)"
            onChange    = {(e: any) => setResistedBy(e.target.value)}
            onBlur      = {(e: any) => ChangeResistedBy(e.target.value)}
            data-class  = {'def_toolTipText'}
            data-tip    = {'Adicione uma Defesa para resistir ao efeito (Ex: Esquiva, Fortitude, Vontade, Resistência).'}
            /> 
        </div>

        <div/>
        
        <div className="grid_span2">
            <span 
            className   = {`powerElement__header_field ${(overcomedBy) ? '' : 'affli__invalid'}`}
            data-tip    = {`Alvos que falharam por primeir ou segundo grau no salvamento de resistir a Aflição tem direito a um teste de salvamento da defesa de superação ao final de seu turno.`} 
            data-class  = {"def_toolTipText"}
            >
                <b>SUPERADO POR...:</b>
            </span>
            <input 
            type        = "text" 
            className   = {`affliction__input ${(overcomedBy) ? '' : 'affli__invalid'}`}
            value       = {overcomedBy}
            placeholder = "Defesas, Perícias ou Dano."
            onChange    = {(e: any) => setOvercomedBy(e.target.value)}
            onBlur      = {(e: any) => ChangeOvercomedBy(e.target.value)}
            data-tip    = {'Adicione uma característica para superar o efeito (Ex: Dano, Defesas, Perícias, etc.).'}
            data-class  = {'def_toolTipText'}
            /> 
        </div>

        <div className="grid_span5 text_center">
            <span 
            className   = {`powerElement__header_field ${(allFull) ? 'affli__invalid' : ''}`}
            data-tip={
                `<p>Alvos caem no <b>1º Grau</b> ao falharem por 1 à 5 de diferença contra a CD de Aflição (10 + Grad. da Aflição).
                <p>Alvos caem no <b>2º Grau</b> ao falharem por 6 à 10 de diferença contra a CD de Aflição (10 + Grad. da Aflição).</p>
                <p>Alvos caem no <b>3º Grau</b> ao falharem por 16 ou mais de diferença contra a CD de Aflição (10 + Grad. da Aflição).</p>`
            } 
            data-html   = {true} 
            data-class  = {"def_toolTipText"}
            >
                <b>CONDIÇÕES</b>
            </span>
        </div>

        {showConditions() ? <>
            <ConditionDegree 
            condition   ={firstDegree}
            title       ={degrees[0].title}
            subtitle    ={degrees[0].subtitle}
            conditions  ={degrees[0].conditions}
            changeDegree={changeFirstDegree}
            show        ={showFirstDegree(props.power)}
            />
            <ConditionDegree 
            condition   ={secondDegree}
            title       ={degrees[1].title}
            subtitle    ={degrees[1].subtitle}
            conditions  ={degrees[1].conditions}
            changeDegree={changeSecondDegree}
            show        ={showSecondDegree(props.power)}
            />
            <ConditionDegree 
            condition   ={thirdDegree}
            title       ={degrees[2].title}
            subtitle    ={degrees[2].subtitle}
            conditions  ={degrees[2].conditions}
            changeDegree={changeThirdDegree}
            show        ={showThirdDegree(props.power)}
            />
        </>
        : <>
        <div className="affliction_degree  grid_span5 txt_center">
            <span className="aff__conditions_variable">
                Todas Condições São Variáveis
            </span>
        </div>
        </>}
    </>);
}