import React, { useEffect, useState } from "react";
import { IDSeed } from "../../../../../Utils/IDGenerator";
import ImageField from "./Components/Images/ImageField";
import MainImageComponent from "./Components/MainIMG/MainImage";
import './style.css';

interface Props { 
    gallery: string[];
    onChange: (gallery: string[]) => void;
}

export default function GalleryPanel(props: Props) {
    const [mainIMG, setMainIMG] = useState<string>(props.gallery[0]);
    const [gallery, setGallery] = useState<string[]>(props.gallery);

    useEffect(() => {
        setMainIMG(props.gallery[0]);
        setGallery([...props.gallery]);
    }, [props]);

    const addImageSpace = () => {
        let tempGallery: string[] = gallery;
        tempGallery.push("");
        setGallery([...tempGallery]);
    }

    function lastSpaceEmpty(): boolean {
        let tempGallery: string[] = gallery;
        let lastElement: string = tempGallery.slice(-1)[0];
        if(lastElement.length === 0) return true;
        return false;
    }
    
    const changeMain = (imgURL: string) => {
        let tempGallery: string[] = props.gallery;
        tempGallery[0] = imgURL;
        props.onChange(tempGallery);
    }

    const removeMain = () => {
        let tempGallery: string[] = props.gallery;
        if(tempGallery.length === 1) tempGallery[0] = '';
        else tempGallery.shift();
        props.onChange(tempGallery);
    }

    const switchMain = (index: number) => {
        let tempGallery: string[] = props.gallery;
        let indexIMG: string = tempGallery[index];
        tempGallery[index] = tempGallery[0];
        tempGallery[0] = indexIMG;
        props.onChange(tempGallery);
    }

    const changeImg = (imgURL: string, index: number): void => {
        let tempGallery: string[] = props.gallery;
        tempGallery[index] = imgURL;
        props.onChange(tempGallery);
    }

    const removeIMG = (index: number): void => {
        let tempGallery: string[] = props.gallery;
        tempGallery.splice(index, 1);
        props.onChange(tempGallery);
    }

    return(<>
        <div className="gallery_panel">
            <span className={"sidePanelTitles"}>Imagem do Personagem</span>
            <MainImageComponent 
            imgURL  ={mainIMG} 
            onChange={changeMain} 
            removeIMG={removeMain}
            />
            
            <span className={"sidePanelTitles"} id="gallery_panel__title">Galeria</span>
            <section className="gallery_grid">
                {gallery.slice(1).map(
                    (elem, index) => <React.Fragment key={index+`${IDSeed()}`}>
                    <div className="gallery_item">
                        <ImageField 
                        index   ={index + 1}
                        urlPath ={elem} 
                        makeMain={switchMain}
                        onChange={changeImg}
                        removeIMG={removeIMG}
                        />
                    </div>
                    </React.Fragment>
                )}
            </section>
            <button 
            id      ="add_img__bt" 
            title   ="Adicionar Imagem"
            onClick ={addImageSpace}
            disabled={lastSpaceEmpty()}
            >
                +
            </button>
        </div>
    </>);
}