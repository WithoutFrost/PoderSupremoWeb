import { _EffectManager } from "../../Database/Effects";
import { allEffectOptions } from "../../Database/EffectsOptions";
import { Effect } from "../../Types/CharactersTraits/Effect";
import { EffectOption, ListedEffectOption } from "../../Types/CharactersTraits/EffectOption";
import { Modifier } from "../../Types/CharactersTraits/Modifier";
import { Affliction, Damage, EnhancedExtra, EnhancedTrait, Morph, MultiplePowers, Power, PowerArray, PowerOptions, StrengthEffect, Summon, Variable } from "../../Types/CharactersTraits/Power";
import TextTrait from "../../Types/CharactersTraits/TextTrait";
import * as CopyFactory from "./CopyFactory";
import { IDSeed } from "../IDGenerator";
import TraitEnhancement from '../../Types/CharactersTraits/TraitEnhancement';
import * as ModFactory from "./ModifiersFactory";
import { _AllListedPowers } from "../PowerLists/DefaultPowersUtil";

const allEffects: Effect[] = _EffectManager.getAllEffects();

/**
* Cria um Poder a partir de seu Efeito.
* @param {Number} effect - ID ou nome do Efeito.
* @returns {Power|undefined} - Poder novo ou undefined se errado.
**/
export function createPower(effect: Number | string): (Power | undefined) {
    let effectObj: (Effect|undefined) = undefined;

    if(typeof effect === 'number') 
        effectObj = allEffects.find(elem => elem.id === effect);
    else effectObj = allEffects.find(elem => elem.name === effect);

    return (effectObj) ? buildPower(effectObj) : undefined;
}

/**
* Monta um Poder a partir de seu Efeito.
* @param {Effect} effect Efeito de Poder.
* @returns {Power}
**/
function buildPower(effect: Effect): Power {
    let effectID: Number = effect.id;
    let power: Power;

    switch(effectID){
        default: return new Power(effect);
        case 5001: return new Affliction(effect);
        case 5003:
        case 5004: 
        case 5007: 
        case 5009: 
        case 5020: 
        case 5027: 
        case 5035: return new PowerOptions(effect);
        case 5022: return new Summon(effect);
        case 5025: return new Morph(effect);
        case 5006: return new EnhancedTrait(effect);
        case 5013: return new Damage(effect);
        case 5038: return new Variable(effect);
        case 5042: return new PowerArray(effect);
        case 5043: 
            power = new MultiplePowers(effect); 
            power.removable = 1;
            return power;
        case 5048:
        case 5045: 
        case 5046: return new MultiplePowers(effect);
        case 5047: return new StrengthEffect(effect);
        case 5049: return new EnhancedExtra(effect);
    }
}

/**
* Cria uma nova Opção de Efeito.
* @param {number} optionID ID de Opção de Efeito.
* @returns {EffectOption}
**/
export function createEffectOption(optionID: number, effectText: string = ''): EffectOption {
    let option: EffectOption;
    let listedOpt: ListedEffectOption;
    let optionsList: ListedEffectOption[] = allEffectOptions;
    listedOpt = optionsList.find(elem => elem.id === optionID)!;
    option = new EffectOption(listedOpt);
    if(option.hasTrait) option.traitText = effectText;
    option.instanceID = IDSeed();
    return option;
}

/**
* Retorna um Poder da Lista de Poderes prontos como novo.
* @param {number} powerID ID do Poder.
* @returns {Power} Novo Poder.
**/
export function createPowerFromList(powerID: number): Power {
    let list: Power[] = _AllListedPowers;
    let copiedPower: (Power|undefined) = list.find(elem => elem.id === powerID);
    if(!copiedPower) throw 'Poder Listado não encontrado';
    copiedPower = CopyFactory.copyPowerAsNew(copiedPower);
    return copiedPower;
}

/**
* Cria um novo poder de Arranjo.
* @param {string} powerName Nome para o Poder.
* @returns {PowerArray} Novo poder Arranjo.
**/
export function createArray(powerName: string = "Arranjo", ...powers: Power[]): PowerArray {
    let powerArray: PowerArray = buildPower(_EffectManager.getArray()) as PowerArray;
    powerArray.name = powerName;
    for(let power of powers) {
        power.isAlternateEffect = true;
        power.isActive = false;
    }
    powerArray.alternateEffects = [...powers];
    return powerArray;
}

/**
* Cria um novo poder de Dispositivo.
* @param {string} powerName Nome para o Poder.
* @param {number} removableType Nível de Removível.
* @returns {MultiplePowers} Novo poder de Dispositivo.
**/
export function createDevice(powerName: string, removableType: number = 1, ...powers: Power[]): MultiplePowers {
    let device: MultiplePowers = buildPower(_EffectManager.getDevice()) as MultiplePowers;
    device.name = powerName;
    device.removable = removableType;
    device.powers = [...powers];
    return device;
}

/**
* Cria um novo poder de Múltiplos Efeitos.
* @param {string} powerName Nome para o Poder.
* @returns {MultiplePowers} Novo poder de Múltiplos Efeitos.
**/
export function createMultiplePowers(powerName: string = 'Múltiplos Efeitos', ...powers: Power[]): MultiplePowers {
    let multiplePowers: MultiplePowers = buildPower(_EffectManager.getMultipleEffects()) as MultiplePowers;
    multiplePowers.name = powerName;
    multiplePowers.powers = [...powers];
    return multiplePowers;
}

/**
* Cria um novo poder de Efeitos Ligados.
* @param {string} powerName Nome para o Poder.
* @returns {MultiplePowers} Novo poder de Efeitos Ligados.
**/
export function createLinkedEffects(powerName: string = 'Efeitos Ligados', ...powers: Power[]): MultiplePowers {
    let linkedEffects: MultiplePowers = buildPower(_EffectManager.getLinkedEffects()) as MultiplePowers;
    linkedEffects.name = powerName;
    linkedEffects.powers = [...powers];
    return linkedEffects;
}

/**
* Cria um novo poder de Aflição.
* @param {string} powerName Nome para o Poder.
* @param {number} range Alcance do Poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Affliction} Novo poder de Aflição.
**/
export function createAffliction(powerName: string = "Aflição", range: number = 1, rank: number = 1, resistedBy: string = '', overcomedBy: string = '', condition1: string = '', condition2: string = '', condition3: string = ''): Affliction {
    let affliction: Affliction = buildPower(_EffectManager.getAffliction()) as Affliction;
    affliction.name =  powerName;
    affliction.rank = rank;
    if(range > 1) {
        affliction.rangeID = range;
        affliction.extras = [ModFactory.createIncreasedRange(range - 1)];
    }

    affliction.resistedBy = resistedBy;
    affliction.overcomedBy = overcomedBy;
    affliction.conditions = { 
        firstDegree: condition1, secondDegree: condition2, thirdDegree: condition3 
    };

    return affliction;
}

/**
* Cria um novo poder de Alongamento.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o poder.
* @returns {Power} Novo poder de Alongamento.
**/
export function createElongation(powerName: string = "Alongamento", rank: number = 1): Power {
    let elongation: Power = buildPower(_EffectManager.getElongation());
    elongation.name = powerName;
    elongation.rank = rank;
    return elongation;
}

/**
* Cria um novo poder de Ambiente.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o poder.
* @returns {PowerOptions} Novo poder de Ambiente.
**/
export function createEnvironment(powerName: string = "Ambiente", ...options: EffectOption[]): PowerOptions {
    let environment: PowerOptions = buildPower(_EffectManager.getEnvironment()) as PowerOptions;
    environment.name = powerName;
    environment.powerOptions = [...options];
    return environment;
}

/**
* Cria um novo poder de Camuflagem.
* @param {string} powerName Nome para o Poder.
* @returns {PowerOptions} Novo poder de Camuflagem.
**/
export function createConcealment(powerName: string = "Camuflagem", ...options: EffectOption[]): PowerOptions {
    let concealment: PowerOptions = buildPower(_EffectManager.getConcealment()) as PowerOptions;
    concealment.name = powerName;
    concealment.powerOptions = [...options];
    return concealment;
}

/**
* Cria um novo poder de Característica.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o poder.
* @returns {Power} Novo poder de Característica.
*/
export function createFeature(powerName: string = "Característica", rank: number = 1, description: string = ''): Power {
    let feature: Power = buildPower(_EffectManager.getFeature());
    feature.name = powerName;
    feature.rank = rank;
    feature.affectedTrait = description;
    return feature;
}

/**
* Cria um novo poder de Característica Aumentada.
* @param {string} powerName Nome para o Poder.
* @returns {EnhancedTrait} Novo poder de Característica Aumentada.
*/
export function createEnhancedTrait(powerName: string = 'Característica Aumentada', ...traits: TraitEnhancement[]): EnhancedTrait {
    let enhancedTrait: EnhancedTrait = buildPower(_EffectManager.getEnhancedTrait()) as EnhancedTrait;
    enhancedTrait.name = powerName;
    enhancedTrait.enhancedTraits = traits;
    return enhancedTrait;
}

/**
* Cria um novo poder de Compreender.
* @param {string} powerName Nome para o poder.
* @returns {PowerOptions} Novo poder de Compreender.
**/
export function createComprehend(powerName: string = "Compreender", ...options: EffectOption[]): PowerOptions {
    let comprehend: PowerOptions = buildPower(_EffectManager.getComprehend()) as PowerOptions;
    comprehend.name = powerName;
    comprehend.powerOptions = [...options];
    return comprehend;
}

/**
* Cria um novo poder de Comunicação.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o poder.
* @returns {Power} Novo poder de Comunicação.
**/
export function createCommunication(powerName: string = "Comunicação", rank: number = 1, senseType: string = '', senseDescription: string = ''): Power {
    let communication: Power = buildPower(_EffectManager.getCommunication());
    communication.name = powerName;
    communication.rank = rank;
    communication.affectedTrait = senseType + `${senseDescription.length > 0 ? ` • ${senseDescription}` : ""}`;
    return communication;
}

/**
* Cria um novo poder de Controle de Sorte.
* @param {string} powerName Nome para o Poder.
* @returns {PowerOptions} Novo poder de Controle de Sorte.
**/
export function createLuckControl(powerName: string = "Controle de Sorte"): PowerOptions {
    let luckControl: PowerOptions = buildPower(_EffectManager.getLuckControl()) as PowerOptions;
    luckControl.name = powerName;
    return luckControl;
}

/**
* Criar um novo poder de Crescimento.
* @param {string} powerName Nome para o Poder.
* @returns {Power} Novo poder de Crescimento.
**/
export function createGrowth(powerName: string = "Crescimento", rank: number = 1): Power {
    let growth: Power = buildPower(_EffectManager.getGrowth());
    growth.name = powerName;
    growth.rank = rank;
    return growth;
}

/**
* Criar um novo poder de Criar.
* @param {string} powerName Nome para o Poder.
* @returns {Power} Novo poder de Criar.
**/
export function createCreate(powerName: string = "Criar", rank: number = 1): Power {
    let create: Power = buildPower(_EffectManager.getCreate());
    create.name = powerName;
    create.rank = rank;
    return create;
}

/**
* Criar um novo poder de Cura.
* @param {string} powerName Nome para o Poder.
* @returns {Power} Novo poder de Cura.
**/
export function createHealing(powerName: string = "Cura", rank: number = 1): Power {
    let healing: Power = buildPower(_EffectManager.getHealing());
    healing.name = powerName;
    healing.rank = rank;
    return healing;
}

/**
* Cria um novo poder de Dano.
* @param {string} powerName Nome para o Poder.
* @param {number} range Alcance do Poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Damage} Novo poder de Dano.
**/
export function createDamage(powerName: string = "Dano", range: number = 1, rank: number = 1, strengthBased: boolean = false): Damage {
    let damage: Damage = buildPower(_EffectManager.getDamage()) as Damage;
    damage.name =  powerName;
    damage.rank = rank;
    damage.strengthBased = strengthBased;
    if(range > 1) {
        damage.rangeID = range;
        damage.extras = [ModFactory.createIncreasedRange(range - 1)];
    }
    return damage;
}

/**
* Cria um novo poder de Defesa Impenetrável.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder;Graduação inicial para o Poder.
* @returns {Power} Novo poder de Defesa Impenetrável
**/
export function createImperviousDefense(powerName: string = "Defesa Impenertrável", rank: number = 1, defense: string = ""): Power {
    let imperviousDefense: Power = buildPower(_EffectManager.getImperviousDefense());
    imperviousDefense.name = powerName;
    imperviousDefense.rank = rank;
    imperviousDefense.affectedTrait = (defense.length > 0) ? defense : "";
    return imperviousDefense;
}

/**
* Criar um novo poder de Deflexão.
* @param {string} powerName Nome para o Poder.
* @returns {Power} Novo poder de Deflexão.
**/
export function createDeflection(powerName: string = "Deflexão", rank: number = 1): Power {
    let create: Power = buildPower(_EffectManager.getDeflection());
    create.name = powerName;
    create.rank = rank;
    return create;
}

/**
* Cria um novo poder de Escavação
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o poder.Graduação inicial para o Poder.
* @returns {Power} Novo poder de Escavação.
**/
export function createBurrowing(powerName: string = "Escavação", rank: number = 1): Power {
    let burrowing: Power = buildPower(_EffectManager.getBurrowing());
    burrowing.name = powerName;
    burrowing.rank = rank;
    return burrowing;
}

/**
* Cria um novo poder de Encolhimento.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o poder.
* @returns {Power} Novo poder de Encolhimento.
**/
export function createShrinking(powerName: string = "Encolhimento", rank: number = 1): Power {
    let shrinking: Power = buildPower(_EffectManager.getShrinking());
    shrinking.name = powerName;
    shrinking.rank = rank;
    return shrinking;
}

/**
* Cria um novo poder de Enfraquecer.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o poder.
* @param {string} trait Característica afetada pelo Enfraquecer.
* @returns {Power} Novo poder de Enfraquecer.
**/
export function createWeaken(powerName: string = "Encolhimento", range: number = 1, rank: number = 1, trait: string = "", resistedBy: string = ''): Power {
    let weaken: Power = buildPower(_EffectManager.getWeaken());
    weaken.name = powerName;
    weaken.rank = rank;
    weaken.affectedTrait = trait;
    weaken.resistedBy = resistedBy;
    if(range > 1) {
        weaken.rangeID = range;
        weaken.extras = [ModFactory.createIncreasedRange(range - 1)];
    }
    return weaken;
}


/**
* Cria um novo poder de Extra Aumentado.
* @param {string} powerName Nome para o Poder.
* @returns {Power} Novo poder de Extra Aumentado.
**/
export function createEnhancedExtra(powerName: string = "Extra Aumentado"): Power {
    let enhancedExtra: Power = buildPower(_EffectManager.getEnhancedExtra());
    enhancedExtra.name = powerName;
    return enhancedExtra;
}

/**
* Cria um novo poder de Ilusão.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação inicial para o Poder.
* @param {number} senseQuantity Tipo de Sentidos.
* @param {string} affectedSense Sentidos Afetados
* @returns {Power} Novo poder de Ilusão.
**/
export function createIllusion(powerName: string = "Ilusão", rank: number = 1, senseQuantity: number = 0, affectedSense: string = ""): Power {
    let illusion: Power = buildPower(_EffectManager.getIllusion());
    illusion.name = powerName;
    illusion.rank = rank;
    illusion.baseCost = senseQuantity;
    illusion.affectedTrait = (senseQuantity === 5) ? 'Todos os Sentidos' : affectedSense;;
    return illusion;
}

/**
* Cria um novo poder de Imortalidade.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial do poder.
* @returns {Power} Novo poder de Imortalidade.
*/
export function createImmortality(powerName: string = "Imortalidade", rank: number = 1): Power {
    let immortality: Power = buildPower(_EffectManager.getImmortality());
    immortality.name = powerName;
    immortality.rank = rank;
    return immortality;
}

/**
* Cria um novo poder de Imunidade.
* @param {string} powerName Nome para o poder.
* @returns {PowerOptions} Novo poder de Imunidade.
*/
export function createImmunity(powerName: string = "Imunidade", ...options: EffectOption[]): PowerOptions {
    let immunity: PowerOptions = buildPower(_EffectManager.getImmunity()) as PowerOptions;
    immunity.name = powerName;
    immunity.powerOptions = [...options];
    return immunity;
}

/**
* Cria um novo poder de Intagibilidade
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial do Poder.
* @returns {Power} Novo poder de Intangibilidade
*/
export function createInsubstantial(powerName: string = "Intangibilidade", rank: number = 1): Power {
    let insubstantial: Power = buildPower(_EffectManager.getInsubstantial());
    insubstantial.name = powerName;
    insubstantial.rank = rank;
    return insubstantial;
}

/**
* Cria um novo poder de Invocação
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial do Poder.
* @returns {Summon} Novo poder de Invocação.
*/
export function createSummon(powerName: string = "Invocação", rank: number = 1): Summon {
    let summon: Summon = buildPower(_EffectManager.getSummon()) as Summon;
    summon.name = powerName;
    summon.rank = rank;
    summon.summons[0].isMinion = true;
    return summon;
}

/**
* Cria um novo poder de Leitura Mental.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Leitura Mental.
*/
export function createMindReading(powerName: string = "Leitura Mental", rank: number = 1): Power {
    let mindReading: Power = buildPower(_EffectManager.getMindReading());
    mindReading.name = powerName;
    mindReading.rank = rank;
    return mindReading;
}

/**
* Cria um novo poder de Membros Extras
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Membros Extras.
**/
export function createExtraLimbs(powerName: string = "Membros Extras", rank: number = 1): Power {
    let extraLimbs: Power = buildPower(_EffectManager.getExtraLimbs());
    extraLimbs.name = powerName;
    extraLimbs.rank = rank;
    return extraLimbs;
}

/**
* Cria um novo poder de Morfar.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Morph} Novo poder de Morfar.
*/
export function createMorph(powerName: string = "Morfar", rank: number = 1): Morph {
    let morph: Morph = buildPower(_EffectManager.getMorph()) as Morph;
    morph.name = powerName;
    morph.rank = (rank > 4) ? 4 : rank;
    return morph;
}

/**
* Cria um novo poder de Mover Objetos.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Mover Objetos.
*/
export function createMoveObjects(powerName: string = "Mover Objetos", rank: number = 1): Power {
    let moveObjects: Power = buildPower(_EffectManager.getMoveObjects());
    moveObjects.name = powerName;
    moveObjects.rank = rank;
    return moveObjects;
}

/**
* Cria um novo poder de Movimento.
* @param {string} powerName Nome para o poder.
* @returns {PowerOptions} Novo poder de Movimento.
*/
export function createMovement(powerName: string = "Movimento", ...options: EffectOption[]): PowerOptions {
    let movement: PowerOptions = buildPower(_EffectManager.getMovement()) as PowerOptions;
    movement.name = powerName;
    movement.powerOptions = [...options];
    return movement;
}

/**
* Criar um novo poder de Natação
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Natação.
*/
export function createSwimming(powerName: string = "Natação", rank: number = 1): Power {
    let swimming: Power = buildPower(_EffectManager.getSwimming());
    swimming.name = powerName;
    swimming.rank = rank;
    return swimming;
}

/**
* Criar um novo poder de Nulificar.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Nulificar.
*/
export function createNullify(powerName: string = "Nulificar", rank: number = 1, affectedTrait: string = ""): Power {
    let nullify: Power = buildPower(_EffectManager.getNullify());
    nullify.name = powerName;
    nullify.rank = rank;
    nullify.affectedTrait = affectedTrait;
    return nullify;
}

/**
* Criar um novo poder de Proteção.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Proteção.
*/
export function createProtection(powerName: string = "Proteção", rank: number = 1): Power {
    let protection: Power = buildPower(_EffectManager.getProtection());
    protection.name = powerName;
    protection.rank = rank;
    return protection;
}

/**
* Cria um novo poder de Rapidez.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Rapidez.
*/
export function createQuickness(powerName: string = "Rapidez", rank: number = 1): Power {
    let quickness: Power = buildPower(_EffectManager.getQuickness());
    quickness.name = powerName;
    quickness.rank = rank;
    return quickness;
}

/**
* Criar um novo poder de Regeneração.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Regeneração.
*/
export function createRegeneration(powerName: string = "Regeneração", rank: number = 1): Power {
    let regeneration: Power = buildPower(_EffectManager.getRegeneration());
    regeneration.name = powerName;
    regeneration.rank = rank;
    return regeneration;
}

/**
* Criar um novo poder de Saltar.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Saltar.
*/
export function createLeaping(powerName: string = "Saltar", rank: number = 1): Power {
    let leaping: Power = buildPower(_EffectManager.getLeaping());
    leaping.name = powerName;
    leaping.rank = rank;
    return leaping;
}

/**
* Criar um novo de poder para Sentido Remoto.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Sentido Remoto.
*/
export function createRemoteSensing(powerName: string = "Sentido Remoto", rank: number = 1, senseQuantity: number = 0, affectedSense: string = ''): Power {
    let remoteSensing: Power = buildPower(_EffectManager.getRemoteSensing());
    remoteSensing.name = powerName;
    remoteSensing.baseCost = senseQuantity;
    remoteSensing.rank = rank;
    remoteSensing.affectedTrait = (senseQuantity === 5) ? 'Todos os Sentidos' : affectedSense;
    return remoteSensing;
}

/**
* Criar um novo poder de Sentido.
* @param {string} powerName Nome para o poder.
* @returns {PowerOptions} Novo poder de Sentidos.
*/
export function createSenses(powerName: string = "Sentidos", ...options: EffectOption[]): PowerOptions {
    let senses: PowerOptions = buildPower(_EffectManager.getSenses()) as PowerOptions;
    senses.name = powerName;
    senses.powerOptions = [...options];
    return senses;
}

/**
* Criar um novo poder de Teleporte.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Teleporte.
*/
export function createTeleport(powerName: string = "Teleporte", rank: number = 1): Power {
    let teleport: Power = buildPower(_EffectManager.getTeleport());
    teleport.name = powerName;
    teleport.rank = rank;
    return teleport;
}

/**
* Criar um novo poder de Transformar.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Transformar.
*/
export function createTransform(powerName: string = "Transformar", rank: number = 1, materialType: number = 0, affectedMaterial: string = ''): Power {
    let transform: Power = buildPower(_EffectManager.getTransform());
    transform.name = powerName;
    transform.rank = rank;
    transform.baseCost = materialType;
    transform.affectedTrait = (materialType === 5) ? 'Qualquer coisa em qualquer coisa' : affectedMaterial;
    return transform;
}

/**
* Cria um novo poder de Variável.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Variable} Novo poder de Variável.
*/
export function createVariable(powerName: string = "Variável", rank: number = 1, variableLimit: string = ''): Variable {
    let variable: Variable = buildPower(_EffectManager.getVariable()) as Variable;
    variable.name = powerName;
    variable.rank = rank;
    variable.affectedTrait = variableLimit;
    return variable;
}

/**
* Cria um novo poder de Velocidade.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Velocidade.
*/
export function createSpeed(powerName: string = "Velocidade", rank: number = 1): Power {
    let speed: Power = buildPower(_EffectManager.getSpeed());
    speed.name = powerName;
    speed.rank = rank;
    return speed;
}

/**
* Cria um novo poder de Voo.
* @param {string} powerName Nome para o poder.
* @param {number} rank Graduação inicial para o Poder.
* @returns {Power} Novo poder de Voo.
*/
export function createFlight(powerName: string = "Voo", rank: number = 1): Power {
    let flight: Power = buildPower(_EffectManager.getFlight());
    flight.name = powerName;
    flight.rank = rank;
    return flight;
}

/**
* Cria um novo poder de Feitos de Força.
* @param {string} powerName Nome para o poder.
* @returns {StrengthEffect} Novo poder de feitos de Força.
**/
export function createStrengthEffects(powerName: string = "Feitos de Força"): StrengthEffect {
    let strengthEffect: StrengthEffect = buildPower(_EffectManager.getStrengthEffects()) as StrengthEffect;
    strengthEffect.name = powerName;
    return strengthEffect;
}

/**
* Cria um novo poder de Forma Alternativa.
* @param {string} powerName Nome para o Poder.
* @returns {MultiplePowers} Novo poder para Forma Alternativa.
**/
export function createAlternateForm(powerName: string = "Forma Alternativa", activation: number = 0, ...powers: Power[]): MultiplePowers {
    let alternateForm: MultiplePowers = buildPower(_EffectManager.getAlternateForm()) as MultiplePowers;
    alternateForm.name = powerName;
    if(activation > 0) {
        let activationMod: Modifier = ModFactory.createActivationModifier(activation);
        alternateForm.flats = [activationMod];
    }
    alternateForm.powers = [...powers];
    return alternateForm;
}

/**
* Cria um novo poder de Levantamento de Carga.
* @param {string} powerName Nome para o Poder.
* @param {number} rank Graduação para o Poder.
* @returns {Power} Novo poder de Levantamento de Carga.
**/
export function createPowerLifting(powerName: string = "Levantamento de Carga", rank: number = 1): Power {
    let powerLifting: Power = buildPower(_EffectManager.getPowerLifting());
    powerLifting.name = powerName;
    powerLifting.rank = rank;
    return powerLifting;
}

/**
* Cria vários Descritores.
* @param {string[]} descriptors Lista de descritores.
* @returns 
**/
export function createDescriptors(...descriptors: string[]): TextTrait[] {
    let list: TextTrait[] = [];
    for(let descriptor of descriptors) list.push(createDescriptor(descriptor));
        return list;
}

/**
* Cria um novo descritor de poder.
* @param {string} descriptor Descrição do Descritor.
* @returns {TextTrait}
**/
export function createDescriptor(descriptor: string = 'Digite um descritor...'): TextTrait {
    return {id: IDSeed(), text: descriptor};
}

export function createEnhancedDodge(rank: number = 0): TraitEnhancement {
    return new TraitEnhancement(2001, 'Esquiva', rank);
}

export function createEnhancedParry(rank: number = 0): TraitEnhancement {
    return new TraitEnhancement(2002, 'Aparar', rank);
}

export function createEnhancedFortitude(rank: number = 0): TraitEnhancement {
    return new TraitEnhancement(2004, 'Fortitude', rank);
}

export function createEnhancedWill(rank: number = 0): TraitEnhancement {
    return new TraitEnhancement(2005, 'Vontade', rank);
}