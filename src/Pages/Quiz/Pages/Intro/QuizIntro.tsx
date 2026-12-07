import { useState } from "react";
import { Link } from "react-router-dom";
import { QuizChoices } from "../../../../Types/QuizChoices";
import { _AdvantagesOptions, _ArchetypesOptions } from "../../../../Database/Quiz";
import Portfolio from "../../../../Types/Portfolio";
import './style.css';

export default function QuizIntro() {
    const maxAdv3: number[] = [0, 3, 2];
    const [index, setIndex] = useState<number>(0);

    function renderRandomOptions(): QuizChoices {
        let arch: number    = Math.floor(Math.random() * _ArchetypesOptions.length);
        let ability: number = Math.floor(Math.random() * 3);
        let powers: number  = Math.floor(Math.random() * 3);

        let skills: number[] = [];
        do { 
            skills = [(Math.floor(Math.random() * 6)), (Math.floor(Math.random() * 6))];
        } while(new Set(skills).size < 2);

        let advantages: number[] = [];
        do { 
            advantages = [
                (Math.floor(Math.random() * _AdvantagesOptions[arch].length)), 
                (Math.floor(Math.random() * _AdvantagesOptions[arch].length))
            ];
            if(maxAdv3.includes(arch)) {
                advantages.push((Math.floor(Math.random() * _AdvantagesOptions[arch].length)));
            }
        } while(new Set(advantages).size !== advantages.length);

        return {
            archetype: arch, abilities: ability, skills: skills, 
            advantages: advantages, powerKit: powers 
        };
    }

    return(<>
        <div id="quiz_intro">
            <header id="quiz_intro_description">
                <p>Este quiz de criação de personagem tem base o guia <i>How To Create Your Character</i>, do <i>Basic's Hero Handbook</i>. Ele tem a função de você realizar a criação da sua ficha de personagem sem precisar passar pelas mecânicas do sistema.</p>
                <p>Concluindo ele, estarás criando um personagem com <b>Nível de Poder 10</b>, com 150 pontos de personagem gastos.</p>
                <p>Isto será distribuído em oito passos:</p>
            </header>

            <aside id="quiz_intro__steps_block"> 
                <span onMouseOver={() => setIndex(1)} className="quiz_step">1) Imagine o conceito do seu personagem</span>
                <span onMouseOver={() => setIndex(2)} className="quiz_step">2) Escolha um Arquétipo</span>
                <span onMouseOver={() => setIndex(3)} className="quiz_step">3) Escolha Habilidades</span>
                <span onMouseOver={() => setIndex(4)} className="quiz_step">4) Escolha Perícias</span>
                <span onMouseOver={() => setIndex(5)} className="quiz_step">5) Escolha Vantagens</span>
                <span onMouseOver={() => setIndex(6)} className="quiz_step">6) Escolha Poderes</span>
                <span onMouseOver={() => setIndex(7)} className="quiz_step">7) Adicione Defesas</span>
                <span onMouseOver={() => setIndex(8)} className="quiz_step">8) Escolha Complicações</span>
            </aside>

            <aside id="quiz_intro__steps_description">
                {(index === 0) && <p>Passe o mouse por cima dos passos para mais detalhes.</p>}
                {(index === 1) &&
                    <p>Você é um vingador mascarado que luta contra o crime apenas com sua inteligência e incríveis habilidades de tiro com arco? Você é um psíquico poderoso que lê os pensamentos de seus inimigos? Pense em que tipo de super-herói parece divertido e interessante de interpretar.</p>}
                    
                {(index === 2) &&
                    <p>Escolha um dos oito arquétipos de heróis listados na próxima página. Esses arquétipos descrevem as regras do seu personagem em traços gerais e fornecem opções adicionais a serem feitas. Lembre-se que ele serve apenas para uma classificação geral do personagem: você pode mudar tudo de como ele expõe seus poderes depois.</p>}

                {(index === 3) &&
                    <p>Habilidades descrevem as características mais essenciais de seu personagem. Cada arquétipo de herói dá a você algumas Habilidades básicas, bem como três opções de bônus que refinam seu personagem. Saiba mais sobre Habilidades em <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Habilidades">aqui</a>.</p>}

                {(index === 4) &&
                    <p>Perícias representam coisas específicas que seu personagem aprendeu e ainda pode melhorar. Cada arquétipo de herói dá a você opções de áreas que seu personagem pode ter estudado, o que diz a quais Perícias eles adicionam as graduações de Habilidade. Saiba mais sobre Perícias <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Perícias">aqui</a> e <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Descri%C3%A7%C3%A3o_das_Per%C3%ADcias">aqui</a>.</p>}

                {(index === 5) && 
                    <p>Vantagens representam truques específicos que seu personagem conhece ou vantagens que ele tem sobre as pessoas comuns. Cada arquétipo de herói fornece várias palavras descritivas sobre seu personagem e oferece Vantagens com base nas que você escolher. Saiba mais sobre as Vantagens <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Vantagens">aqui</a>.</p>}
            
                {(index === 6) &&
                    <p>Os Poderes são tudo entre superpoderes, dispositivos especiais e treinamento extraordinário de seu personagem. Cada arquétipo de herói dá a você a escolha de um des três kits de Poderes, que fornecem vários efeitos definidos pelo jogo que constituem seus superpoderes. Saiba mais sobre efeitos e poderes <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Poderes">aqui</a>.</p>}

                {(index === 7) &&
                    <p>Cada arquétipo de herói lista alguns bônus específicos que seu herói adiciona às suas defesas. Saiba mais sobre as Defesas <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Defesas_e_Iniciativa">aqui</a>.</p>}

                {(index === 8) &&
                    <p>Todo personagem tem motivações, fraquezas, inimigos e amigos que tornam sua vida interessante, chamados de Complicações. Saiba mais sobre Complicações <a target="_blank" rel="noreferrer" href="https://mutantes-malfeitores-open-game-content.fandom.com/pt-br/wiki/Complica%C3%A7%C3%B5es">aqui</a>.</p>}
            </aside>
            
            <footer id='quiz_intro__footer'>
                <Link to="choices">
                    <button className="homePageButtons">Começar o Quiz</button>
                </Link>
                <Link to="/quiz/end" state={{
                    port: new Portfolio(), choices: renderRandomOptions() 
                }}>
                    <button className="homePageButtons">Fazer Personagem Aleatório</button>
                </Link>
                <Link to={"/"}>
                    <button className='homePageButtons'>Voltar a Home</button>
                </Link>
            </footer>
        </div>
    </>);
}