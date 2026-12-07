import { ReactElement } from "react";
import { AttackData } from "../../Utils/Types/CharacterDataTypes";

export default function PdMSAttackRender(attack: AttackData): ReactElement {
    let hitDisplay: string = (attack.hitBonus >= 0) ? `+${attack.hitBonus}` : `${attack.hitBonus}`;
    let critDisplay: string = (attack.crit === 20) ? 'Crit 20' : `Crit ${attack.crit}-20`;

    let hasFirstDegree: boolean = !!(attack.firstDegree && attack.firstDegree.length > 0);
    let hasSecondDegree: boolean = !!(attack.secondDegree && attack.secondDegree.length > 0);
    let hasThirdDegree: boolean = !!(attack.thirdDegree && attack.thirdDegree.length > 0);
    let hasConditions: boolean = hasFirstDegree || hasSecondDegree || hasThirdDegree;

    const arrengeConditions = (): ReactElement[] => {
        let details: ReactElement[] = [];
        if(hasFirstDegree)  details.push(<><b>1º Grau</b>: {attack.firstDegree!}</>)
        if(hasSecondDegree) details.push(<><b>2º Grau</b>: {attack.secondDegree!}</>)
        if(hasThirdDegree)  details.push(<><b>3º Grau</b>: {attack.thirdDegree!}</>)
        return details;
    }

    let rangeName: string = '';
    switch(attack.range) {
        default: 
        case 1: rangeName = 'Perto'; break;
        case 2: rangeName = 'À Distância'; break;
        case 3: rangeName = 'Percepção'; break;
    }

    let conditionsDisplay: ReactElement[] = arrengeConditions();

    return <>
        <b>{attack.parentName.length > 0 && <>{attack.parentName} | </>}{attack.name}:</b> {attack.effect} ({rangeName})
            
        {(!attack.isFullArea && attack.range < 3) && <>, Bônus Acerto {hitDisplay}, {critDisplay}</>}

        {(attack.resistedBy.length > 0 && attack.resistedBy !== 'Nenhum') && <> • CD {attack.cd} vs. {attack.resistedBy}</>}
        {(attack.overcomedBy && attack.overcomedBy.length > 0) && <>, Superador por {attack.overcomedBy}</>}
        
        {attack.isArea && <>, CD {10 + attack.areaRanks} vs Esquiva para metade do efeito (Área {attack.areaDescription})</>}
        
        {hasConditions && <> ({conditionsDisplay.map((elem: ReactElement, index: number) => <>
            {elem}{(index !== conditionsDisplay.length - 1) && <>{", "}</>}
            </>)}
        )</>}
    </>;
}