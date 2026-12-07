import { useEffect, useState } from 'react';
import ReactTooltip from 'react-tooltip';
import Modal from '../../../Components/Modals/Modal';
import Character from '../../../Types/Character';
import TraitError from '../../../Types/CharactersTraits/TraitError';
import Portfolio from '../../../Types/Portfolio';
import { findAllErrors } from '../../../Utils/FindInCharacter/FindErrors';
import { findExtraCharacters } from '../../../Utils/FindInCharacter/FindTrait';
import { nameClamping } from '../../../Utils/StringUtils';

import './style.css';

type errorListing = { portfolio: Portfolio }

export default function ErrorPopUp(props: errorListing) {
    const [showModal, setShow]      = useState<boolean>(false);
    const [charList, setCharacters] = useState<Character[]>(characterList());
    
    const [hasErrors, setHasErrors] = useState<boolean>(foundErrors());
    
    var firstChar = firstCharWithErrors();
    const [currChar, setChar]       = useState<Character>(firstChar);
    const [errorList, setErrors]    = useState<TraitError[]>([...findAllErrors(firstChar)]);

    useEffect(() => {
        let firstChar: Character = firstCharWithErrors();
        setCharacters(characterList());
        setHasErrors(foundErrors());
        setChar(firstChar);
        setErrors([...findAllErrors(firstChar)]);
    }, [props]);    

    /**
     * Monta a lista de Personagens do Portfólio
     * @returns {Character}
    */
    function characterList(): Character[] {
        let allChars: Character[] = [];

        for(let character of props.portfolio.characters) {
            allChars.push(character);
            allChars = allChars.concat(findExtraCharacters(character));
        }
        return allChars;
    }

    function firstCharWithErrors(): Character {
        let character: Character = charList[0];
        for(let char of charList) if(findAllErrors(char).length > 0) return char; 
        return character;
    }

    /**
     * Junta todos erros de Personagens
     * @returns 
    */
    function foundErrors(): boolean {
        let allErrors: TraitError[] = [];

        for(let character of charList) {
            allErrors = allErrors.concat(findAllErrors(character));
        }

        if(allErrors.length > 0) return true;
        return false;
    }

    function selectChar(charID: number): void {
        let character: (Character|undefined) = charList.find(character => character.id === charID);
        if(character) {
            setErrors([...findAllErrors(character)]);
            setChar(character);
        }
    }

    function charHasErrors(charID: number): boolean {
        let character: (Character|undefined) = charList.find(character => character.id === charID);
        if(character) return (findAllErrors(character).length > 0);
        return false;
    }

    return(<>
        <Modal title={`LISTA DE ERROS`} closeButton={true} show={showModal} 
        onClose={() => setShow(false)} >
            <div id="validation-panel-tab">
                {/** Char List **/}
                <section>
                    {charList.map((listedChar: Character) => 
                    <button 
                    className={`homePageButtons 
                    ${(listedChar.id === currChar.id) ? '--homeBT_selected' : ''}`}
                    key     = {listedChar.id}
                    onClick = {() => {selectChar(listedChar.id)}}
                    disabled= {!charHasErrors(listedChar.id)}>
                        {nameClamping(listedChar.name)}
                    </button>)}
                </section>
                <section>
                    <ul>
                        {errorList.map((error: TraitError) => 
                        <li key={error.traitID + '' + error.errorCode}>
                            {error.description}
                        </li>)}
                    </ul>
                </section>
            </div>
        </Modal>
        {hasErrors ?
            <div data-tip={'Clique Aqui'} onClick={() => setShow(true)}>
                <span className="char-quotation-error">X</span>{" "}
                <span className="char-quotation-error">Ficha(s) com Erro(s)</span><br/>
            </div>
        : <div>
            <span className='char-error-allright'>✓</span>{" "}
            <span className="char-error-normal">Ficha sem Erro</span>
        </div>}
        <ReactTooltip />
    </>);
}