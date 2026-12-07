import { useState, ReactElement, useEffect } from 'react';
import { Ability } from '../../../../../Types/CharactersTraits/Ability';
import { _PortControl } from '../../../../../Utils/IDGenerator';
import RankButton from '../../../../../Components/RankButton';
import ToggleSwitch from '../../../../../Components/Toggle_Switch/ToggleSwitch';
import './style.css'
import ReactTooltip from 'react-tooltip';
import EnhancedAbilityDisplay from './Components/EnhancedAbility';

type abilityProps = {
    ability : Ability,
    enhancedRank?: number,
    onChange: any
}

export default function AbilityComponent(props : abilityProps): ReactElement {
    // const { character } = useDisplayContext();
    
    const [rank, setRank] = useState<number>(props.ability.rank);
    // const [enhancedRank, setEnhancedRank] = useState<number>(props.enhancedRank || 0);
    const [isNull, setIsNull] = useState<boolean>(props.ability.isNull);
    
    /**
     * Atualiza os campos ao ter alteração nos Props.
    */
    useEffect(() => {
        // Valor de Graduação.
        setRank(props.ability.rank);
        // Atualiza se Nulo
        setIsNull(props.ability.isNull);
    }, [props]);

    /**
     * Aumenta ou Diminui graduação em 1.
     * @param {number} value - Incremento ou Decremento de Graduação
     */
    const changeRank = (value: number) => { 
        let newRank: number = rank + value;
        let tempAbility: Ability = props.ability;
        tempAbility.rank = newRank;
        setRank(tempAbility.rank);
        props.onChange(tempAbility);
    }

    /**
     * Altera o valor da graduação de Habilidadde Manualmente.
     * @param {any} e - e de Evento. Input de Número
     */
    const changeRankManual = (e : any) => { 
        let rank: number = Math.floor(Number(e.target.value));
        let tempAbility: Ability = props.ability;
        tempAbility.rank = rank;
        setRank(tempAbility.rank);
        props.onChange(tempAbility);
    }

    /**
     * Altera Habilidade para estar Ausente.
     * @param {boolean} checkedBox - Status da Ausência.
     */
    const changeIsNull = (checkedBox: boolean) => {
        let tempAbility: Ability = props.ability;
        tempAbility.isNull = checkedBox;

        // Se estiver marcado, o valor passa a ser -5, mesmo de Ausente e Desabilitado.
        if(checkedBox) {
            switch(tempAbility.id) {
                default: break;
                case 1001: _PortControl.prevAbilitiesRank.strenght = tempAbility.rank;  break;
                case 1002: _PortControl.prevAbilitiesRank.vigor = tempAbility.rank;     break;
                case 1003: _PortControl.prevAbilitiesRank.agility = tempAbility.rank;   break;
                case 1004: _PortControl.prevAbilitiesRank.dexterity = tempAbility.rank; break;
                case 1005: _PortControl.prevAbilitiesRank.fighting = tempAbility.rank;  break;
                case 1006: _PortControl.prevAbilitiesRank.intelect = tempAbility.rank;  break;
                case 1007: _PortControl.prevAbilitiesRank.awareness = tempAbility.rank; break;
                case 1008: _PortControl.prevAbilitiesRank.presence = tempAbility.rank;  break;
            }
            tempAbility.rank = -5;
        }
        else {
            switch(tempAbility.id) {
                default: break;
                case 1001: tempAbility.rank = _PortControl.prevAbilitiesRank.strenght;  break;
                case 1002: tempAbility.rank = _PortControl.prevAbilitiesRank.vigor;     break;
                case 1003: tempAbility.rank = _PortControl.prevAbilitiesRank.agility;   break;
                case 1004: tempAbility.rank = _PortControl.prevAbilitiesRank.dexterity; break;
                case 1005: tempAbility.rank = _PortControl.prevAbilitiesRank.fighting;  break;
                case 1006: tempAbility.rank = _PortControl.prevAbilitiesRank.intelect;  break;
                case 1007: tempAbility.rank = _PortControl.prevAbilitiesRank.awareness; break;
                case 1008: tempAbility.rank = _PortControl.prevAbilitiesRank.presence;  break;
            }
        }
        setRank(tempAbility.rank);
        setIsNull(tempAbility.isNull);
        props.onChange(tempAbility);
    }

    /**
     * Determina se desabilita o botão de mínimo.
     * @returns {boolean}
     */
    function minCheck(): boolean { return (rank === -5); }

    return (<>
        <section className="ability_field">
            <div 
            className='ability_field__header'
            data-tip={props.ability.description} 
            data-class={'def_toolTipText'} 
            data-html={true} 
            >
                {props.ability.name}
            </div>

            <div style={{gridRow: 'span 2'}}>
                {isNull ? 
                <div className="ability_field--disabled">-</div>
                : 
                <input 
                type     = "number"
                min      = {-5}
                value    = {rank}
                onChange = {changeRankManual}
                />}
            </div>
            
            <div className='ability_field__buttonGrid'> 
                <RankButton isPlus={true} blockTest={isNull} changeUnit={changeRank} />
                <RankButton isPlus={false} blockTest={minCheck()} changeUnit={changeRank} />
            </div>

            <EnhancedAbilityDisplay 
            ability = {props.ability} 
            rank    = {rank}
            />

            <div className={'ability_field__nullBlock'}>
                <small>Ausente?</small>
                <ToggleSwitch isChecked={isNull} changeCheck={changeIsNull} />
            </div>

            <div className='ability_field__pointsBlock'>
                <span className='ability_field__pointsBlock__points'>
                    {rank * 2}
                </span>
                {" "}
                <span>Pontos Gastos</span>  
            </div>
        </section>
        <ReactTooltip />
    </>);
}