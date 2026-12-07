import HeaderImage from "../../Media/poder-supremo-logo.png";
import { Link } from "react-router-dom";
import Portfolio from "../../Types/Portfolio";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { importPortFromJSON } from "../../Utils/Import/ImportManagment";
import * as Electron from '../../Utils/ElectronFunctions';
import { getAutosavedPortfolio } from '../../Utils/WebBridge';
import './style.css';
import { loadingError } from "../../Utils/TraitRendering/NotificationRendering";

export function HomePage() {
    let navigation = useNavigate();
    const autosaved = getAutosavedPortfolio();
    
    /**
     * Ao montar o Home, preciso remover os listeners lá de dentro do Portfólio e
     * desabilitar os itens do Menu.
    */
    useEffect(() => {
        // Caso tenha carregado um arquivo.
        Electron.loadPort(setPortToLaunch);
        Electron.activateHomeButtons();
    }, []);

    /**
     * Abre a janela de buscar arquivo.
    **/
    const openFile = (): void => { Electron.loadPortFile(); }

    function setPortToLaunch(loadedPort: string, portName: string) {
        try {
            let upPort: Portfolio = importPortFromJSON(loadedPort);
            upPort.portName = portName;
            // Vou para a página imediatamente.
            navigation("/port", {state: {fromLoad: true, port: upPort} });
        }
        catch(e: any) {
            console.log(e)
            loadingError();
        }
    }

    /**
     * Vou para o Portfólio com novo Portfólio.
    */
    function goNewPort(): void { navigation("/config"); }

    // function showCredits() {}

    return (<>
        <div id="homePage">
            <header className="home-header">
                <img src={HeaderImage} alt="Logo" />
                <p>GERADOR DE FICHAS DE MUTANTES E MALFEITORES</p>
            </header>

            <div className={"homeOptionGrid"}>
                <button className="homePageButtons" onClick={() => goNewPort()}>
                    Nova Ficha
                </button>
                <p>Se já tens uma experiência no sistema, esta opção lhe leva a um formulário onde pode criar sua ficha do zero, podendo editar todas as características do seu personagem.</p>
            </div>

            {/* Carregar ficha */}
            <div className={"homeOptionGrid"}>
                <div>
                    <button className="homePageButtons" onClick={openFile}>
                        Carregar Ficha
                    </button>
                    <p>Caso já tenha sua ficha criada com este programa, pode carregá-la a partir daqui. Lembre-se: o formato salvo da ficha é um formato JSON.</p>
                </div>
            </div>

            {/* Quiz */}
            <div className={"homeOptionGrid"}>
                <Link to="/quiz">
                    <button className="homePageButtons">Quiz</button>
                </Link>
                <p>Caso não tenha experiência no sistema, este formato lhe fará perguntas sobre seu personagem, gerando uma ficha na conclusão do questionário ou personagens aleatórios.</p>
            </div>
            
            <footer className={"homePage-footer"}>
                {autosaved && (
                    <button
                        className="homePageButtons"
                        onClick={() => setPortToLaunch(autosaved.json, autosaved.portName)}
                        title={`Recuperar última sessão salva automaticamente no navegador (${autosaved.portName})`}
                    >
                        Continuar Última Sessão ({autosaved.portName})
                    </button>
                )}
            </footer>
            
        </div>
    </>);
}