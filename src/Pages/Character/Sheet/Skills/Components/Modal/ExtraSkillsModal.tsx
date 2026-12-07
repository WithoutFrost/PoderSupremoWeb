import { useState } from "react";
import { _ExtendedSkills } from "../../../../../../Database/Skills";
import ListedExtraSkill from "./ListedExtraSkill";

type selectSkill = { onChange: any }

export default function ExtraSkillsModal(props: selectSkill) {
    const [description, setDescription] = useState<string>("");

    function selectedSkill (id: number) { props.onChange(id); }

    function showDescription (id: number): void {
        let noIntDescription: string = _ExtendedSkills[5][1].replace('<p><small>Intelecto – Apenas Treinado</small></p>', '');
        switch(id) {
            default: break;
            case 1: setDescription(_ExtendedSkills[5][1]); break;
            case 2: setDescription(_ExtendedSkills[2][1]); break;
            case 3: setDescription(_ExtendedSkills[3][1]); break;
            case 4: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Força.</p>` + noIntDescription); break;
            case 5: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Vigor.</p>` + noIntDescription); break;
            case 6: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Agilidade.</p>` + noIntDescription); break;
            case 7: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Destreza.</p>` + noIntDescription); break;
            case 8: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Luta.</p>` + noIntDescription); break;
            case 9: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Prontidão.</p>` + noIntDescription); break;
            case 10: setDescription(`<p style='font-weight: bold; font-style: italic'>Esta perícia de Especialidade usa como base suas graduações em Presença.</p>` + noIntDescription); break;
        }
    }

    return(<>
        <div className="add_trait_modal">
            <div className="add_trait_wrapper">
                {/** Talvez precise por um Div de Title aqui */}                
                <div className="add_trait_wrapper__list">
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade"
                    addSkill    = {() => selectedSkill(1)}
                    mouseOver = {() => showDescription(1)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Combate A Distância"
                    addSkill    = {() => selectedSkill(2)}
                    mouseOver = {() => showDescription(2)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Combate Corpo-a-corpo"
                    addSkill    = {() => selectedSkill(3)}
                    mouseOver = {() => showDescription(3)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (FOR)"
                    addSkill    = {() => selectedSkill(4)}
                    mouseOver = {() => showDescription(4)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (VIG)"
                    addSkill    = {() => selectedSkill(5)}
                    mouseOver = {() => showDescription(5)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (AGI)"
                    addSkill    = {() => selectedSkill(6)}
                    mouseOver = {() => showDescription(6)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (DES)"
                    addSkill    = {() => selectedSkill(7)}
                    mouseOver = {() => showDescription(7)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (LUT)"
                    addSkill    = {() => selectedSkill(8)}
                    mouseOver = {() => showDescription(8)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (PRO)"
                    addSkill    = {() => selectedSkill(9)}
                    mouseOver = {() => showDescription(9)} 
                    />
                    <ListedExtraSkill
                    skillName   ="Adicionar Especialidade (PRE)"
                    addSkill    = {() => selectedSkill(10)}
                    mouseOver = {() => showDescription(10)} 
                    />
                </div>
            </div>
            <div className="add_trait_wrapper__description" dangerouslySetInnerHTML={{__html: description}} />
        </div>
    </>);
}