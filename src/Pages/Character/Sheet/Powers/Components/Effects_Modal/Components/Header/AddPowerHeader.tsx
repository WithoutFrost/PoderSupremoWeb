import { ReactElement } from "react";
import './style.css';

interface Props {
    currentList: number;
    powerTab: boolean;
    changeTab: (isPowerTab: boolean) => void;
    changeList: (index: number) => void;
}

export default function AddPowerHeader(props: Props): ReactElement {
    
    return <>
    <header className="effect_tab_header">
        <button 
        // id          = {`effect_select_button`}
        onClick     = {() => props.changeTab(true)} 
        data-tip    = {'Troque para Efeitos.'}
        data-class  = {'def_toolTipText'}
        className   = {`add_pwr__tab_btn tab_left ${(props.powerTab) && 'effct_selected'}`}
        >
            Efeitos
        </button>

        {props.powerTab ? <>
        <button 
        // id          = {`power_select_button`}
        className   = {"add_pwr__tab_btn tab_right"}
        onClick     = {() => props.changeTab(false)} 
        data-tip    = {'Troque para Poderes Prontos.'}
        data-class  = {'def_ToolTipText'}
        >
            Poderes Prontos
        </button>
        </>
        : <>
        <select 
        value       ={props.currentList} 
        className   ="add_power__selection"
        onChange    ={(e: any) => props.changeList(Number(e.target.value))}
        >
            <option value={0}>Todos</option>
            <option value={1}>Básico</option>
            <option value={2}>Aéreos</option>
            <option value={3}>Animais</option>
            <option value={4} disabled={true}>Aquáticos</option>
            <option value={5}>Blindados</option>
            <option value={6} disabled={true}>Cinéticos</option>
            <option value={7} disabled={true}>Climáticos</option>
            <option value={8} disabled={true}>Congelantes</option>
            <option value={9}>Cósmicos</option>
            <option value={10} disabled={true}>Dimensionais</option>
            <option value={11}>Elementais</option>
            <option value={12} disabled={true}>Elétricos</option>
            <option value={13}>Flamejantes</option>
            <option value={14}>Força</option>
            <option value={15}>Gravidade</option>
            <option value={16} disabled={true}>Ilusórios</option>
            <option value={17} disabled={true}>Invocação</option>
            <option value={18} disabled={true}>Luminosos</option>
            <option value={19} disabled={true}>Mágicos</option>
            <option value={20} disabled={true}>Magnéticos</option>
            <option value={21}>Marciais</option>
            <option value={22}>Mentais</option>
            <option value={23}>Meta-Poderes</option>
            <option value={24} disabled={true}>Mortais</option>
            <option value={25} disabled={true}>Radioativos</option>
            <option value={26} disabled={true}>Sensoriais</option>
            <option value={27} disabled={true}>Sombrios</option>
            <option value={28} disabled={true}>Sonhos</option>
            <option value={29} disabled={true}>Sônicos</option>
            <option value={30} disabled={true}>Sorte</option>
            <option value={31}>Talentos</option>
            <option value={32} disabled={true}>Tamanho e Massa</option>
            <option value={33}>Tecnológicos</option>
            <option value={34} disabled={true}>Teleporte</option>
            <option value={35}>Temporais</option>
            <option value={36} disabled={true}>Terra</option>
            <option value={37}>Transformação</option>
            <option value={38} disabled={true}>Vida</option>
            <option value={39} disabled={true}>Vegetação</option>
            <option value={40}>Velocidade</option>
        </select>
        </>}
    </header>
    </>;
}