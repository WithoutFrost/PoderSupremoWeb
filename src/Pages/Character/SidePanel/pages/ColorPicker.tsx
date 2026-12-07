import { ReactElement, useEffect, useState } from "react";
import { useTheme } from "../../../../Components/Context/SheetThemeProvider";
import Modal from "../../../../Components/Modals/Modal";

export default function ColorPickerPage(): ReactElement {
    const { theme, setTheme } = useTheme();
    const [showModal, setShow] = useState<boolean>(false);

    const [headerPriBC, setHeaderPriBC] = useState<string>(theme.headerBackgroundColorPri);
    const [headerSecBC, setHeaderSecBC] = useState<string>(theme.headerBackgroundColorSec);
    const [headerFC, setHeaderFC] = useState<string>(theme.headerTextColor);
    const [bodyBCPri, setBodyBCPri] = useState<string>(theme.bodyBackgroundColorPri);
    const [bodyBCSec, setBodyBCSec] = useState<string>(theme.bodyBackgroundColorSec);
    const [bodyFC, setBodyFC] = useState<string>(theme.bodyTextColor);

    useEffect(() => {
        setTheme({
            headerBackgroundColorPri: headerPriBC,
            headerBackgroundColorSec: headerSecBC,
            headerTextColor: headerFC,
            bodyBackgroundColorPri: bodyBCPri,
            bodyBackgroundColorSec: bodyBCSec,
            bodyTextColor: bodyFC,
        })
    }, [headerPriBC, headerSecBC, headerFC, bodyBCPri, bodyBCSec, bodyFC])

    const headerPriStyle: React.CSSProperties = {
        backgroundColor: theme.headerBackgroundColorPri,
        color: theme.headerTextColor
    }
    const headerSecStyle: React.CSSProperties = {
        backgroundColor: theme.headerBackgroundColorSec,
        color: theme.headerTextColor
    }
    const bodyStylePri: React.CSSProperties = {
        backgroundColor: theme.bodyBackgroundColorPri,
        color: theme.bodyTextColor,
    }

    const bodyStyleSec: React.CSSProperties = {
        backgroundColor: theme.bodyBackgroundColorSec,
        color: theme.bodyTextColor,
    }

    const styling: React.CSSProperties = {
        display: 'grid', 
        gridTemplateColumns: '70% 30%',
        alignContent: 'center', 
        padding: '10px', 
        color: '#eee',
        gap: '5px',
    }

    return <>
    <Modal show={showModal} title={'Alterar Cores'} onClose={() => setShow(false)} closeButton={true}>
        <div className="flex" style={{alignContent: 'center', padding: '8px'}}>
            <div style={styling}>
                <header>Fundo Cabeçalho Primário:</header>
                <input 
                type    = "color" 
                value   = {headerPriBC}
                name    = "Header BCPri" 
                id      = "headerBCPri" 
                onChange= {(e: any) => setHeaderPriBC(e.target.value)}
                />

                <header>Fundo Cabeçalho Secundário:</header>
                <input 
                type    = "color" 
                value   = {headerSecBC}
                name    = "Header FC" 
                id      = "headerFC" 
                onChange= {(e: any) => setHeaderSecBC(e.target.value)}
                />

                <header>Fonte Cabeçalho:</header>
                <input 
                type    = "color" 
                value   = {headerFC}
                name    = "Header BCSec" 
                id      = "headerBCSec" 
                onChange= {(e: any) => setHeaderFC(e.target.value)}
                />

                <header>Fundo Corpo Primária:</header>
                <input 
                type    = "color" 
                value   = {bodyBCPri}
                name    = "BodyPri BC" 
                id      = "BodyPriBC" 
                onChange= {(e: any) => setBodyBCPri(e.target.value)}
                />
                
                <header>Fundo Corpo Secundária:</header>
                <input 
                type    = "color" 
                value   = {bodyBCSec}
                name    = "BodySec BC" 
                id      = "BodySecBC" 
                onChange= {(e: any) => setBodyBCSec(e.target.value)}
                />

                <header>Fonte Corpo:</header>
                <input 
                type    = "color" 
                value   = {bodyFC}
                name    = "Body FC" 
                id      = "BodyFC" 
                onChange= {(e: any) => setBodyFC(e.target.value)}
                />

            </div>
            <div className="grid" style={{textAlign: 'center', width: '50%', padding: '0 10px'}}>
                <div style={headerPriStyle}>Cabeçalho 1</div>
                <div style={headerSecStyle}>Cabeçalho 2</div>
                <div style={bodyStylePri}>Corpo 1</div>
                <div style={bodyStyleSec}>Corpo 2</div>
            </div>
        </div>
    </Modal>
    <button onClick={() => setShow(true)}>Editar</button>
    </>;
}