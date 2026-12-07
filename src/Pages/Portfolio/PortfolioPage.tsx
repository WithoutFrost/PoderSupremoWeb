import { ReactElement, useEffect, useRef, useState } from "react";
import Character from "../../Types/Character";
import CharacterPage from "../Character/CharacterPage";
import Portfolio from "../../Types/Portfolio";
import { findMetamorphs, findSummons } from "../../Utils/FindInCharacter/FindPower";
import { getAllMinionsSidekicks } from "../../Utils/FindInCharacter/FindTrait";
import { IDSeed, _PortControl } from "../../Utils/IDGenerator";
import { setStandardEquipment } from "../../Database/Equipments";
import { useLocation } from "react-router";
import { portToJSON } from "../../Utils/PortManagment";
import PortfolioHeader from "./Header/PortfolioHeader";
import { nameClamping } from "../../Utils/StringUtils";
import { toast } from 'react-toastify';
import { genericInfo, restoredItemNotification, _NotificationHub, _NotificationStyle } from "../../Utils/TraitRendering/NotificationRendering";
import OrganizePortfolio from "./OrganizePort/OrganizePortPage";
import { updateMinionSidekick, updateMorphs, updateSummons } from "../../Utils/CharacterTreatment/UpdateCharacter";
import * as CopyFactory from "../../Utils/Builders-Factories/CopyFactory";
import * as CharacterBuilder from "../../Utils/Builders-Factories/CharacterBuilder";
import * as Electron from '../../Utils/ElectronFunctions';
import './style.css';

import { ipcRenderer } from '../../Utils/WebBridge';

export default function PortfolioPage(): ReactElement {
    const portEntry = useLocation();
    const portState: any = portEntry.state;

    const [port, setPort] = useState<Portfolio>(setStartPort());
    const [currentChar, setCharacter] = useState<Character>(port.characters[0]);
    const [currentDisplay, setDisplay] = useState<Character>(port.characters[0]);
    
    const [characters, setCharacters] = useState<Character[]>(port.characters);
    const [summons, setSummons] = useState<Character[]>(findSummons(currentChar));
    const [minions, setMinions] = useState<Character[]>(
        getAllMinionsSidekicks(currentChar, true));
    const [sidekicks, setSidekicks] = useState<Character[]>(
        getAllMinionsSidekicks(currentChar, false));
    const [metamorphs, setMetamorphs] = useState<Character[]>(findMetamorphs(currentChar));

    const [hasPortChanged, setPortChanged] = useState<boolean>(true);
    const firstUpdate = useRef(true);


    /**
     * Com UseEffect [], faço carregamento dos dados no momento que o componente é montado.
     * • Carrego os Equipamentos Padrões e Poderes Padrões.
     * • Pergunto de onde veio o Portfólio.
    **/
    useEffect((): void => {

        setStandardEquipment();

        if(portState === null) { return; }
        else if(portState.fromQuiz) {
            let portQuiz: Portfolio = portState.port;
            setPort({...portQuiz, characters: [...portQuiz.characters]});
            setCharacters([...portQuiz.characters]);
            setCharacter({...portQuiz.characters[0]});
            setDisplay({...portQuiz.characters[0]});
            setPortChanged(false);
        }
        else if(portState.fromLoad) {
            let portImport: Portfolio = portState.port;
            setPort({...portImport, characters: [...portImport.characters]});
            setCharacters([...portImport.characters]);
            setCharacter({...portImport.characters[0]});
            setDisplay({...portImport.characters[0]});
            setPortChanged(false);
        }
        else if(portState.fromStart && !portState.fromLoad) {
            let portImport: Portfolio = portState.port;
            setPort({...portImport, characters: [...portImport.characters]});
            setCharacters([...portImport.characters]);
            setCharacter({...portImport.characters[0]});
            setDisplay({...portImport.characters[0]});
            setPortChanged(true);
        }
        else setPortChanged(true);

        // Recebe mensagem para novo Personagem
        ipcRenderer.on('make-new-character', (event: any, args: any) => {
            makeNewCharacter();
        });

        // Notifica que o arquivo foi salvo.
        ipcRenderer.on('notify-saveSuccess', (event: any, args: any) => {
            notifySavedFile();
        });
        
        // Habilita itens do Menu
        ipcRenderer.invoke('enable-port-MenuItens');

        // Avisa o ipcMain que começamos e informa o qual o título do Portfólio.
        ipcRenderer.invoke('rename-title', port.portName);
    }, []);

    /**
     * Quando há mudanças no Portfólio, reativo meus Triggers.
    **/
    useEffect(() => {

        ipcRenderer.invoke('enable-port-MenuItens');
        // Desliga os botões de salvar para evitar repetição do listener.
        Electron.portSaveTriggersDisable();

        if (firstUpdate.current && ((portEntry.state as any)?.fromQuiz || (portEntry.state as any)?.fromLoad)) {
            firstUpdate.current = false;
            return;
        }

        // Ctrl + S
        ipcRenderer.on('trigger-saveFast-port', (event: any, args: any) => {
            ipcRenderer.sendSync('SavePortfolioFast', portToJSON(port), `${port.portName}.json`);
        });

        // Ctrl + Shift + S
        ipcRenderer.on('trigger-saveAs-port', (event: any, args: any) => {
            ipcRenderer.sendSync('SavePortfolioAs', portToJSON(port), `${port.portName}.json`);
        });

        // Depois de um SaveAs, recebo de volta um nome para o Portfólio.
        ipcRenderer.on('rename-port', (event: any, args: string) => {
            renamePort(args);
        });

        // Recebe mensagem para novo Personagem
        ipcRenderer.on('duplicate-character', (event: any, args: any) => {
            duplicateCharacter();
        });

        if(!hasPortChanged) setPortChanged(true);

        /**
         * Aviso o ipcMain que alterei o Portfólio.
         * Envio o portfólio como string para comparações quando tentar fechar 
         * a janela e informar que tem coisa a ser feita.
         * PortName para evitar de ficar anexando asteríscos.
        **/
        if(hasPortChanged) {
            ipcRenderer.invoke('warn-port-changes', portToJSON(port), port.portName);
        }

        // 1.9.7: Vou fechar o programa mas quero salvar.
        // ipcRenderer.on('will-close', (event: any, args: any) => {
        //     ipcRenderer.sendSync('will-close-non-save', portToJSON(port), `${port.portName}.json`);
        // });
    }, [port]);

    /**
     * Reagindo ao alterar a lista de personagens ou o personagem atual.
     * Atualizamos quais as invocações e etc.
    **/
    useEffect((): void => {

        setSummons(findSummons(currentChar));
        setMinions(getAllMinionsSidekicks(currentChar, true));
        setSidekicks(getAllMinionsSidekicks(currentChar, false));
        setMetamorphs(findMetamorphs(currentChar));

        _PortControl.currentPowerLevel = currentChar.powerLevel;
        _PortControl.currentPointsPerLevel = currentChar.pointsPerLevel;
        _PortControl.currentIsPC = currentChar.isPC;
        _PortControl.portLength = port.characters.length;
        
    }, [currentChar, characters]);

    /**
     * Defino o portfólio inicial da página.
     * @returns {Portfolio}
    **/
    function setStartPort(): Portfolio {
        // Sem state, retorna portfólio
        if(portState === null) return new Portfolio();
        else {
            // Tenho state e não é indefinido, retorna o Port.
            if((portState.port as { from: Portfolio }) !== undefined) {
                return portState.port;
            }
            return new Portfolio;
        }
    }


    /**
     * Renomeio o portfólio após 'salvar como' com o nome armazenado.
     * 29/05: Está funcionando perfeitamente.
    **/
    function renamePort(renamedPort: string): void {
        port.portName = renamedPort;
    }

    /**
     * Ao concluir de salvar arquivo, aviso que foi salvo.
    **/
    function notifySavedFile(): void {
        // Notificação
        toast.success('Arquivo salvo com sucesso', 
        {
            position: "bottom-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationStyle
        });
    }

    /**
     * Atualiza personagem na listagem.
     * Há grandes possibilidades dessas funções serem redundantes.
     * @param {Character} upChar - Personagem Alterado
    **/
    const updatePort = (upChar: Character) => {
        let listIndex: number = findInList(upChar.id);
        let index: number = -1;
        let tempPort: Portfolio = port;

        switch(listIndex) {
            default: break;
            case 0: 
                let tempChars = tempPort.characters;
                index = tempPort.characters.findIndex(elem => elem.id === upChar.id);
                tempChars[index] = {...upChar};
                setCharacter({...upChar});
            break;
            case 1: 
                let tempSummons: Character[] = updateSummons(currentChar, upChar);
                setSummons([...tempSummons]);
            break;
            case 2:
                let tempMinions: Character[] = updateMinionSidekick(currentChar, upChar, true);
                setMinions([...tempMinions]);
            break;
            case 3:
                let tempSidekicks: Character[] = updateMinionSidekick(currentChar, upChar, false);
                setSidekicks([...tempSidekicks]);
            break;
            case 4:
                let tempMorphs: Character[] = updateMorphs(currentChar, upChar);
                setMetamorphs([...tempMorphs]);
            break;
        }

        setDisplay({...upChar});
        setCharacters([...tempPort.characters]);
        setPort({...tempPort});
    }

    /**
     * Encontra o personagem nas listas de personagens (Personagens, Invocações, etc.)
     * e informa o index referente a qual lista se encontra.
     * @param {number} charID - ID do Personagem
     * @returns {number} - Index da lista que contém o personagem.
    **/
    function findInList(charID: number): number {
        let index: number = characters.findIndex(elem => elem.id === charID);
        if(index !== -1) return 0;
        index = summons.findIndex(elem => elem.id === charID);
        if(index !== -1) return 1;
        index = minions.findIndex(elem => elem.id === charID);
        if(index !== -1) return 2;
        index = sidekicks.findIndex(elem => elem.id === charID);
        if(index !== -1) return 3;
        return 4;
    }
    
    /**
     * Cria um novo personagem e o agrega a lista de personagens.
    **/
    const makeNewCharacter = (): void => {
        let tempChars: Character[] = port.characters;
        _PortControl.portLength++;
        let newName: string = CharacterBuilder.createCharacterName(port.characters.map(elem => elem.name));
        let newCharacter = CharacterBuilder.createCharacter(newName);
        // Um teste desnecessário, a não ser se conseguirem dar refresh
        let index = tempChars.findIndex(elem => elem.id === newCharacter.id);
        if(index !== -1) newCharacter.id = IDSeed();

        tempChars.push(newCharacter);

        let lastIndex: number = tempChars.length - 1;
        setDisplay({...tempChars[lastIndex]});
        setCharacter(tempChars[lastIndex]);
        setCharacters([...tempChars]);
        setPort({...port});

        _NotificationHub.newCharacter(newCharacter.name);
    }

    /**
     * Duplica o personagem e o agrega à lista de personagens.
     * @param {Character} character - Personagem a ser duplicado.
    **/
    const duplicateCharacter = (): void => {
        let tempChars: Character[] = port.characters;
        _PortControl.portLength++;

        let _newCC: Character = CopyFactory.copyCharacter(currentChar);
        // Um teste desnecessário, a não ser se conseguirem dar refresh
        let nameList: string[] = tempChars.map(elem => elem.name);
        _newCC.name = _newCC.personalInfo.heroicName = CharacterBuilder.createCharacterName(nameList, _newCC.name.split("nº")[0].trim());

        if(_newCC === undefined) return;
        
        tempChars.push(_newCC);
        _NotificationHub.duplicatedCharacter(currentChar.name);

        let lastIndex: number = tempChars.length - 1;
        setDisplay({...tempChars[lastIndex]});
        setCharacter(tempChars[lastIndex]);
        setCharacters([...tempChars]);

        // Atualiza Port para o PortHeader
        let tempPort: Portfolio = port;
        tempPort.characters = tempChars;
        setPort({...tempPort});
    }

    /**
     * Remove personagem do Portfólio
     * @param {Character} character - Personagem a ser removido.
    **/
    const deleteCharacter = (charID: number) => {
        let response: boolean = ipcRenderer.sendSync('on-delete-character');
        if(!response) {
            // Notificação
            genericInfo('Operação Cancelada');
            return;
        }

        let index = port.characters.findIndex(elem => elem.id === charID);
        let tempChars = port.characters;
        let popChar: (Character|undefined) = tempChars[index];

        tempChars.splice(index, 1);

        let lastIndex: number = tempChars.length - 1;
        setCharacters([...tempChars]);
        setDisplay({...tempChars[lastIndex]});
        setCharacter(tempChars[lastIndex]);
        // Atualiza Port para o PortHeader
        let tempPort = port;
        tempPort.characters = tempChars;

        setPort({...tempPort});

        // Notificação
        toast.error(<>
            <div className="grid_display">
                <b>Poder "{nameClamping(popChar.name)}" Removido</b>
                <span>Clique aqui para restaurá-lo.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            onClick: () => { if(popChar !== undefined) restoreCharacter(popChar); },
            style: _NotificationStyle
        });
    }

    /**
     * Restaura personagem deletado
     * @param {Character} character - Personagem a ser restaurado
    **/
    function restoreCharacter(character: Character): void {
        let tempPort: Portfolio = port;
        _PortControl.portLength++;        
        tempPort.characters.push(CopyFactory.copyCharacter(character));
        
        setCharacters([...tempPort.characters]);
        setPort({...tempPort});
        
        restoredItemNotification('Personagem', nameClamping(character.name), 'Portfolio');
    }

    /**
     * Adiciona personagens importados para lista de personagens
     * @param {Character[]} characters - Personagens importados
    **/
    const appendImport = (characters: Character[]) => {
        let tempPort: Portfolio = port;
        for(let character of characters) {
            tempPort.characters.push(CopyFactory.copyCharacter(character));
        }

        toast.success('Personagem(ns) Importado(s)!', {
            position: "bottom-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            style: _NotificationStyle
        });

        setCharacters([...tempPort.characters]);
        setPort({...tempPort});
    }

    /**
     * Muda o Personagem e, consequentemente, Personagem Exibido.
     * Esta função é apenas para Personagens.
     * @param characterID - ID do Personagem
    **/
    function switchCharacter(characterID: number) {
        let changedChar = port.characters.find(elem => elem.id === characterID)!;
        setCharacter({...changedChar});
        switchDisplay(changedChar.id);
    }

    /**
     * Altera o personagem EXIBIDO.
     * Isso inclui Invocações, Metamorfoses, Capangas e Parceiros.
     * @param characterID - ID do Personagem
     * @returns {void}
    **/
    function switchDisplay(characterID: number): void {
        let listIndex: number = findInList(characterID);
        let index: number;
        let changedChar: Character;
        switch(listIndex) {
            default: return;
            case 0: 
                index = characters.findIndex(elem => elem.id === characterID);
                changedChar = characters[index];
            break;
            case 1:
                index = summons.findIndex(elem => elem.id === characterID);
                changedChar = summons[index];
            break;
            case 2:
                index = minions.findIndex(elem => elem.id === characterID);
                changedChar = minions[index];
            break;
            case 3:
                index = sidekicks.findIndex(elem => elem.id === characterID);
                changedChar = sidekicks[index];
            break;
            case 4:
                index = metamorphs.findIndex(elem => elem.id === characterID);
                changedChar = metamorphs[index];
            break;
        }
        if(!(changedChar === undefined)) {
            setDisplay({...changedChar});
            
            // Notificação
            toast.info(`Trocado para ${nameClamping(changedChar.name)}`, 
            {
                position: "bottom-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                style: _NotificationStyle
            });
        }
    }

    /**
     * Faço re-renderização da lista de personagens.
     * @param {Character[]} charList - Lista de personagens reordenada vinda 
     * do componente.
    **/
    function portReorder(charList: Character[]): void {
        let tempPort: Portfolio = port;
        tempPort.characters = charList;
        setPort({... tempPort});
        setCharacters([...charList]);
    }

    const renderCounter  = useRef(0);
    renderCounter.current = renderCounter.current + 1;

    return (<>
        <div className="portfolio-page">
            <PortfolioHeader 
            portfolio       = {port} 
            currentChar     = {currentChar}
            currentDisplay  = {currentDisplay}
            summons         = {summons}
            minions         = {minions}
            sidekicks       = {sidekicks}
            metamorphs      = {metamorphs}
            addChar         = {makeNewCharacter}
            switchChar      = {switchCharacter}
            switchDisplay   = {switchDisplay}
            dupChar         = {duplicateCharacter}
            appendImport    = {appendImport}
            delChar         = {deleteCharacter}
            />
            <CharacterPage character={currentDisplay} updatePort={updatePort} />
        </div>
        <OrganizePortfolio 
        port        = {port} 
        reorderList = {portReorder}
        deleteCharacter = {deleteCharacter}
        />
    </>);
}