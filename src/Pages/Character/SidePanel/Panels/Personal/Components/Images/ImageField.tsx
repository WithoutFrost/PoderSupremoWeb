import { useRef, useState } from 'react';
import MakeMainBt from './Components/MakeMainButton';
import SeeBiggerBT from './Components/SeeBiggerButton';
import './style.css';

interface Props {
    index: number;
    urlPath: string;
    makeMain: (index: number) => void;
    onChange: (imgURL: string, index: number) => void;
    removeIMG: (index: number) => void
}

export default function ImageField(props: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [url, setURL] = useState<string>(props.urlPath);

    function readImage(evt: any) {
        let tgt = evt.target, files = tgt.files;

        if (FileReader && files && files.length) {
            let fr = new FileReader();
            let imgPath: string = '';
            fr.onload = () => { 
                imgPath = fr.result as string;
                setURL(imgPath); 
                props.onChange(imgPath, props.index);
            }
            fr.readAsDataURL(files[0]);
        }
    }

    const removeIMG = () => { props.removeIMG(props.index); }

    function handleFileInputChange() {
        if (fileInputRef.current && fileInputRef.current.files && fileInputRef.current.files.length) {
            readImage({ target: fileInputRef.current });
        }
    }

    return(<>
        <input 
        type    = "file" 
        id      = {`image${props.index}`} 
        ref     = {fileInputRef}
        onChange={handleFileInputChange}
        style   = {{display: 'none'}} 
        accept  = "image/png, image/jpeg" 
        />
        {(url === "") ? 
            <div className='vacant_image'>
                <button><label htmlFor={`image${props.index}`}>Adicionar imagem</label></button>
                {/* <button onClick={removeIMG}>Remover Campo</button> */}
            </div> 
            : <>
            <div className='occupied_img_block'>
                
                {/* Campo exibido antes de passar mouse por cima */}
                <section className='img_field'>
                    <label htmlFor={`image${props.index}`} title="Trocar Imagem">
                        <img src={url} alt='' className="character_image__thumb" />
                    </label>
                    <fieldset>
                        <MakeMainBt index={props.index} makeMain={props.makeMain} />
                        <SeeBiggerBT imgURL={url} />
                        <button 
                        title='Remover Imagem'
                        onClick={removeIMG}>
                            X
                        </button>
                    </fieldset>
                </section>
            </div>
        </>}
    </>);
}