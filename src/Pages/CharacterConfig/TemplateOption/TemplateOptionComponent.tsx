import { ReactElement } from "react";
import { CharTemplate } from "../../../Database/Templates";
import './style.css';

type templateProps = {
    template: CharTemplate,
    onSelected: any,
    isSelected: boolean,
    maxPoints: number,
}

const robotTemplates: number[] = [1, 11, 18, 19, 20, 21];

export default function TemplateOptionComponent(props: templateProps): ReactElement {
    const template: CharTemplate = props.template;

    /**
     * Informo a classe correta para exibição do Template Option.
     * Caso esteja inválida ou então desabilitada.
     * @returns {string} String com nome da Classe para o Template Option.
    **/
    function templateClass(): string {
        let extraClass: string = "";
        //if(props.isSelected) extraClass = "temp__selected";
        if(template.points >= props.maxPoints) extraClass = "temp__invalid";
        if(!template.avaliable) extraClass = "temp__disabled";
        return `config_page__template_item ${extraClass}`;
    }
    
    /**
     * Seleciona o template, se disponível.
    **/
    const selectTemplate = (): void => {
        if(template.avaliable) props.onSelected(template.id);
    }

    return <>
    <div className={templateClass()} onClick= {selectTemplate}>
        <div>
            <span>{template.name}</span>
            <span style={{float: 'right'}}>{template.points} PPs</span>
        </div>
        <input 
        type    = {'checkbox'}
        checked = {props.isSelected} 
        onChange= {selectTemplate}
        />
        <p>{template.description}</p>
        <div className={(template.points >= props.maxPoints) ? '' : 'vis_hidden'}>
            <span>Você não tem pontos suficientes para esse template.</span>
        </div>
    </div>
    </>;
}