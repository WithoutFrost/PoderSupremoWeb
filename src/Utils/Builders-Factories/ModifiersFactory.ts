import { _AfflictionModifiers, _AfflictionModList, _CommunicationModifier, _CommunicationModList, _ConcealmentModifiers, _ConcealmentModList, _CreateModifiers, _CreateModList, _DamageModifiers, _DamageModList, _DeflectionModifiers, _DeflectionModList, _FlightModifiers, _FlightModList, _GrowthModifier, _GrowthModList, _HealingModifiers, _HealingModList, _IllusionModifiers, _IllusionModList, _ImmunityModifiers, _ImmunityModList, _InsubstantialModifiers, _InsubstantialModList, _MindReadingModifiers, _MindReadingModList, _ModifiersList, _MorphModifiers, _MorphModList, _MoveObjectsModifiers, _MoveObjectsModList, _NullifyModifiers, _NullifyModList, _QuicknessModifiers, _QuicknessModList, _RegenerationModifiers, _RegenerationModList, _RemoteSensesModifiers, _RemoteSensesModList, _ShrinkingModifiers, _ShrinkingModList, _SummonModifiers, _SummonModList, _TeleportModifiers, _TeleportModList, _VariableModifiers, _VariableModList, _WeakenModifiers, _WeakenModList } from "../../Database/Modifiers";
import { ListedModifier, Modifier } from "../../Types/CharactersTraits/Modifier";

/**
 * Cria um Modificador a partir de seu ID.
 * @param {number} modID ID do Modificador.
 * @returns {Modifier} Novo Modificador.
**/
export function createModifier(modID: number): Modifier {
    if(_DamageModList.includes(modID)) 
        return new Modifier(_DamageModifiers.find(elem => elem.id === modID)!)
    if(_AfflictionModList.includes(modID))
        return new Modifier(_AfflictionModifiers.find(elem => elem.id === modID)!);
    if(_ConcealmentModList.includes(modID))
        return new Modifier(_ConcealmentModifiers.find(elem => elem.id === modID)!);
    if(_CommunicationModList.includes(modID))
        return new Modifier(_CommunicationModifier.find(elem => elem.id === modID)!);
    if(_GrowthModList.includes(modID))
        return new Modifier(_GrowthModifier.find(elem => elem.id === modID)!);
    if(_CreateModList.includes(modID))
        return new Modifier(_CreateModifiers.find(elem => elem.id === modID)!);
    if(_HealingModList.includes(modID))
        return new Modifier(_HealingModifiers.find(elem => elem.id === modID)!);
    if(_DeflectionModList.includes(modID))
        return new Modifier(_DeflectionModifiers.find(elem => elem.id === modID)!);
    if(_ShrinkingModList.includes(modID))
        return new Modifier(_ShrinkingModifiers.find(elem => elem.id === modID)!);
    if(_WeakenModList.includes(modID))
        return new Modifier(_WeakenModifiers.find(elem => elem.id === modID)!);
    if(_IllusionModList.includes(modID))
        return new Modifier(_IllusionModifiers.find(elem => elem.id === modID)!);
    if(_ImmunityModList.includes(modID))
        return new Modifier(_ImmunityModifiers.find(elem => elem.id === modID)!);
    if(_InsubstantialModList.includes(modID))
        return new Modifier(_InsubstantialModifiers.find(elem => elem.id === modID)!);
    if(_MorphModList.includes(modID))
        return new Modifier(_MorphModifiers.find(elem => elem.id === modID)!);
    if(_MindReadingModList.includes(modID))
        return new Modifier(_MindReadingModifiers.find(elem => elem.id === modID)!);
    if(_TeleportModList.includes(modID))
        return new Modifier(_TeleportModifiers.find(elem => elem.id === modID)!);
    if(_FlightModList.includes(modID))
        return new Modifier(_FlightModifiers.find(elem => elem.id === modID)!);
    if(_SummonModList.includes(modID))
        return new Modifier(_SummonModifiers.find(elem => elem.id === modID)!);
    if(_MoveObjectsModList.includes(modID))
        return new Modifier(_MoveObjectsModifiers.find(elem => elem.id === modID)!);
    if(_NullifyModList.includes(modID)) 
        return new Modifier(_NullifyModifiers.find(elem => elem.id === modID)!);
    if(_RegenerationModList.includes(modID))
        return new Modifier(_RegenerationModifiers.find(elem => elem.id === modID)!);
    if(_RemoteSensesModList.includes(modID))
        return new Modifier(_RemoteSensesModifiers.find(elem => elem.id === modID)!);
    if(_QuicknessModList.includes(modID))
        return new Modifier(_QuicknessModifiers.find(elem => elem.id === modID)!);
    if(_VariableModList.includes(modID))
        return new Modifier(_VariableModifiers.find(elem => elem.id === modID)!);
    return new Modifier(_ModifiersList.find(elem => elem.id === modID)!)
}

/**
 * Cria um novo modificador de Acurado.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createAccurate(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10001)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Afeta Corpóreo.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createAffectsCorporeal(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10002)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Afeta Intangível.
 * @param rank Graduação incial (máx 2).
 * @returns {Modifier}
**/
export function createAffectsInsubstantial(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10003)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 2) ? 2 : rank;
    return modifier;
}

/**
 * Cria um novo modificador de Afeta Apenas Objetos.
 * @returns {Modifier}
**/
export function createAffectsOnlyObjects(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10004)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Afeta Objetos.
 * @returns {Modifier}
**/
export function createAffectsObjects(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10005)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Afeta Outros Apenas.
 * @returns {Modifier}
**/
export function createAffectsOthersOnly(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10006)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Afeta Outros.
 * @returns {Modifier}
**/
export function createAffectsOthers(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10007)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Alcance.
 * @param rank Graduação inicial.
 * @returns {Modifier}
 */
export function createReach(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10008)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Alcance Estendido.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createExtendedReach(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10009)!
    let extendedReachMod: Modifier = new Modifier(listedMod);
    extendedReachMod.rank = rank;
    return extendedReachMod;
}

/**
 * Cria novo Modificador de Área.
 * @param {number} rank Graduação de Área.
 * @param {string} areaType Tipo de Área.
 * @returns {Modifier}
**/
export function createArea(rank: number = 1, areaType: string = ""): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10010)!
    let areaMod: Modifier = new Modifier(listedMod);
    areaMod.rank = rank;
    areaMod.traitText = areaType;
    return areaMod;
}

/**
 * Cria um novo Modificador de Ataque.
 * @param {string} defenseType Nome para a Defesa do Ataque.
 * @returns {Modifier}
**/
export function createAttack(defenseType: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10011)!
    let attackMod: Modifier = new Modifier(listedMod);
    attackMod.traitText = defenseType;
    return attackMod;
}

/**
 * Cria um novo modificador de Massa Aumentada.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createIncreasedMass(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10012)!;
    let increasedMassMod: Modifier = new Modifier(listedMod);
    increasedMassMod.rank = rank;
    return increasedMassMod;
}

/**
 * Cria um novo modificador de Característica.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createFeature(rank: number = 1, description: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10013)!;
    let featureMod: Modifier = new Modifier(listedMod);
    featureMod.rank = rank;
    featureMod.traitText = description;
    return featureMod;
}

/**
 * Cria um novo modificador de Contagioso.
 * @returns {Modifier}
**/
export function createContagious(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10014)!;
    let contagiousMod: Modifier = new Modifier(listedMod);
    return contagiousMod;
}

/**
 * Cria um novo modificador de Descritor Variável.
 * @param {number} rank Graduação inicial (máx 2).
 * @param {string} descriptor Descritor.
 * @returns {Modifier}
**/
export function createVariableDescriptor(rank: number = 1, descriptor: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10015)!;
    let variableDescriptorMod: Modifier = new Modifier(listedMod);
    variableDescriptorMod.rank = (rank > 2) ? 2 : rank;
    variableDescriptorMod.traitText = descriptor;
    return variableDescriptorMod;
}

/**
 * Cria um novo modificador de Dimensional.
 * @param {number} rank Graduação inicial (máx 3).
 * @param {string} dimensions Nome da(s) dimensão(ões).
 * @returns {Modifier}
**/
export function createDimensional(rank: number = 1, dimensions: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10016)!;
    let dimensionMod: Modifier = new Modifier(listedMod);
    dimensionMod.rank = (rank > 3) ? 3 : rank;
    dimensionMod.traitText = (rank === 3) ? 'Todas Dimensões' : dimensions;
    return dimensionMod;
}

/**
 * Cria novo modificador de Distância Aumentada.
 * @param {number} rank Graduação de Alcance (máx 2).
 * @returns {Modifier}
**/
export function createIncreasedRange(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10017)!;
    let rangedMod: Modifier = new Modifier(listedMod);
    rangedMod.rank = (rank > 2) ? 2 : rank;
    return rangedMod;
}

/**
 * Cria um novo modificador de Dividido.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createSplit(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10086)!
    let splitMod: Modifier = new Modifier(listedMod);
    splitMod.rank = rank;
    return splitMod;
}

/**
 * Cria um novo modificador de Duração Aumentada.
 * @returns {Modifier}
**/
export function createIncreasedDuration(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10018)!
    let durationMod: Modifier = new Modifier(listedMod);
    return durationMod;
}

/**
 * Cria um novo modificador de Efeito Secundário.
 * @param rank Graduação inicial (máx. 3).
 * @returns {Modifier}
**/
export function createSecondaryEffect(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10019)!
    let secondaryEffectMod: Modifier = new Modifier(listedMod);
    secondaryEffectMod.rank = (rank > 3) ? 3 : rank;
    return secondaryEffectMod;
}

/**
 * Cria um novo modificador de Engatilhado.
 * @param rank Graduação inicial
 * @param trigger Texto do Gatilho.
 * @returns {Modifier}
**/
export function createTrigger(rank: number = 1, trigger: string): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10020)!
    let triggerMod: Modifier = new Modifier(listedMod);
    triggerMod.rank = rank;
    triggerMod.traitText = trigger;
    return triggerMod;
}

/**
 * Cria um novo modificador de Engatilhado Variável.
 * @returns {Modifier}
**/
export function createVariableTrigger(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10038)!
    let variableTriggerMod: Modifier = new Modifier(listedMod);
    return variableTriggerMod;
}

/**
 * Cria um novo modificador de Impenetrável.
 * @returns {Modifier}
**/
export function createImpervious(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10021)!
    let imperviousMod: Modifier = new Modifier(listedMod);
    return imperviousMod;
}

/**
 * Cria um novo modificador de Inato.
 * @returns {Modifier}
**/
export function createInnate(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10022)!
    let innateMod: Modifier = new Modifier(listedMod);
    return innateMod;
}

/**
 * Cria um novo modificador de Incurável.
 * @returns {Modifier}
**/
export function createIncurable(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10023)!
    let incurableMod: Modifier = new Modifier(listedMod);
    return incurableMod;
}

/**
 * Cria um novo modificador de Indireto.
 * @returns {Modifier}
**/
export function createIndirect(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10024)!
    let indirectMod: Modifier = new Modifier(listedMod);
    indirectMod.rank = (rank > 4) ? 4 : rank;
    indirectMod.traitText = (rank >= 4) ? 'Origina e Mira em qualquer direção' : trait;
    return indirectMod;
}

/**
 * Cria um novo modificador de Ligado.
 * @param {string} trait Nome do efeito que é ligado.
 * @returns 
**/
export function createLinked(trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10025)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = trait;
    return modifier;
}

/**
 * Cria um novo modificador de Multiataque.
 * @returns {Modifier}
**/
export function createMultiattack(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10026)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Penetrante.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createPenetrating(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10027)!
    let penetratingMod: Modifier = new Modifier(listedMod);
    penetratingMod.rank = rank;
    return penetratingMod;
}

/**
 * Cria um novo modificador de Preciso.
 * @returns {Modifier}
**/
export function createPrecise(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10108)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Reversível.
 * @returns {Modifier}
**/
export function createReversible(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10031)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Reversível.
 * @returns {Modifier}
**/
export function createRicochet(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10031)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Seletivo.
 * @returns {Modifier}
**/
export function createSelective(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10033)!
    let sustainedMod: Modifier = new Modifier(listedMod);
    return sustainedMod;
}

/**
 * Cria um novo Modificador Sustentado.
 * @returns {Modifier}
**/
export function createSustained(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10034)!
    let sustainedMod: Modifier = new Modifier(listedMod);
    return sustainedMod;
}

/**
 * Cria um novo modificador de Perceptível.
 * @returns {Modifier}
**/
export function createNoticeable(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11017)!
    let sustainedMod: Modifier = new Modifier(listedMod);
    return sustainedMod;
}

/**
 * Criar um modificador de Personalizado custo 0.
 * @returns {Modifier}
**/
export function createCustomZero(trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10123)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = trait;
    return modifier;
}

/**
 * Cria um novo modificador de Personalizado por graduação.
 * @param {number} rank Graduação do Modificador.
 * @param {string} trait Texto do Personalizado.
 * @returns {Modifier}
**/
export function createCustomExtraPerRank(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10123)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = trait;
    return modifier;
}

export function createCustomExtraFlat(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10029)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = trait;
    return modifier;
}

/**
 * Cria um novo modificador de Reação.
 * @param {string} condition Condição da Reação.
 * @param {numbere} rank Graduação da Reação (1- Sustentável; 3- Instantâneos).
 * @returns {Modifier}
**/
export function createReaction(condition: string = "", rank: number = 3): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10088)!
    let reactionMod: Modifier = new Modifier(listedMod);
    reactionMod.traitText = condition;
    reactionMod.rank = rank;
    return reactionMod;
}

/**
 * Cria um novo modificador de Resistência Alternativa.
 * @param {number} type Valor do Modificador: +1 para Defesa, +0 para outros. 
 * @param {string} defense Defesa alternativa.
 * @returns {Modifier}
**/
export function createAlternateResistance(type: number = 0, defense: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10030)!
    let reactionMod: Modifier = new Modifier(listedMod);
    reactionMod.rank = type;
    reactionMod.traitText = defense;
    return reactionMod;
}

/**
 * Cria um novo modificador de Sutil.
 * @param {number} rank Graduação inicial (máx. 2).
 * @param {string} trait Texto descritor do Sutil.
 * @returns {Modifier}
**/
export function createSubtle(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10035)!
    let subtleMod: Modifier = new Modifier(listedMod);
    subtleMod.rank = (rank > 2) ? 2 : rank;
    subtleMod.traitText = (rank === 2) ? 'Totalmente Imperceptível' : trait;
    return subtleMod;
}

/**
 * Cria um novo modificador de Teleguiado.
 * @param {number} rank Graduação do Modificador.
 * @returns {Modifier}
**/
export function createHoming(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10036)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Traiçoeiro.
 * @returns {Modifier}
**/
export function createInsidious(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 10037)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

// ****************************
// ** Falhas
// ****************************

/**
 * Cria um novo modificador de Ação Aumentada
 * @param {number} rank Graduação inicial (máx. 3).
 * @returns {Modifier}
**/
export function createIncreasedAction(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11000)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Alcance Diminuído.
 * @param {number} rank Graduação inicial do efeito.
 * @returns {Modifier}
**/
export function DiminishedRange(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11000)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 3) ? 3 : rank;
    return modifier;
}

/**
 * Cria um novo Modificador de Ativação.
 * @param {number} rank Graduação para a Ativação (1: Movimento, 2: Padrão).
 * @returns {Modifier}
**/
export function createActivationModifier(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11002)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Baseado em Agarrar.
 * @returns {Modifier}
**/
export function createGrabBased(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11003)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha Cansativo.
 * @returns {Modifier}
 */
export function createTiring(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11004)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha Concentração.
 * @returns {Modifier}
**/
export function createConcentrationFlaw(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11052)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha de Dependente de Sentidos
 * @param {string} sense O(s) sentido(s) necessário.
 * @returns {Modifier}
**/
export function createSenseDependent(sense: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11005)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = sense;
    return modifier;
}

/**
 * Cria um novo modificador de Dissipação.
 * @returns {Modifier}
**/
export function createFades(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11006)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha Distância Reduzida.
 * @param {number} rank Graduação inicial (máx. 2).
 * @returns {Modifier}
**/
export function createReducedRange(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11007)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 2) ? 2 : rank;
    return modifier;
}

/**
 * Cria um novo modificador de falha Distrativo.
 * @returns {Modifier}
 */
 export function createDistracting(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11008)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha Efeito Colateral.
 * @param {number} rank Graduação inicial.
 * @param {string} description Descrição do efeito colateral.
 * @returns {Modifier}
 */
export function createSideEffect(rank: number = 1, description: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11009)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 2) ? 2 : rank;
    modifier.traitText = description;
    return modifier;
}

/**
 * Cria um novo modificador de Exige Teste.
 * @param {string} check Característica do teste.
 * @param {number} rank Graduação do modificador.
 */
export function createCheckRequired(check: string = '', rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11010)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = check;
    return modifier;
}

/**
 * Cria um novo modificador de falha Inconstante (Chance).
 * @returns {Modifier}
**/
export function createUnreliableChance(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11011)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Inconstante (5 usos).
 * @returns {Modifier}
**/
export function createUnreliable5Uses(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11057)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha Incontrolável.
 * @returns {Modifier}
**/
export function createUncontrolled(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11012)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de falha Impreciso.
 * @returns {Modifier}
 */
export function createInaccurate(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11013)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo Modificador falha Limitado.
 * @param {number} rank Graduação inicial para o Limitado.
 * @param {string} trait Texto da Limitação.
 * @returns {Modifier}
**/
export function createLimited(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11014)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = trait;
    return modifier;
}

/**
 * Cria um novo modificador de Limitado a Resistência.
 * Não funcional.
 * @param {number} rank Graduação inicial.
 * @returns {Modifier}
**/
export function createLimitedToResistence(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11015)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

/**
 * Cria um novo modificador de Retroalimentação.
 * @returns {Modifier}
**/
export function createFeedback(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem=> elem.id === 11023)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria uma novo modificador falha Peculiaridade.
 * @param {number} rank Graduação inicial.
 * @param {string} trait Texto da Peculiaridade.
 * @returns 
**/
export function createQuirk(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11016)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = trait;
    return modifier;
}

/**
 * Cria um novo modificador de falha Permanente.
 * @returns {Modifier}
**/
export function createPermanent(): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11018)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um modificador Personalizado de Falha por custo por graduação.
 * @param {number} rank Graduação da falha.
 * @param {string} trait Descrição da falha.
 * @returns {Modifier}
**/
export function createCustomFlawPerRank(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11019)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = trait;
    return modifier;
}

export function createCustomFlawFlat(rank: number = 1, trait: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11020)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    modifier.traitText = trait;
    return modifier;
}

/**
 * Cria um novo modificador de Removível.
 * @param {number} rank Graduação do Modificador.
 * @returns {Modifier}
**/
export function createRemovable(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11021)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 2) ? 2 : rank;
    return modifier;
}

/**
 * Cria um novo modificador de Resistível.
 * @param {string} defense Defesa a ser aplicada.
 * @returns {Modifier}
**/
export function createResistible(defense: string = ''): Modifier {
    let listedMod: ListedModifier = _ModifiersList.find(elem => elem.id === 11022)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = defense;
    return modifier;
}

/************************************** */
/** AFLIÇÃO **/
/************************************** */
/**
 * Cria um novo modificador de Condição Extra.
 * @param {number} rank Graduação inicial (máx. 2).
 * @returns {Modifier}
**/
export function createExtraCondition(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500101)!;
    let extraCondition: Modifier = new Modifier(listedMod);
    extraCondition.rank = (rank > 2) ? 2 : rank;
    return extraCondition;
}

/**
 * Cria um novo modificador de Aflição Cumulativo.
 * @returns {Modifier}
**/
export function createCumulative(): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500103)!;
    return new Modifier(listedMod);
}

/**
 * Cria um novo modificador de Aflição Cumulativo.
 * @returns {Modifier}
**/
export function createVariableCondition(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500102)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 2) ? 2 : rank;
    return modifier;
}

/**
 * Cria um novo modificador de Aflição Progressiva.
 * @returns {Modifier}
**/
export function createProgression(): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500104)!;
    let progressionMod: Modifier = new Modifier(listedMod);
    return progressionMod;
}

/**
 * Cria um novo modificador de Aflição Grau Limitado.
 * @param {number} rank Graduação inicial. Máximo 2.
 * @returns {Modifier}
**/
export function createLimitedDegree(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500105)!;
    let limitedDegree: Modifier = new Modifier(listedMod);
    limitedDegree.rank = (rank > 2) ? 2 : rank;
    return limitedDegree;
}

export function createThirdDegreeOnly(): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500106)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createInstantRecovery(): Modifier {
    let listedMod: ListedModifier = _AfflictionModifiers.find(elem => elem.id === 500107)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** CAMUFLAGEM **/
/************************************** */
export function createConcealmentPartial(): Modifier {
    let listedMod: ListedModifier = _ConcealmentModifiers.find(elem => elem.id === 500402)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createConcealmentBlending(): Modifier {
    let listedMod: ListedModifier = _ConcealmentModifiers.find(elem => elem.id === 500401)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** CRIAR **/
/************************************** */
export function createCreateMovable(): Modifier {
    let listedMod: ListedModifier = _CreateModifiers.find(elem => elem.id === 501104)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** CURA **/
/************************************** */
export function createHealingEnergizing(): Modifier {
    let listedMod: ListedModifier = _HealingModifiers.find(elem => elem.id === 501202)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** COMUNICAÇÃO **/
/************************************** */
export function createCommunicationArea(): Modifier {
    let listedMod: ListedModifier = _CommunicationModifier.find(elem => elem.id === 500801)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** DANO **/
/************************************** */
/**
 * Cria um novo Modificador Perigoso, para Dano.
 * @param {number} rank Graduação inicial para o Modificador.
 * @returns {Modifier}
**/
export function createDangerous(rank: number = 1): Modifier {
    let listedMod: ListedModifier = _DamageModifiers.find((elem: ListedModifier) => elem.id === 501311)!
    let dangerousMod: Modifier = new Modifier(listedMod);
    dangerousMod.rank = rank;
    return dangerousMod;
}

/************************************** */
/** DEFLEXÃO **/
/************************************** */
export function createDeflectionReflection(): Modifier {
    let listedMod: ListedModifier = _DeflectionModifiers.find(elem => elem.id === 501402)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createDeflectionRedirect(): Modifier {
    let listedMod: ListedModifier = _DeflectionModifiers.find(elem => elem.id === 501401)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** ILUSÃO **/
/************************************** */
export function createIllusionSelective(): Modifier {
    let listedMod: ListedModifier = _IllusionModifiers.find(elem => elem.id === 501803)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createIllusionOneTarget(): Modifier {
    let listedMod: ListedModifier = _IllusionModifiers.find(elem => elem.id === 501804)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createIllusionResistible(defense: string = ''): Modifier {
    let listedMod: ListedModifier = _IllusionModifiers.find(elem => elem.id === 501805)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = defense;
    return modifier;
}

/************************************** */
/** IMUNIDADE **/
/************************************** */
export function createImmunityReflection(): Modifier {
    let listedMod: ListedModifier = _ImmunityModifiers.find(elem => elem.id === 502002)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createImmunityRedirection(): Modifier {
    let listedMod: ListedModifier = _ImmunityModifiers.find(elem => elem.id === 502001)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}


export function createImmunityHalfEffect(): Modifier {
    let listedMod: ListedModifier = _ImmunityModifiers.find(elem => elem.id === 502003)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** INVOCAÇÃO **/
/************************************** */
/**
 * Cria um novo modificador de Invocação Ativo.
 * @returns {Modifier}
**/
export function createActiveSummonModifier(): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502201)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Invocação Controlado.
 * @returns {Modifier}
**/
export function createSummonControlled(): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502203)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Invocação Heroico.
 * @returns {Modifier}
 */
export function createSummonHeroic(): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502205)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Invocação Horda.
 * @returns 
**/
export function createSummonHorde(): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502206)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/**
 * Cria um novo modificador de Invocar Capangas Múltiplos.
 * @param rank 
 * @returns 
**/
export function createSummonMultipleMinions(rank: number = 1): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502202)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank * 2;
    return modifier;
}

export function createSummonSelfPowered(): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502211)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createSummonVariableType(rank: number = 1, type: string = ''): Modifier {
    let listedMod = _SummonModifiers.find((elem: ListedModifier) => elem.id === 502209)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = (rank > 2) ? 2 : rank;
    modifier.traitText = type;
    return modifier;
}

/************************************** */
/** MOVER OBJETOS **/
/************************************** */
export function createMoveObjectsImprovisedWeaponryThrowingMastery(rank: number = 1): Modifier {
    let listedMod = _MoveObjectsModifiers.find((elem: ListedModifier) => elem.id === 502601)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.rank = rank;
    return modifier;
}

export function createMoveObjectsDamage(): Modifier {
    let listedMod = _MoveObjectsModifiers.find((elem: ListedModifier) => elem.id === 502602)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createMoveObjectsLimitedDirection(direction: string = ''): Modifier {
    let listedMod = _MoveObjectsModifiers.find((elem: ListedModifier) => elem.id === 502603)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = direction;
    return modifier;
}

export function createMoveObjectsLimitedMaterial(material: string = ''): Modifier {
    let listedMod = _MoveObjectsModifiers.find((elem: ListedModifier) => elem.id === 502604)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = material;
    return modifier;
}

/************************************** */
/** NULIFICAR **/
/************************************** */
export function createNullifyRandom(): Modifier {
    let listedMod = _NullifyModifiers.find((elem: ListedModifier) => elem.id === 502901)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createNullifyBroad(): Modifier {
    let listedMod = _NullifyModifiers.find((elem: ListedModifier) => elem.id === 502902)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createNullifyConcentration(): Modifier {
    let listedMod = _NullifyModifiers.find((elem: ListedModifier) => elem.id === 502903)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createNullifyEffortless(): Modifier {
    let listedMod = _NullifyModifiers.find((elem: ListedModifier) => elem.id === 502904)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createNullifySimultaneous(): Modifier {
    let listedMod = _NullifyModifiers.find((elem: ListedModifier) => elem.id === 502905)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createNullifySustained(): Modifier {
    let listedMod = _NullifyModifiers.find((elem: ListedModifier) => elem.id === 502906)!
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** RAPIDEZ **/
/************************************** */
export function createQuicknessLimitedOneTask(task: string = ''): Modifier {
    let listedMod = _QuicknessModifiers.find((elem: ListedModifier) => elem.id === 503101)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = task;
    return modifier;
}

export function createQuicknessLimitedOneType(task: string = ''): Modifier {
    let listedMod = _QuicknessModifiers.find((elem: ListedModifier) => elem.id === 503102)!
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = task;
    return modifier;
}

/************************************** */
/** REGENERAÇÃO **/
/************************************** */
export function createPersistent(): Modifier {
    let listedMod = _RegenerationModifiers.find((elem: ListedModifier) => elem.id === 503201)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

/************************************** */
/** TELEPORTE **/
/************************************** */
export function createTeleportAccurate(): Modifier {
    let listedMod = _TeleportModifiers.find((elem: ListedModifier) => elem.id === 503601)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createTeleportExtended(): Modifier {
    let listedMod = _TeleportModifiers.find((elem: ListedModifier) => elem.id === 503602)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createTeleportMedium(medium: string): Modifier {
    let listedMod = _TeleportModifiers.find((elem: ListedModifier) => elem.id === 503609)!;
    let modifier: Modifier = new Modifier(listedMod);
    modifier.traitText = medium;
    return modifier;
}


/************************************** */
/** VARIÁVEL **/
/************************************** */
export function createVariableAction(rank: number = 1): Modifier {
    let listedMod = _VariableModifiers.find((elem: ListedModifier) => elem.id === 503801)!;
    let actionMod: Modifier = new Modifier(listedMod);
    actionMod.rank = (rank > 3) ? 3 : rank;
    return actionMod;
}

/************************************** */
/** VOO **/
/************************************** */
export function createFlightAquatic() {
    let listedMod = _FlightModifiers.find((elem: ListedModifier) => elem.id === 504001)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createFlightWings() {
    let listedMod = _FlightModifiers.find((elem: ListedModifier) => elem.id === 504002)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createFlightLevitation() {
    let listedMod = _FlightModifiers.find((elem: ListedModifier) => elem.id === 504003)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createFlightGliding() {
    let listedMod = _FlightModifiers.find((elem: ListedModifier) => elem.id === 504004)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}

export function createFlightPlataform() {
    let listedMod = _FlightModifiers.find((elem: ListedModifier) => elem.id === 504005)!;
    let modifier: Modifier = new Modifier(listedMod);
    return modifier;
}
