import { ReactElement, useEffect, useState } from "react";
import { Damage, MultiplePowers, Power, PowerArray } from "../../../../../../../Types/CharactersTraits/Power";
import { nameClamping } from "../../../../../../../Utils/StringUtils";
import { powerRankDisplay, typeOfPower } from "../../../../../../../Utils/TraitRendering/PowerRendering";
import { sortTraitList } from "../../../../../../../Utils/TraitRendering/TraitsRendering";

interface Props { 
    powerList: Power[];
    isAlternates: boolean;
}

export default function ListPowers(props: Props): ReactElement {
    const [list, setList] = useState<Power[]>(sortTraitList(props.powerList));

    useEffect(() => { setList(sortTraitList(props.powerList)); }, [props]);

    /**
     * Informa se deve apresentar as graduações do Poder.
     * @param {Power} power
     * @returns {boolean}
    */
     function showRanks(power: Power): boolean {
        return !(typeOfPower(power.effectID) === PowerArray 
        || typeOfPower(power.effectID) === MultiplePowers);
    }

    /**
     * Informa a classe correta para listagem de Efeito Alternativo, conforme estar habilitado ou desabilitado.
     * @param {Power} power 
     * @returns {string} 
    **/
    function listedClass(isActive: boolean): string {
        let type: string = (props.isAlternates) ? 'listed_AltEffect' : 'listed_multiPower'
        if(isActive) return type;
        return (type+'--disabled');
    }

    if(list.length === 0) return <></>;

    return <>
    <div className="listedPower__content">
        {list.map((power: Power) => 
            <div className={listedClass(power.isActive)} key={power.id}>
                {nameClamping(power.name, 30)}
                {/** Não mostrar graduações quando são estruturas */}
                {showRanks(power) && <>{" "}{powerRankDisplay(power)}
                </>}
                <span className="floatR">
                    {props.isAlternates ? 'Efeito alternativo' : 'Poder'}
                </span>
            </div>)}
    </div>
    </>;
}