import { ReactElement, useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { CharTemplate, _templates } from "../../Database/Templates";
import Character from "../../Types/Character";
import Portfolio from "../../Types/Portfolio";
import TemplateOptionComponent from "./TemplateOption/TemplateOptionComponent";
import { addTemplate } from "../../Utils/CharacterTreatment/UpdateCharacter";
import './style.css';
import FilterHeader from "../../Components/Filter_Field/FilterHeader";
import { shouldFilter } from "../../Utils/StringUtils";
import ReactTooltip from "react-tooltip";
import { ipcRenderer } from "../../Utils/WebBridge";


export default function CharacterConfigPage(): ReactElement {
    const [charName,    setCharacterName]  = useState<string>("");
    const [playerName,  setPlayerName]   = useState<string>("");
    const [powerLevel,  setPowerLevel]   = useState<number>(10);
    const [pointsPerLevel, setPointsPerLevel] = useState<number>(15);
    const [isPC,        setIsPC] = useState<boolean>(true);
    const [totalPPs,    setTotalPP] = useState<number>(powerLevel * pointsPerLevel);
    
    const [charType,    setCharType] = useState<number>(0);
    const [selectedTemplate, setSelected] = useState<number>(0);

    const nonDefaultTemplates: CharTemplate[] = _templates.slice(1).sort((elemA, elemB) => elemA.name.localeCompare(elemB.name));

    const [filterText, setFilterText] = useState<string>("");

    const port: Portfolio = new Portfolio();
    let navigation = useNavigate();

    useEffect(() => { ipcRenderer.invoke('disable-home-items'); }, []);

    useEffect(() => { setTotalPP(powerLevel * pointsPerLevel); }, [powerLevel, pointsPerLevel]);

    useEffect(() => { setIsPC(charType ? false : true); }, [charType]);

    const returnHome = () => { navigation("/"); }

    const goToPort =    () => {
        let character: Character = port.characters[0];
        character.name = (charName.length > 0) ? charName : character.name;
        character.personalInfo.heroicName = character.name;
        character.playerName = playerName;
        character.powerLevel = powerLevel;
        character.pointsPerLevel = pointsPerLevel;
        character.isPC = isPC;
        character.totalPoints = character.powerLevel * character.pointsPerLevel;
        if(selectedTemplate !== 0) {
            addTemplate(selectedTemplate, character);
        }
        navigation("/port", {state: {fromLoad: false, fromStart: true, port: port}});
    }

    /**
     * Seleciona o Modelo de Personagem
     * @param {number} tempNum ID do Modelo de Personagem.
    **/
    const onSelectTemplate = (tempNum: number) => { 
        if(tempNum === selectedTemplate) setSelected(0);
        else setSelected(tempNum); 
    }

    return <>
    <div id="config_page">
        <header id="config_page__header">
            <h1>Novo Personagem</h1>
            <span>Configure seu personagem ou comece a partir de um modelo.</span>
            <span>Não se preocupe, você pode modificar essas configurações depois.</span>
        </header>
        <aside id="config_page__options_block">
            <section className="config_option__columns">
                <span>Nome do Personagem</span>
                <input 
                type    = "text"
                value   = {charName} 
                onChange= {(e: any) => setCharacterName(e.target.value)}
                className="configuration-names"
                placeholder="Nome para o personagem..."
                />
            </section>

            <section className="config_option__columns">
                <span>Nome do Jogador</span>
                <input 
                type    = "text"
                value   = {playerName} 
                onChange= {(e: any) => setPlayerName(e.target.value)}
                className="configuration-names"
                placeholder="Nome do jogador..."
                />
            </section>

            <section className="config_option__columns">
                <span>Tipo de Personagem</span>
                <select value={charType} onChange={(e: any) => setCharType(Number(e.target.value))}>
                    <option value={0}>Criar PJ / Com Limites</option>
                    <option value={1}>Criar PdM / Sem Limites</option>
                    <option disabled={true} value={2}>Criar Veículo</option>
                    <option disabled={true} value={3}>Criar Mecha</option>
                </select>
            </section>

            {isPC ? <>
            <div className="config_option__columns">
                <span>Nível de Poder</span>
                <fieldset className={'config_option__numberInputBlock'}>
                    <button onClick={() => setPowerLevel(powerLevel-1)}>-</button>
                    <input 
                    type    = {"number"}
                    value   = {powerLevel} 
                    min     = {1}
                    onChange= {(e: any) => setPowerLevel(Number(e.target.value))}
                    className={""}
                    />
                    <button onClick={() => setPowerLevel(powerLevel+1)}>+</button>
                </fieldset>
            </div>
            
            <div className="config_option__columns">
                <span>Pontos por Nível</span>
                <fieldset className={'config_option__numberInputBlock'}>
                    <button onClick={() => setPointsPerLevel(pointsPerLevel-1)}>-</button>
                    <input 
                    type    = {"number"}
                    value   = {pointsPerLevel} 
                    min     = {1}
                    onChange= {(e: any) => setPointsPerLevel(Number(e.target.value))}
                    className={""}
                    />
                    <button onClick={() => setPointsPerLevel(pointsPerLevel+1)}>+</button>
                </fieldset>
            </div>

            <div id="config_option__info">
                <p>Como Personagem de Jogador, o personagem tem as características limitadas pelo Nível de Poder e quantidade de pontos máxima igual ao Nível de Poder vezes Pontos por Nível.</p>
                <p 
                data-class={'def_toolTipText'}
                data-tip={`O modificador total de seu herói numa perícia (graduações de habilidade + graduações de perícia + modificadores de vantagem) não pode exceder o nível de poder do personagem + 10.`}>• <b>Máximo de Perícia:</b> {powerLevel + 10}.</p>
                <p 
                data-class={'def_toolTipText'}
                data-tip={`O bônus de ataque de seu herói e as graduações de efeito com esse ataque não podem exceder o dobro do nível de poder do personagem. Se um efeito permitir um teste de salvamento, mas não exigir um teste de ataque, suas graduações de efeito não podem exceder o nível de poder do personagem.`}>• <b>Ataque e Efeito:</b> Ataque + Efeito = {powerLevel * 2} | Sem Teste de Ataque = {powerLevel}.</p>
                <p 
                data-class={'def_toolTipText'}
                data-tip={`O total das defesas Esquiva e Resistência do seu herói não pode exceder o dobro do nível de poder do personagem.`}>• <b>Esquiva e Resistência:</b> Esquiva + Resistência = {powerLevel * 2}.</p>
                <p 
                data-class={'def_toolTipText'}
                data-tip={`O total das defesas Aparar e Resistência do seu herói não pode exceder o dobro do nível de poder do personagem.`}>• <b>Aparar e Resistência:</b> Aparar + Resistência = {powerLevel * 2}.</p>
                <p 
                data-class={'def_toolTipText'}
                data-tip={`O total das defesas Fortitude e Vontade do seu herói não pode exceder o dobro do nível de poder do personagem.`}>• <b>Fortitude e Vontade:</b> Fortitude + Vontade = {powerLevel * 2}.</p>
                <div id="config_option__totalPoints">
                    <span>Total de Pontos de Personagem:</span> {totalPPs} pontos
                </div>
            </div>
            </>
            : <p>Personagens do Mestre tem seu Nível de Poder calculado automaticamente baseado em suas características e podem ter gastos de pontos de poder ilimitados.</p>}
        </aside>
        <div id="config_page__showcase">
            <header>
                <p><span>Modelos de Personagem</span></p>
                <div>Comece o personagem a partir de um modelo, como espécie alienígena ou sobrenatural.</div>
                <div>Eles vem com lista de poderes, modificadores e complicações, mas você pode mudar todas elas depois.</div>
            </header>
            <FilterHeader
            text        = {filterText}
            changeText  = {setFilterText}
            />
            <section id="config_page__template_list">
                {/** Nenhum Template */}
                <TemplateOptionComponent 
                key         = {_templates[0].id + '+' + _templates[0].name}
                template    = {_templates[0]}
                onSelected  = {onSelectTemplate}
                isSelected  = {(_templates[0].id === selectedTemplate)}
                maxPoints   = {totalPPs}
                />
                {nonDefaultTemplates.filter(elem => shouldFilter(elem.name, filterText)).map((elem: CharTemplate) => 
                <TemplateOptionComponent 
                key         = {elem.id + '+' + elem.name}
                template    = {elem}
                onSelected  = {onSelectTemplate}
                isSelected  = {(elem.id === selectedTemplate)}
                maxPoints   = {totalPPs}
                />)}
            </section>
        </div>
        <button className="homePageButtons" onClick={returnHome}>Voltar para Home</button>
        <button className="homePageButtons" onClick={goToPort}>Criar Personagem</button>
    </div>
    <ReactTooltip />
    </>;
}