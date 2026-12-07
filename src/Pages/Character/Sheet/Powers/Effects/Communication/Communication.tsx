import { useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import './style.css';

type powerProps = { power: Power, onChange: any }

export default function CommunicationComponent (props: powerProps) {
    const [affectedSense, setAffectedSense] = useState<string>(GetSense());
    const [senseDescription, setSenseDescription] = useState<string>(GetSenseDescription());

    /**
     * Informo o tipo de sentido.
     * @returns {string} - Tipo de Sentido (Ex. Visual, Mental, etc.)
    */
    function GetSense(): string {
        let senseTraits: string[] = props.power.affectedTrait.split(' • ');
        if(senseTraits.length < 2) return '';
        return senseTraits[0];
    }

    /**
     * Informo a descrição do Sentido selecionado.
     * @returns {string} - Descrição do Sentido (Ex: Fibra ótica, rádio FM, etc.)
    */
    function GetSenseDescription(): string {
        let senseTraits: string[] = props.power.affectedTrait.split(' • ');
        if(senseTraits.length < 2) return '';
        return senseTraits[1];
    }

    /**
     * Altera o Sentido Afetado.
     * @param {any} e - e de Evento. Select.
    */
    const changeAffectedSense = (e: any) => { 
        let tempPower = props.power;
        let senseType = e.target.value;
        setAffectedSense(senseType);
        tempPower.affectedTrait = senseType +"-"+ senseDescription;
        props.onChange(tempPower);
    }

    /**
     * Altera a descrição do Sentido Afetado.
     * @param {any} e - e de Evento. Select.
    */
    const changeSenseDescription = (e: any) => { 
        let tempPower = props.power;
        let senseDesc = e.target.value;
        setSenseDescription(senseDesc);
        tempPower.affectedTrait = affectedSense +" • "+ senseDesc;
        props.onChange(tempPower);
    }

    return(<>
        <div className="communication_senses__field">
            <div><b>SENTIDOS:</b></div>
            <div className="grid_span2">
                <select onChange={changeAffectedSense} value={affectedSense}
                className   = "sense_selection">
                    <option value={""} disabled={true}>-Selecione um Sentido-</option>
                    <option value="Audição">Audição</option>
                    <option value="Mental">Mental</option>
                    <option value="Olfato">Olfato</option>
                    <option value="Rádio">Rádio</option>
                    <option value="Tato">Tato</option>
                    <option value="Visão">Visão</option>
                </select>
            </div>
            <div className="grid_span2">
                <input 
                type        = "text" 
                placeholder = "Descrição do sentido..."
                value       = {senseDescription}
                onChange    = {(e: any) => setSenseDescription(e.target.value)}
                onBlur      = {changeSenseDescription}
                style       = {{width: '100%'}}
                className   = "sense_selection"
                />
            </div>
        </div>
    </>);
}