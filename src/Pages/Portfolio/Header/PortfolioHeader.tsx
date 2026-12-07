import DuplicateIcon from '../../../Media/Icones/copy-paste-icon.png';
import AddCharIcon from '../../../Media/Icones/char-add.png';
import { useEffect, useState } from "react";
import ErrorPopUp from "./ErrorPopUp";
import Portfolio from "../../../Types/Portfolio";
import Character from "../../../Types/Character";
import PortExtraction from "./Components/Extraction/PortExtraction";
import { getPowerLevel } from "../../../Utils/NPCCalculation";
import CharSelectOpt from "./CharacterOptions";
import PortImport from "./Components/Import/ImportField";
import { nameClamping } from "../../../Utils/StringUtils";
import HeaderImage from "../../../Media/poder-supremo-logo.png";
import { useNavigate } from "react-router-dom";
import ReactTooltip from 'react-tooltip';
import HeaderPowerPoints from './Components/PowerPoints/HeaderPowerPoints';
import { portToJSON } from '../../../Utils/PortManagment';

import { ipcRenderer } from '../../../Utils/WebBridge';

interface portProps {
    portfolio: Portfolio;
    currentChar: Character;
    currentDisplay: Character;
    
    summons: Character[];
    minions: Character[];
    sidekicks: Character[];
    metamorphs: Character[];
    
    addChar: any;
    switchChar: any;
    switchDisplay: any;
    appendImport: any;
    dupChar: any;
    delChar: any;
}

export default function PortfolioHeader(props: portProps) {
    const [port, setPort] = useState<Portfolio>(props.portfolio);
    
    const [currentChar, setCurrChar] = useState<Character>(props.currentChar);
    const [currentDisplay, setDisplay] = useState<Character>(props.currentDisplay);
    
    const [characters, setCharacters] = useState<Character[]>(props.portfolio.characters);
    const [summons, setSummons] = useState<Character[]>(props.summons);
    const [minions, setMinions] = useState<Character[]>(props.minions);
    const [sidekicks, setSidekicks] = useState<Character[]>(props.sidekicks);
    const [metamorphs, setMetamorphs] = useState<Character[]>(props.metamorphs);
    const [secChars, setSecChars] = useState<Character[]>([]);
    
    const [currCharID, setID] = useState<number>(-1);
    const [currCharDisplayID, setDisplayID] = useState<number>(-1);

    let navigation = useNavigate();

    useEffect(() => {
        // Voltar para Home
        ipcRenderer.removeAllListeners('back-home');
        ipcRenderer.on('back-home', (event: any, args: any) => {
            headHome();
        });
    }, []);
    
    useEffect(() => {
        setPort(props.portfolio);

        setCurrChar({...props.currentChar});
        setDisplay(props.currentDisplay);

        setID(props.currentChar.id);
        setDisplayID(props.currentDisplay.id);
        
        setCharacters([...props.portfolio.characters]);
        setSummons([...props.summons]);
        setMinions([...props.minions]);
        setSidekicks([...props.sidekicks]);
        setMetamorphs([...props.metamorphs]);

        setSecChars([...props.minions.concat(props.summons, props.metamorphs, props.sidekicks)]);
    }, [props]);    

    /**
     * Encaminha para adicionar novo Personagem no Portfólio.
    */
    const addCharacter = () => { props.addChar(); }
    
    /**
     * Troca o Personagem
     * @param {any} e - e de Evento. Evento Select.
    */
    const switchChar = (e: any) => {
        let charID: number = Number(e.target.value);
        props.switchChar(charID);
    }

    /**
     * Encaminha a duplicação do Personagem Atual.
    */
    const duplicateChar = () => { props.dupChar(); }

    /**
     * Encaminha para trocar o display de Personagem.
     * @param {any} e - e de Evento. Evento Select;
    */
    const switchDisplay = (e: any) => {
        let charID: number = Number(e.target.value);
        props.switchDisplay(charID);
    }

    /**
     * Encaminha a deleção do personagem atual
    */
    const deleteCharacter = () => { props.delChar(currentChar.id); }

    /**
     * Recebe personagens de outro Portfólio e os adiciona.
     * @param {Character[]} characters - Personagens selecionados
    */
    const updatePort = (characters: Character[]): void => { props.appendImport(characters); }

    /**
     * Retorno para Home
    */
    const headHome = () => {
        let response: string = ipcRenderer.sendSync('HeadHomeCheck', portToJSON(port), `${port.portName}.json`);
        if(response === 'home') navigation("/");
    }

    return(<>
        <header className="portfolio-header">
            <section>
                <img 
                title   = {"Voltar a Home"}
                src     = {HeaderImage} 
                onClick = {headHome} 
                className="home-header-icon" 
                />
            </section>

            <section className="port-characters">
                <select 
                value   = {currCharID} 
                onChange= {switchChar}
                className= {"character-selection"}
                >
                    {characters.map(
                        (elem: Character) => 
                        <option 
                        key     = {elem.id} 
                        value   = {elem.id} 
                        data-tip= {elem.name} 
                        data-class= {'def_toolTipText'} 
                        >
                            {nameClamping(elem.name, 35)}
                            {" "}- NP {getPowerLevel(elem)}
                            {" "}({(elem.isPC) ? 'PJ' : 'PdM'})
                        </option>
                    )}
                </select>

                <section className="character-buttons-select">
                    <div data-tip="Adicionar Personagem" data-class={'def_toolTipText'} >
                        <img src={AddCharIcon} className="listed_char__options" onClick={addCharacter} />
                    </div>

                    <div data-tip="Duplicar ficha" data-class={'def_toolTipText'} >
                        <img src={DuplicateIcon} className="listed_char__options" onClick={duplicateChar} />
                    </div>

                    {characters.length > 1 && 
                    <button 
                    data-tip    = {"Deletar Personagem"} 
                    data-class  = {'def_toolTipText'} 
                    onClick     = {deleteCharacter} 
                    className   = {'listed_char__options'}
                    >
                        X
                    </button>}
                </section>

                {/** Personagens Secundários */}
                {(secChars.length > 0) && 
                <select 
                data-tip    = {"Personagem Atual"}
                data-class  = {'def_toolTipText'}
                value       = {currCharDisplayID}
                onChange    = {switchDisplay}
                className   = {"second-char-selection grid_span2"}
                >
                    {[currentChar].map(
                        (elem: Character) => 
                        <option 
                        key     = {elem.id} 
                        value   = {elem.id} 
                        data-tip= {elem.name} 
                        data-class={'def_toolTipText'} 
                        >
                            {nameClamping(elem.name, 50)}
                            {" "}- NP {getPowerLevel(elem)}
                        </option>)}
                    
                    {minions.length > 0 && <CharSelectOpt 
                    label={"Capangas"} list={minions}/>}

                    {summons.length > 0 && <CharSelectOpt 
                    label={"Invocações"} list={summons}/>}

                    {sidekicks.length > 0 && <CharSelectOpt 
                    label={"Parceiros"} list={sidekicks} />}

                    {metamorphs.length > 0 && <CharSelectOpt label={"Metamorfoses"}
                    list={metamorphs} />}
                </select>}
            </section>

            <HeaderPowerPoints currentDisplay={currentDisplay} />

            <section className="port-character-errors">
                <ErrorPopUp portfolio={port} />
            </section>

            <section className="port-options">
                <PortExtraction port={port} />
                <PortImport updatePort={updatePort} />
            </section>
        </header>
        <ReactTooltip />
    </>);
}