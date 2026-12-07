import { useEffect, useState } from "react";
import ReactTooltip from "react-tooltip";
import { useDisplayContext } from "../../../../../../Components/Context/CharacterDisplayProvider";
import { ImprovedCritical } from "../../../../../../Types/CharactersTraits/Advantage";
import ChosenAttacks from "../../../../../../Types/CharactersTraits/ChosenAttacks";
import { PowerEquipment } from "../../../../../../Types/CharactersTraits/Equipment";
import { findEquipmentByRange } from "../../../../../../Utils/FindInCharacter/FindEquipment";
import { findPowersByEffect, findPowersByRange } from "../../../../../../Utils/FindInCharacter/FindPower";
import { sortTraitList } from "../../../../../../Utils/TraitRendering/TraitsRendering";
import CombatAttacksModal from "../../../Components/Attack_Selection/AttackSelectionModal";
import RankField from "../../../Components/RankField/RankField";
import './style.css';

type advantageProps = {
    advantage: ImprovedCritical,
    onChange: any,
    onDelete: any,
}

export default function ImprovedCriticalField(props: advantageProps){
    const { character } = useDisplayContext();

    const [rank, setRank] = useState<number>(props.advantage.rank);
    const [chosenAttacks, setChosenAttacks] = useState<ChosenAttacks>(props.advantage.chosenAttacks);
    const [attackList] = useState<any[]>(FindAllAttacks());

    useEffect(() => {
        setRank(props.advantage.rank);
        setChosenAttacks({...props.advantage.chosenAttacks});
    }, [props.advantage]);

    /**
     * Lista todos efeitos de Ataque para criar lista do Select.
     * @returns {any[]} - Listagem de Todos Efeitos de Ataque.
     */
    function FindAllAttacks(): any[] {
        let attacks: any[] = [];
        attacks.push({id: 0, name: "Desarmado"}, {id: 1, name: "Agarrar"}, 
        {id: 2, name: "Arremesso"});
        attacks = attacks.concat(findPowersByRange(character.powers, 1));
        attacks = attacks.concat(findPowersByRange(character.powers, 2));
        // Arranjo 5042
        attacks = attacks.concat(findPowersByEffect(5042, character.powers));
        attacks = sortTraitList(attacks);

        // Achar Múltiplos Poderes
        // Dispositivo 5043, Efeitos Ligados 5045, 
        // Múltiplos Efeitos 5046, Forma Alternativa 5048.
        attacks = attacks.concat(findPowersByEffect(5043, character.powers));
        attacks = attacks.concat(findPowersByEffect(5045, character.powers));
        attacks = attacks.concat(findPowersByEffect(5046, character.powers));
        attacks = attacks.concat(findPowersByEffect(5048, character.powers));
        // Achar Variáveis
        attacks = attacks.concat(findPowersByEffect(5038, character.powers));

        // Lista de Poderes dos Equipamentos
        let equipList: PowerEquipment[] = [];

        // Equipamento Perto
        equipList = findEquipmentByRange(character.equipment, 1);
        attacks = attacks.concat(equipList.map(equi => equi.power));

        // Equipamento Longe
        equipList = findEquipmentByRange(character.equipment, 2);
        attacks = attacks.concat(equipList.map(equi => equi.power));

        return attacks;
    }

    /**
     * Troca o Ataque Selecionado.
     * @param {any} e - e de Evento. Evento de Select.
     */
    const changeAttack = (chosenList: ChosenAttacks) => {
        let tempAdv: ImprovedCritical = props.advantage;
        tempAdv.chosenAttacks = chosenList;

        let foundAttack: (any|undefined);
        if(chosenList.descriptor.length < 1) {
            foundAttack = attackList.find(elem => elem.id === chosenList.list[0]);
            if(foundAttack === undefined) tempAdv.name = `Crítico Aprimorado`;
            else tempAdv.name = `Crítico Aprimorado: ${foundAttack.name}`;
        }
        else tempAdv.name = `Crítico Aprimorado: ${chosenList.descriptor}`;
        
        setChosenAttacks(tempAdv.chosenAttacks);
        props.onChange(tempAdv);
    }

    /**
     * Altera a graduação do Crítico Aprimorado.
     * @param {number} val - Novo valor de graduação.
     */
    const changeRank = (val: number) => {
        let tempAdv = props.advantage;
        tempAdv.rank = val;
        setRank(val);
        props.onChange(tempAdv);
    }

    /**
     * Encaminha a remoção da Vantagem.
     */
    const deleteModifier = () => { props.onDelete(props.advantage); }

    return(<>
        <div className="feature__block">
            <span 
            data-tip    = {props.advantage.description} 
            data-class  = 'def_toolTipText' 
            data-html   = {true} 
            data-place  = {'bottom'}
            className   = "feature__name" 
            >
                Crítico Aprimorado
            </span>
            <div className="advantages-table__improvedCritical">
                <CombatAttacksModal 
                traitChosen={chosenAttacks} 
                attackList={FindAllAttacks()} 
                onChange={changeAttack}
                />
            </div>
            <div className="advantages-table__improvedCritical">
                <RankField 
                min     = {1} 
                max     = {props.advantage.maxRank} 
                rank    = {rank} 
                onChange= {changeRank} 
                />
            </div>
            <button onClick={deleteModifier} className="dangerButton">X</button>
        </div>
        <ReactTooltip />
    </>);
}
