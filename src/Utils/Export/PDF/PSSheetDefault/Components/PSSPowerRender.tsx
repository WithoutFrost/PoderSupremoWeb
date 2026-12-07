import { ReactElement } from "react";
import { FeatData, EnhancedTraitData, ModifierData, PowerData, PowerOptionData } from "../../Utils/Types/CharacterDataTypes";
import PSSModifierRender from "./PSSModifierRender";
import PSSFeatRender from "./PSSFeatRender";

export default function PSSPowerRender(power: PowerData): ReactElement {
    
    // Abrir Parênteses
    let hasBenefits: boolean = power.powerBenefits.length > 0;

    let isDynamic: boolean = power.isDynamicEffect;
    let hasAffectedTrait: boolean = (power.affectedTrait !== "" && power.affectedTrait !== "Nenhum");
    let hasResistedBy: boolean = (power.resistedBy !== "" && power.resistedBy !== "Nenhum");
    
    let hasEnhancements: boolean = !!(power.enhancedTraits && power.enhancedTraits.length > 0);
    let hasEnhancedAdvantages: boolean = power.enhancedAdvantages.length > 0;
    
    let hasDescriptors: boolean = (power.descriptors.length > 0);
    let hasFlats: boolean = (power.flats.length > 0);
    let hasExtras: boolean = (power.extras.length > 0);
    let hasFlaws: boolean = (power.flaws.length > 0);

    let isRemovable: boolean = (power.removable > 0);

    // Aflição
    let hasFirstDegree: boolean = !!(power.firstDegree && power.firstDegree.length > 0);
    let hasSecondDegree: boolean = !!(power.secondDegree && power.secondDegree.length > 0);
    let hasThirdDegree: boolean = !!(power.thirdDegree && power.thirdDegree.length > 0);
    
    let isArray: boolean = power.effectID === 5042;

    const renderDetails = (): ReactElement[] => {
        const details: ReactElement[] = [];

        // É Removível
        if(isRemovable) details.push(<>{(power.removable === 1) ? <>Difícil de Remover</> : <>Fácil de Remover</>}</>);
        // É dinâmico
        if(isDynamic && !power.isAlternateEffect) details.push(<span>Dinâmico</span>);
        // Poder base do Arranjo
        if(isArray) details.push(<><b>Poder base:</b> {power.biggest}</>)
        // Afeta alguma característica
        if(hasAffectedTrait) details.push(<span>{power.affectedTrait}</span>)
        // Tem Resistência
        if(hasResistedBy) details.push(<span><b>Resistido por</b>: {power.resistedBy}</span>);

        // Tem opções de Poder
        if(power.powerOptions) {
            details.push(<>
                {power.powerOptions.map((elem: PowerOptionData, index: number) => <>
                    {elem.name}{elem.rank !== 1 && <> {elem.rank}</>}
                    {elem.traitText.length > 0 && <> [{elem.traitText}]</>}
                    {index !== (power.powerOptions!.length - 1) && <>{", "}</>}
                </>)}
            </>);
        }

        // É Aflição
        if(power.overcomedBy) {
            details.push(<span><b>Superador por</b>: {power.overcomedBy}</span>);
            if(power.variableDegree === 4) details.push(<>Todas Condições Variáveis</>);
            else {
                if(hasFirstDegree || power.variableDegree === 1) {
                    details.push(<><b>1º Grau:</b>{" "}
                    {(power.variableDegree === 1) ? 'Variável' : <>{power.firstDegree}</>}</>)
                }
    
                if((hasSecondDegree || power.variableDegree === 2) && power.limitedDegree! < 2) {
                    details.push(<><b>2º Grau:</b>{" "}
                    {(power.variableDegree === 2) ? 'Variável' : <>{power.secondDegree}</>}</>)
                }
    
                if((hasThirdDegree || power.variableDegree === 3) && power.limitedDegree! < 1) {
                    details.push(<><b>3º Grau:</b>{" "}
                    {(power.variableDegree === 3) ? 'Variável' : <>{power.thirdDegree}</>}</>)
                }
            }

        }
        
        // Modificadores Fixos
        if(hasFlats) details.push(<><b>Fixos</b>: {power.flats.map((elem: ModifierData, index: number) => <>
            <PSSModifierRender modifier={elem} isExtra={elem.extra} isFlat={true} />
            {(index !== (power.flats.length - 1)) && <>{", "}</>}
        </>)}</>);
        
        // Modificadores Extras
        if(hasExtras) details.push(<><b>Extras</b>: {power.extras.map((elem: ModifierData, index: number) => <>
            <PSSModifierRender modifier={elem} isExtra={elem.extra} isFlat={true} />
            {(index !== (power.extras.length - 1)) && <>{", "}</>}
        </>)}</>);
        
        // Modificadores Falhas
        if(hasFlaws) details.push(<><b>Falhas</b>: {power.flaws.map((elem: ModifierData, index: number) => <>
            <PSSModifierRender modifier={elem} isExtra={elem.extra} isFlat={true} />
            {(index !== (power.flaws.length - 1)) && <>{", "}</>}
        </>)}</>);

        // Modificações
        if(hasEnhancements) {
            details.push(<>
                <b>Modificações</b>: {power.enhancedTraits!.map((elem: EnhancedTraitData, index: number) => <>
                    {elem.trait} {elem.rank}
                    {(index !== (power.enhancedTraits!.length - 1)) && <>{", "}</>}
                </>)
            }</>);
        }

        if(hasEnhancedAdvantages) {
            details.push(<>
                <b>Vantagens</b>:{" "}
                {power.enhancedAdvantages.map((elem: FeatData, index: number) => <>
                    <PSSFeatRender {...elem} />{(index !== (power.enhancedAdvantages.length - 1)) && <>{", "}</>}
                </>)}
            </>);
        }
        
        // Descritores
        if(hasDescriptors) {
            details.push(<>
                <b>Descritores</b>: {power.descriptors.map((elem: string, index: number) => <>{elem}
                {(index !== (power.descriptors.length - 1)) && <>{", "}</>}</>)
            }</>);
        }

        return details;
    }

    let parenthesisDetails = renderDetails();

    return <>
        <div className="ps_power_item">
            {/* Efeito alternativo */}
            {power.isAlternateEffect ? (power.isDynamicEffect ? <>EAD: </> : <>EA: </>) : <></>}
            {/* Nome e Graduação */}
            <b>{power.name}</b>{(power.effect !== power.name) && <>: {power.effect}</>}
            {" "}{power.strengthBased && <>baseado em Força</>} {power.showRank && power.rank}{" "}
            
            {/* Mostrar Parênteses */}
            {parenthesisDetails.length > 0 && <>(
                {parenthesisDetails.map((elem: ReactElement, index: number) => <>
                    {elem}{(index !== (parenthesisDetails.length - 1)) && <>{". "}</>}
                </>)}
            )</>}
            
            {/* Pontuação */}
            {" "}• <b>{power.totalSpent} pontos</b>

            {/* Benefícios */}
            {hasBenefits && <ul> <li><span>{power.powerBenefits}</span></li> </ul>}
            
            {/* Tem opções de Poder e Benefícios */}
            {(power.powerOptions) && <ul>
                {power.powerOptions.filter((option, index, self) => 
                    index === self.findIndex((elem) => elem.name === option.name)
            )   .map(elem => (elem.benefits.length > 0) && <li><b>{elem.name}</b>: {elem.benefits}</li>)}
            </ul>}

            {/* Descrição */}
            {(power.description.length > 0) && <p><b>Descrição</b>: {power.description}</p>}

            {/* Tem Poderes */}
            {power.powers && <>
                <ul> {power.powers && <>{power.powers.map(elem => <li><PSSPowerRender {...elem} /></li>)}</>} </ul>
            </>}
        </div>
        {/* Efeitos Alternativos */}
        {(power.alternativeEffects.length > 0) && <>
            <ul> {power.alternativeEffects.map(elem => <li><PSSPowerRender {...elem} /></li>)} </ul>
        </>}
    </>;
}