import { ReactElement, useState } from "react";
import MultiExtractOpt from "./MultiExtractOpt";
import './style.css';

interface Props {
    setDisplay: (index: number) => void
}

import { ipcRenderer } from '../../../../../../../Utils/WebBridge';

export default function ExtractionOptions(props: Props): ReactElement {
    const [currIndex, setIndex] = useState<number>(-1);

    /**
     * BB Code 11
     * Nova Era 12
     * Discord 2
     * HTML 31
     * HTML Simples 32
     * Texto 4
     * Wikitext 5
     * WhatsApp 6
     * PDF 
     *  Formato 1: 71
     *  Formato 2: 72
    **/

    const bbIndexes: number[] = [11, 12];
    const bbOptions: any[] = [
        {id: 11, name: 'BB Code'},
        {id: 12, name: 'Nova Era RPG'},
    ];

    const htmlIndexes: number[] = [31, 32];
    const htmlOptions: any[] = [
        {id: 31, name: 'HTML c/ Classes'},
        {id: 32, name: 'HTML s/ Classes'},
    ];

    const pdfIndexes: number[] = [71, 72];
    const pdfOptions: any[] = [
        {id: 71, name: 'Formato PDF 1'},
        {id: 72, name: 'Formato PDF PdM'},
    ];

    const changeIndex = (index: number): void => {
        setIndex(index);
        props.setDisplay(index);
    }

    function selectBBCode(): void { 
        setIndex(11);
        props.setDisplay(11);
    }

    function selectDiscord(): void {
        setIndex(2);
        props.setDisplay(2);
    }

    function selectHTML(): void {
        setIndex(31);
        props.setDisplay(31);
    }

    function selectText(): void {
        setIndex(4);
        props.setDisplay(4);
    }

    function selectWikiText(): void {
        setIndex(5);
        props.setDisplay(5);
    }
    
    function selectPDFCode(): void { 
        setIndex(71);
        props.setDisplay(71);
    }

    function selectWhatsApp(): void {
        setIndex(6);
        props.setDisplay(6);
    }

    return <>
    <section id=''>
        {/** Botões de opções de extração */}
        {/* PDFs */}
        <MultiExtractOpt 
        title       ="PDF"
        optionList  ={pdfOptions}
        isSelected  ={pdfIndexes.includes(currIndex)}
        setSelected ={selectPDFCode}
        changeIndex ={changeIndex}
        />
        <div className="grid grid_column">
            <section className="grid">
                {/* BB Code */}
                <MultiExtractOpt 
                title       ="BB Code"
                optionList  ={bbOptions}
                isSelected  ={bbIndexes.includes(currIndex)}
                setSelected ={selectBBCode}
                changeIndex ={changeIndex}
                />

                {/* Discord */}
                <div className="extract_option">
                    <button onClick={() => selectDiscord()}>Discord</button>
                </div>
                
                {/* HTML */}
                <MultiExtractOpt 
                title       ="HTML"
                optionList  ={htmlOptions}
                isSelected  ={htmlIndexes.includes(currIndex)}
                setSelected ={selectHTML}
                changeIndex ={changeIndex}
                />

                
            </section>
            <section className="grid_display flex_start">
                {/* Texto */}
                <div className="extract_option">
                    <button onClick={() => selectText()}>Texto</button>
                </div>
                {/* Wikitext */}
                <div className="extract_option">
                    <button onClick={() => selectWikiText()}>WikiText</button>
                </div>
                {/* WhatsApp */}
                <div className="extract_option">
                    <button onClick={() => selectWhatsApp()}>WhatsApp</button>
                </div>
            </section>
        </div>
    </section>
    </>;
}