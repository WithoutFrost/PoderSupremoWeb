import { useEffect, useState } from "react";
import { useDisplayContext } from "../../../../Components/Context/CharacterDisplayProvider";
import Character from "../../../../Types/Character";
import { updateExtraSheetsPowerLevel } from "../../../../Utils/CharacterTreatment/UpdateCharacter";
import { _PortControl } from "../../../../Utils/IDGenerator";
import RankField from "../Components/RankField/RankField";

import './style.css';

interface charProps {
    character?: Character,
    onChange: any
}

export default function ConfigurationSection(props: charProps) {
    const { character } = useDisplayContext();
    const [playerName, setPlayer] = useState<string>(character.playerName);
    const [powerLevel, setLevel] = useState<number>(character.powerLevel);
    const [pointsPerLevel, setPoints] = useState<number>(character.pointsPerLevel);
    const [charType, setCharType] = useState<number>(character.isPC ? 0 : 1);
    const [isPC, setIsPC] = useState<boolean>(character.isPC);

    useEffect(() => {
        setPlayer(character.playerName);
        setLevel(character.powerLevel);
        setPoints(character.pointsPerLevel);
        setCharType(character.isPC ? 0 : 1);
        setIsPC(character.isPC);
        if(character.isPC) setCharType(0);
        else setCharType(1);
    }, [character]);


    /**
     * Muda o nome do jogador do personagem.
     * @param {any} e - e de Evento. Input de Texto.
    */
    const changePlayer = (e: any) => {
        let player = e.target.value;
        setPlayer(player);
        props.onChange({
            playerName: player, 
            powerLevel: powerLevel,
            pointsPerLevel: pointsPerLevel, 
            isPC: isPC
        });
    }

    /**
     * Muda o Nível de Poder do Personagem
     * @param {number} val - Novo Nível de Poder.
    */
    const changePowerLevel = (val: number) => {
        updateExtraSheetsPowerLevel(character, val);
        _PortControl.latestPowerLevel = val;
        props.onChange({
            playerName: playerName, 
            powerLevel: val,
            pointsPerLevel: pointsPerLevel, 
            isPC: isPC
        });
    }

    /**
     * Troca os pontos de poder base para fazer a ficha de 
     * personagem.
     * @param {number} val - Nova pontuação base de Nível de Poder.
    */
    const changeCharacterPoints = (val: number) => {
        setPoints(val);
        props.onChange({
            playerName: playerName, 
            powerLevel: powerLevel,
            pointsPerLevel: val, 
            isPC: isPC
        });
    }

    /**
     * Muda o Status da ficha, de Personagem de Mestre ou de Jogador.
     * @param {boolean} pcChange - Se é ou não é.
    */
    const changeCharacterType = (pcChange: number) => {
        let typeChange: boolean = (pcChange === 0) ? true : false;

        // Caso é True, salvo PJ com o último NP. Do contrário, só salvo.
        if(typeChange) {
            props.onChange({
                playerName: playerName, 
                powerLevel: _PortControl.latestPowerLevel, 
                pointsPerLevel: pointsPerLevel, 
                isPC: typeChange
            });
        }
        
        else {
            // Se vou ser PdM, armazeno o último NP que tinha.
            props.onChange({
                playerName: playerName, 
                powerLevel: powerLevel, 
                pointsPerLevel: pointsPerLevel, 
                isPC: typeChange
            });
        }
    }

    return(<>
        <div id="configuration-section">
            <div><strong>Nome do Jogador</strong>: </div>
            <div className={"config-Field"}>
                <input 
                type    = {"text"}
                value   = {playerName} 
                onChange= {changePlayer}
                placeholder= "Digite nome aqui..."
                />
            </div>

            <div><strong>Tipo de Personagem</strong>: </div>
            <div>
                <select value={charType} onChange={(e: any) => changeCharacterType(Number(e.target.value))} >
                    <option value={0}>Criar PJ / Com Limites</option>
                    <option value={1}>Criar PdM / Sem Limites</option>
                </select>
            </div>

            {isPC && <>
                <div><strong>Nível de Poder</strong>: </div>
                <div className={"config-Field"}>
                    <RankField 
                    min     = {1} 
                    max     = {Number.POSITIVE_INFINITY} 
                    rank    = {powerLevel} 
                    onChange= {changePowerLevel} 
                    />
                </div>

                <div><strong>Pontos por Nível</strong>: </div>
                <div className={"config-Field"}>
                    <RankField 
                    min     = {1}
                    max     = {Number.POSITIVE_INFINITY}
                    rank    = {pointsPerLevel}
                    onChange= {changeCharacterPoints}
                    />
                </div>
            </>}        
        </div>
    </>);
}