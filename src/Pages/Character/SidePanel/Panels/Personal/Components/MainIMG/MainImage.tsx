import { ReactElement, useEffect, useRef, useState } from "react";
import SeeBiggerBT from "../Images/Components/SeeBiggerButton";
import './style.css';

interface Props {
    imgURL: string;
    onChange: any;
    removeIMG: () => void;
}

export default function MainImageComponent(props: Props): ReactElement {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [mainIMG, setMainIMG] = useState<string>(props.imgURL);

    useEffect(() => { setMainIMG(props.imgURL); }, [props.imgURL]);
    
    function readImage(evt: any) {
        let tgt = evt.target, files = tgt.files;

        // FileReader support
        if (FileReader && files && files.length) {
            let fr = new FileReader();
            let imgPath: string = '';
            fr.onload = () => { 
                imgPath = fr.result as string;
                // setMainIMG(imgPath); 
                props.onChange(imgPath);
            }
            fr.readAsDataURL(files[0]);
        }
    }

    function handleFileInputChange() {
        if (fileInputRef.current && fileInputRef.current.files && fileInputRef.current.files.length) {
            readImage({ target: fileInputRef.current });
        }
    }

    return <>
        <input 
        type    ="file" 
        id      ="main_image" 
        ref     = {fileInputRef}
        onChange={handleFileInputChange}
        style   ={{display: 'none'}} 
        accept  ="image/png, image/jpeg" 
        />
        {(mainIMG === "") ? 
        <div id="main_image--empty">
            <button><label htmlFor="main_image">Adicionar Imagem</label></button>
        </div> 
        : <>
        <div id="main_image--occupied">
            <section className="grid_column">
                <label htmlFor="main_image">
                    <img src={mainIMG} alt='Imagem Principal' id="main_image__img" />
                </label>
                <section className="grid_display">
                    <SeeBiggerBT imgURL={mainIMG} />
                    <button 
                    title="Remover Imagem" 
                    className="img_fieldBT"
                    onClick={() => props.removeIMG()}>X</button>
                </section>
            </section>
            <span>Clique na imagem para trocar</span>
        </div>
        </>}
    </>
}