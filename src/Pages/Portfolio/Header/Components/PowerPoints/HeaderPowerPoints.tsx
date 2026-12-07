import { ReactElement } from "react";
import Character from "../../../../../Types/Character";
import { getJournalPowerPoints } from "../../../../../Utils/FindInCharacter/FindTrait";
import { abilitiesSpent, advantagesSpent, defensesSpent, powersSpent, skillsSpent, totalCharacterSpent } from "../../../../../Utils/GetPoints";

interface Props {
    currentDisplay: Character;
}

export default function HeaderPowerPoints(props: Props): ReactElement {

    function maxTotalPPs(): number {
        return props.currentDisplay.totalPoints + getJournalPowerPoints(props.currentDisplay);
    }

    return <>
    <section className="port-character-points">
        <span 
        className   = {'char-points-title'} 
        data-tip    = {'Pontos de Personagem'}
        data-class  = {'def_toolTipText'}
        >
            PP
        </span>
        <div className="char-points" data-html={true}
        data-tip={
            `<p>Pontos Gastos/Total</p>`
            + `<p>• <b>Habilidades:</b> ${abilitiesSpent(props.currentDisplay)}</p>`
            + `<p>• <b>Defesas:</b> ${defensesSpent(props.currentDisplay)}</p>`
            + `<p>• <b>Perícias:</b> ${skillsSpent(props.currentDisplay)}</p>`
            + `<p>• <b>Vantagens:</b> ${advantagesSpent(props.currentDisplay)}</p>`
            + `<p>• <b>Poderes:</b> ${powersSpent(props.currentDisplay)}</p>`
        } 
        data-class={'def_toolTipText'}
        >
            {(props.currentDisplay.isPC) 
            ? <>{totalCharacterSpent(props.currentDisplay)}/{maxTotalPPs()}</>
            : <>{totalCharacterSpent(props.currentDisplay)}</>}
        </div>
    </section>
    </>;
}