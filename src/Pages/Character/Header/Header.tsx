import './style.css';
import { useEffect, useState } from 'react';
import { MenuItem, _DashboardItens } from '../../../Database/Dashboard';
import Character from '../../../Types/Character';
import { abilitiesSpent, advantagesSpent, defensesSpent, powersSpent, skillsSpent, totalCharacterSpent } from '../../../Utils/GetPoints';
import { IDSeed } from '../../../Utils/IDGenerator';
import { getFullPoints } from '../../../Utils/NPCCalculation';
import HeaderButton from './HeaderButton';

import { ipcRenderer } from '../../../Utils/WebBridge';

interface Props {
    index: number
    character: Character
    indexChange: any;
}

export default function Header(props: Props) {
    const [currentItem, setItem] = useState<MenuItem|undefined>(currentElement());

    /**
     * OnMount: aciono o Listener de mudar o index conforme o Ctrl+Número.
    */
    useEffect(() => {
        // Trocar para a aba correta.
        ipcRenderer.on('change-tab-manual', (event: any, args: any) => {
            props.indexChange(args as number - 1);
        });
    }, []);

    /**
     * Conforme muda o index, ativo e desativo os Listeners que muda o index
     * para próxima ou anterior.
    */
    useEffect(() => {
        // Remove para evitar repetição.
        ipcRenderer.removeAllListeners('previous-tab');
        ipcRenderer.removeAllListeners('next-tab');

        // Voltar Aba
        ipcRenderer.on('previous-tab', (event: any, args: any) => {
            if(props.index - 1 < 0) props.indexChange(10);
            else props.indexChange(props.index - 1);
        });
        // Avançar aba.
        ipcRenderer.on('next-tab', (event: any, args: any) => {
            if(props.index + 1 > 10) props.indexChange(0);
            else props.indexChange(props.index + 1);
        });
    }, [props.index]);

    useEffect(() => { setItem(currentElement()); }, [props]);

    /**
     * Altero a aba atual.
     * @param {number} index - Novo index.
    */
    const changeTab = (index: number) => { props.indexChange(index); }

    /**
     * Informo o total gasto de acordo com o item do cabeçalho qual estou passando o mouse.
     * @param {number} index - Index atual dos itens qual estou passando o mouse.
     * @returns {number} - Total gasto naquela seção.
    */
    function getSpent(index: number): number {
        switch(index) {
            default: return 0;
            case 0: return abilitiesSpent(props.character);
            case 1: return defensesSpent(props.character);
            case 2: return skillsSpent(props.character);
            case 3: return advantagesSpent(props.character);
            case 4: return powersSpent(props.character);
        }
    }

    /**
     * Informo se o elemento atual do Dashboard é o mesmo qual está o Index.
     * @returns 
    */
    function currentElement(): (MenuItem|undefined) {
        return _DashboardItens.find(elem => elem.index === props.index);
    }

    const filterHeaderBts = (menuItem: MenuItem): boolean => {
        let minionFilter: number[] = [9, 10]
        if(menuItem.index === 9 && !props.character.isPC) return false;
        if((props.character.isMinion || props.character.isMorph) && minionFilter.includes(menuItem.index)) return false;
        return true;
    }

    const maxPoints: number = getFullPoints(props.character);

    return(<>
        <header className='grid_display grid_span2'>
            <div id="characterPage__header">
                {_DashboardItens.filter(filterHeaderBts).map(elem => <>
                    <HeaderButton 
                    key         = {elem.index + IDSeed()} 
                    class       = {`header__button${(props.index === elem.index) ? "--selected" : ""}`} //
                    currIndex   = {props.index}
                    headerItem  = {elem} 
                    changeIndex = {changeTab} 
                    pointsSpent = {getSpent(elem.index)}
                    pointsTotal = {(props.character.isPC) ? maxPoints : totalCharacterSpent(props.character)}
                    />
                </>
                )}
            </div>
            <div id='header__button__description'>
                {currentItem !== undefined && <p>{currentItem.description}</p>}
            </div>
        </header>
    </>);
}