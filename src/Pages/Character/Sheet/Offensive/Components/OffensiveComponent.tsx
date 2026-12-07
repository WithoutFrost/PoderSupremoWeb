import { ReactElement, useState } from "react";
import { Modifier } from "../../../../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, Power, StrengthEffect } from "../../../../../Types/CharactersTraits/Power";
import { containsModifier, getModifier, getModifierRank } from "../../../../../Utils/FindInCharacter/FindPower";
import { findDistance, findVolume } from "../../../../../Utils/FindRanksMeasures";
import { nameClamping } from "../../../../../Utils/StringUtils";
import { getBaseRank, typeOfPower } from "../../../../../Utils/TraitRendering/PowerRendering";
import DCBenchmarks from "./DCBenchmarks";

interface Props {
    name: string;
    power: Power;
    hitBonus: number;
    crit: number;
}

export default function OffensiveItemComponent(props: Props) {
    const [localPower]  = useState<Power>(props.power);
    const [crit]        = useState<number>(props.crit);
    const [hitBonus]    = useState<number>(props.hitBonus);

    const noBench: number[] = [5014, 5018, 5026];
    let powerRank: number = getBaseRank(localPower);
    
    /**
     * Pergunto se é Área e se não é Área Parcial ainda.
     * @returns {boolean} - Se é uma Área não-parcial.
    */
    function isAreaEffect(): boolean {
        if(!containsModifier(localPower, 10010)) return false;
        let areaMod: Modifier = getModifier(localPower, 10010)!;
        if(areaMod.parcial > 0) return false;
        else return true;
    }

    /**
     * Faço ajuste ao texto.
    */
    function savingThrowTreatment(): ReactElement {
        let difficultyClass: string = ``;

        // Se for Deflexão.
        if(localPower.effectID === 5014) {
            return <span>1d20 + {getBaseRank(localPower)} vs Acerto do Oponente</span>;
        }
        
        // Dano
        if(typeOfPower(localPower.effectID) === Damage 
        || typeOfPower(localPower.effectID) === StrengthEffect) {
            difficultyClass += `CD ${15 + powerRank}`;
        }
        else {
            difficultyClass += `CD ${10 + powerRank}`;
        }

        let savingThrow: string = ``;
        
        // Aflição
        if(typeOfPower(localPower.effectID) === Affliction) {
            savingThrow += `Resistido por ${localPower.resistedBy}, `;
            savingThrow += `Superado por ${(localPower as Affliction).overcomedBy}. `;
            // savingThrow += GetAfflictionConditions(localPower as Affliction);
        }
        else savingThrow += `Resistido por ${localPower.resistedBy}`;

        // Afeta Apenas Objetos: 10004.
        

        // Mover Objetos com Dano e/ou Arma Improvisada
        if(localPower.effectID === 5026) {
            let throwDmg: number = 0;
            // Arma Improvisada
            if(containsModifier(localPower, 502601)) {
                throwDmg += getModifierRank(localPower, 502601);
                savingThrow += `. Dano de Arremesso CD ${15 + powerRank + throwDmg} vs Resistência`;
            }
            // Dano
            if(containsModifier(localPower, 502602)) {
                savingThrow += `. Extra Dano CD ${15 + powerRank} vs Resistência`;
            }
        }
        
        // Afeta Objetos: 10005.        
        // Dependente de Sentidos: 11005.
        // Distância Reduzida: 11007.
        // Exige Teste: 11010.
        // Limitado: 11014.
        // Resistível: 11022.

        // Em textos extras, por Alcance e Alcance Estendido
        return <span>{difficultyClass +" "+ savingThrow}</span>;
    }


    function AreaTreatment(): string {
        // Área: 10010.
        let areaText: string = ``;
        let mod: (Modifier | undefined);
        let powerRank: number = getBaseRank(localPower);

        if(containsModifier(localPower, 10010)){
            let areaDesc: string;
            mod = getModifier(localPower, 10010)!;

            switch(mod.traitText){
                default: areaDesc = '.'; break;
                case "Cone": 
                    areaDesc = `de ${findDistance(mod.rank)} de altura, comprimento e largura`; 
                    break;
                case "Cilindro": 
                    areaDesc = `de ${findDistance(mod.rank - 1)} de raio e altura`;
                    break;
                case "Explosão": 
                    areaDesc = `de ${findDistance(mod.rank - 1)} de raio`;
                    break;
                case "Linha": 
                    areaDesc = `de ${findDistance(mod.rank - 3)} de largura por`
                    + ` ${findDistance(mod.rank - 1)}`;
                    break;
                case "Moldável": 
                    areaDesc = `de volume ${findVolume(mod.rank + 4)}`;
                    break;
                case "Nuvem": 
                    areaDesc = `de ${findDistance(mod.rank - 1)} de altura, comprimento e largura`;
                    break;
                case "Percepção": areaDesc = ""; break;
            }
            
            areaText += `CD ${10 + powerRank - mod.parcial} vs Esquiva para metade do efeito em Área ${mod.traitText} ${areaDesc}`;
            // Seletivo: 10033.
            if(containsModifier(localPower, 10033)) areaText += `. Seletivo`;
        }

        return areaText;
    }

    function Benchmarks(): ReactElement {
        let has4th: boolean = typeOfPower(localPower.effectID) === Damage || 
        (localPower.effectID === 5026) && containsModifier(localPower, 502602)
        || (localPower.effectID === 5023)
        || typeOfPower(localPower.effectID) === StrengthEffect;

        let conditions: string[] = [];

        // Se Aflição
        if(typeOfPower(localPower.effectID) === Affliction) {
            conditions.push( (localPower as Affliction).conditions.firstDegree );
            conditions.push( (localPower as Affliction).conditions.secondDegree );
            conditions.push( (localPower as Affliction).conditions.thirdDegree );
        }
        else if(typeOfPower(localPower.effectID) === Damage) {
            conditions.push('1 Pancada (-1 em testes contra Dano)' );
            conditions.push('+1 Pancada (cumulativo) e Tonto');
            conditions.push('+1 Pancada (cumulativo) e Abatido');
            conditions.push('+1 Pancada (cumulativo) e Inconsciente');
        }
        else if(localPower.effectID === 5023) {
            conditions.push('Pensamentos Superficiais' );
            conditions.push('Pensamentos Pessoais');
            conditions.push('Memória');
            conditions.push('Subconsciente');
        }

        if(!(noBench.includes(localPower.effectID))) {
            return <>
                <div className="offensive_item__benchmarks">
                    <DCBenchmarks 
                    ranks   = {powerRank} 
                    baseCD  = {has4th ? 15 : 10} 
                    isDamage= {has4th} 
                    conditions={conditions}
                    />
                </div>
            </>
        }
        else return <div className="grid_span4" />;
    }

    let areaModifier: (Modifier|undefined) = getModifier(localPower, 10010);
    let hasFullArea: boolean = false;
    if(areaModifier) {
        hasFullArea = areaModifier.parcial === powerRank;
    }

    return(<>
        <div>• <b>{nameClamping(localPower.name)}</b></div>
        {isAreaEffect() ? <div />
        : <div>{(localPower.rangeID < 3) ? 
            <>{(hitBonus > -1) ? <>+{hitBonus}</> : <>{hitBonus}</>} </> 
            : <>Percepção</>
        }</div>}
        
        {(hasFullArea || (localPower.rangeID > 2)) ?
        <div /> : <div>Crit {crit !== 0 ? <>{20-crit}-20</>:<>20</>}</div>}
        
        {/** Salvamento */}
        {savingThrowTreatment()}

        {/** Área */}
        {areaModifier && <div className="grid_span4"> <span>{AreaTreatment()}</span> </div>}

        {/** Salvamentos */}
        {Benchmarks()}
    </>);
}