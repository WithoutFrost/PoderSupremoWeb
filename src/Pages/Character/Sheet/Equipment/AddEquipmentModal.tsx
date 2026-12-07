import { ReactElement, useState } from 'react';
import FilterHeader from '../../../../Components/Filter_Field/FilterHeader';
import { Equipment, ListedEquipment } from '../../../../Types/CharactersTraits/Equipment';
import ArmorsModal from './Modals/Armors';
import GeneralEquipModal from './Modals/GeneralEquipment';
import HeadquartersModal from './Modals/Headquarters';
import VehiclesModal from './Modals/Vehicles';
import WeaponryModal from './Modals/Weaponry';
import './style.css';

interface Props {
    addCopied?: any;
    onSelected: any;
    filterList?: number[];
}

export default function AddEquipmentModal(props: Props) {
    const [filterText, setFilterText] = useState<string>("");
    const [hoverEquip, setHoverEquip] = useState<Equipment|undefined>(undefined);
    const [index, setIndex] = useState<number>(0);

    const addEquipment = (equip: ListedEquipment) => { props.onSelected(equip); }
    const addCopied = (equip: Equipment) => { props.addCopied(equip); }

    function renderOptions(): ReactElement {
        switch(index) {
            default: return <></>;
            // Equipamentos Gerais.
            case 0: return <GeneralEquipModal 
            filterText= {filterText} 
            addCopied = {addCopied}
            addItem   = {addEquipment} 
            equipToDescription={setHoverEquip} 
            />;
            // Armaduras
            case 1: return <ArmorsModal 
            filterText={filterText} 
            addItem   ={addEquipment} 
            equipToDescription={setHoverEquip} 
            />;
            // Armas
            case 2: return <WeaponryModal 
            filterText={filterText} 
            addItem={addEquipment} 
            equipToDescription={setHoverEquip} 
            />;
            // Quartéis-Generais
            case 3: return <HeadquartersModal 
            filterText={filterText} 
            addItem={addEquipment} 
            equipToDescription={setHoverEquip} 
            />;
            // Veículos
            case 4: return <VehiclesModal 
            filterText={filterText} 
            addItem={addEquipment} 
            equipToDescription={setHoverEquip} 
            />;
        }
    }

    return(<>
        <div className="add_equipment_modal">
            <header className='grid_column'>
                <button 
                data-tip = {`A maioria dos itens de equipamento geral concedem Características ou outros efeitos menores.`}
                data-class={`def_toolTipText`}
                onClick ={() => setIndex(0)} 
                className={`def_fs ${index === 0 && 'equip_tab--selected'}`}
                >
                    Equipamentos Gerais
                </button>
                <button 
                data-tip = {`Com tantas armas e ataques superpoderosos por rodada, os personagens podem precisar de armadura para se proteger.`}
                data-class={`def_toolTipText`}
                onClick ={() => setIndex(1)} 
                className={`def_fs ${index === 1 && 'equip_tab--selected'}`}
                >
                    Armaduras
                </button>
                <button 
                data-tip = {`Armas de vários tipos são comuns tanto para heróis quanto para vilões. Elas variam de armas de combate corpo-a-corpo a armas de ataque à distância como arcos ou armas de fogo.`}
                data-class={`def_toolTipText`}
                onClick ={() => setIndex(2)} 
                className={`def_fs ${index === 2 && 'equip_tab--selected'}`}
                >
                    Armamentos
                </button>
                <button 
                data-tip = {`Seja uma caverna subterrânea, os últimos andares de um arranha-céu, um satélite em órbita ou uma base na Lua, muitos heróis e vilões têm seu próprio quartel-general secreto (ou nem tão secreto assim).`}
                data-class={`def_toolTipText`}
                onClick ={() => setIndex(3)} 
                className={`def_fs ${index === 3 && 'equip_tab--selected'}`}
                >
                    Quarteis-Generais
                </button>
                <button 
                data-tip = {`Nem todos os heróis podem voar (ou se teleportar, ou correr a supervelocidade...). Às vezes, os heróis usam veículos para ir de um lado a outro. Veículos são usados principalmente para transporte, mas podem ter outras capacidades — como armas — que os tornam úteis em outras situações.`}
                data-class={`def_toolTipText`}
                onClick ={() => setIndex(4)} 
                className={`def_fs ${index === 4 && 'equip_tab--selected'}`}
                >
                    Veículos
                </button>
            </header>
            <div className='equip_modal__wrapper'>
                <div className="grid_display">
                    <FilterHeader text={filterText} changeText={setFilterText} />
                    <div className="equip_list_column"> <>{renderOptions()}</> </div>
                </div>
                <div className="equip_modal__description">
                    {hoverEquip && <>{hoverEquip.descriptionElement}</>}
                </div>
            </div>
        </div>
    </>);
}