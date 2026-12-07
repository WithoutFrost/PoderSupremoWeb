import { useEffect, useState } from "react";
import { PersonalInfo } from "../../../../Types/Character";
import * as CharacterBuilder from "../../../../Utils/Builders-Factories/CharacterBuilder";
import RankField from "../Components/RankField/RankField";
import './style.css';

interface Props {
    charInfo: PersonalInfo;
    onChange: any;
}

export default function PersonalSection(props: Props) {
    const [heroicName, setHeroicName]=useState<string>(props.charInfo.heroicName);
    const [realName, setRealName] = useState<string>(props.charInfo.realName);
    const [age, setAge] = useState<number>(props.charInfo.age);
    const [genderText, setGender] = useState<string>(props.charInfo.gender);
    const [height, setHeight] = useState<number>(props.charInfo.height);
    const [weight, setWeight] = useState<number>(props.charInfo.weight);
    const [hair, setHair] = useState<string>(props.charInfo.hair);
    const [eyes, setEyes] = useState<string>(props.charInfo.eyes);
    const [story, setStory] = useState<string>(props.charInfo.story);

    useEffect(() => {
        setHeroicName(props.charInfo.heroicName);
        setRealName(props.charInfo.realName);
        setGender(props.charInfo.gender);
        setAge(props.charInfo.age);
        setHeight(props.charInfo.height);
        setWeight(props.charInfo.weight);
        setHair(props.charInfo.hair);
        setEyes(props.charInfo.eyes);
        setStory(props.charInfo.story);
    }, [props]);

    /**
     * Altera o nome do Personagem.
     * @param {any} e - e de Evento. Input de Texto.
    */
    const changeHeroicName = (e: any): void => { 
        let tempInfo: PersonalInfo = props.charInfo;
        let val: string = e.target.value;

        if(val === "") tempInfo.heroicName = CharacterBuilder.createCharacterName([]);
        else tempInfo.heroicName = val;

        setHeroicName(tempInfo.heroicName);
        props.onChange(tempInfo);
    }

    /**
     * Altera o nome real do Personagem.
     * @param {any} e - e de Evento. Input de Texto.
    */
    const changeRealName = (e: any): void => { 
        let tempInfo: PersonalInfo = props.charInfo;
        let val: string = e.target.value;

        tempInfo.realName = val;
        props.onChange(tempInfo);
    }

    /**
     * Altera a idade do Personagem.
     * @param {number} val - Número da idade.
    */
    const changeAge = (val: number): void => { 
        let tempInfo: PersonalInfo = props.charInfo;

        tempInfo.age = val;
        props.onChange(tempInfo);
    }

    /**
     * Altera o tamanho do Personagem.
     * @param {number} val - Número da altura.
    */
    const changeHeight = (val: number): void => { 
        let tempInfo: PersonalInfo = props.charInfo;

        tempInfo.height = val;
        props.onChange(tempInfo);
    }

    /**
     * Altera o peso do Personagem.
     * @param {number} val - Número do peso.
    */
    const changeWeight = (val: number): void => {
        let tempInfo: PersonalInfo = props.charInfo;

        tempInfo.weight = val;
        props.onChange(tempInfo);
    }

    /**
     * Altera o gênero do Personagem.
     * @param {any} e - e de Evento. Input de Texto.
    */
    const changeGender = (e: any): void => { 
        let tempInfo: PersonalInfo = props.charInfo;
        let val: string = e.target.value;

        tempInfo.gender = val;
        props.onChange(tempInfo);
    }
    
    /**
     * Altera a cor do cabelo do Personagem.
     * @param {any} e - e de Evento. Input de Texto.
    */
    const changeHair = (e: any) => { 
        let tempInfo: PersonalInfo = props.charInfo;
        let val: string = e.target.value;

        tempInfo.hair = val;
        props.onChange(tempInfo);
    }

    /**
     * Altera a cor dos olhos do Personagem.
     * @param {any} e - e de Evento. Input de Texto.
    */
    const changeEyes = (e: any) => { 
        let tempInfo: PersonalInfo = props.charInfo;
        let val: string = e.target.value;

        tempInfo.eyes = val;
        props.onChange(tempInfo);
    }

    /**
     * Altera a história do Personagem.
     * @param {any} e - e de evento. TextArea.
    */
    const storeStory = (e: any): void => {
        let tempInfo: PersonalInfo = props.charInfo;
        let val: string = e.target.value;

        tempInfo.story = val;
        props.onChange(tempInfo);
    }

    return(
        <section className="personal_tab">
            <div className="personal-charInfo">
                <div><b>Nome Heroico:</b></div>
                <div>
                    <input 
                    type    ={"text"} 
                    value   = {heroicName}
                    onChange= {(e: any) => {setHeroicName(e.target.value)}}
                    onBlur  = {changeHeroicName}
                    placeholder="Nome Heroico..."
                    />
                </div>

                <div><b>Nome Real:</b></div>
                <div>
                    <input type={"text"} 
                    value   = {realName}
                    onChange= {(e: any) => {setRealName(e.target.value)}}
                    onBlur  = {changeRealName}
                    placeholder="Identidade secreta, se houver..."
                    />
                </div>

                <div><b>Gênero</b>: {" "}
                    <input 
                    type    = {"text"}
                    value   = {genderText}
                    onChange= {(e: any) => setGender(e.target.value)}
                    onBlur  = {changeGender}
                    placeholder="Detalhe gênero..."
                    />
                </div>
                <div>
                    <b>Idade</b>: {" "}
                    <RankField 
                    min     = {0} 
                    max     = {Number.POSITIVE_INFINITY} 
                    rank    = {age} 
                    onChange= {changeAge} 
                    />
                </div>

                <div>
                    <b>Altura (em cm)</b>: {" "}
                    <RankField 
                    min     = {0} 
                    max     = {Number.POSITIVE_INFINITY} 
                    rank    = {height} 
                    onChange= {changeHeight} 
                    />
                </div>
                <div>
                    <b>Peso (em kg)</b>: {" "}
                    <RankField 
                    min     = {0} 
                    max     = {Number.POSITIVE_INFINITY} 
                    rank    = {weight} 
                    onChange= {changeWeight} 
                    />
                </div>

                <div>
                    <b>Cabelo</b>: {" "}
                    <input type={"text"}
                    placeholder="Cor do cabelo..."
                    value    = {hair}
                    onChange={(e: any) => setHair(e.target.value)}
                    onBlur = {changeHair}
                    />
                </div>
                <div>
                    <b>Olhos</b>: {" "}
                    <input type={"text"}
                        placeholder="Cor dos olhos..."
                        value    = {eyes}
                        onChange={(e: any) => setEyes(e.target.value)}
                        onBlur = {changeEyes}
                    />
                </div>

                <div className="grid_span2"><hr /></div>

                <div className="grid_span2">
                    <b>História e Detalhes</b>: <br />
                    <textarea className="char-infos" 
                    placeholder="História e detalhes do personagem..." 
                    onChange={(e:any) => setStory(e.target.value)}
                    onBlur={storeStory}
                    value={story}/>
                </div>               
            </div>
            
        </section>
    );
}