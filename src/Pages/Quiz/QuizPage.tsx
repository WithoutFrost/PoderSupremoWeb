import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Link } from 'react-router-dom';
import './style.css';

import { ipcRenderer } from '../../Utils/WebBridge';

export default function QuizPage() {
    const location = useLocation();

    // Desligar o item do Home
    useEffect(() => { ipcRenderer.invoke('disable-home-items'); }, []);
    
    return(<>
        <div id="quiz_page">
            <header id="quiz_header">
                <span>Quiz de Criação de Personagem</span>
            </header>
            <Outlet />
            {!(location.pathname === '/quiz') &&
            <div id='quiz_footer'>
                <Link to={"/"}>
                    <button className='homePageButtons'>Voltar a Home</button>
                </Link>
                <Link to={"/quiz"}>
                    <button className='homePageButtons'>Recomeçar Quiz</button>
                </Link>
            </div>}
        </div>
    </>
    );
}