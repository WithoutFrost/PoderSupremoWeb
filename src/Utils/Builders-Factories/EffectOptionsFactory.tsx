import { comprehendOptions, concealmentOptions, enviromentOptions, immunityOptions, luckControlOptions, movementOptions, sensesOptions } from "../../Database/EffectsOptions"
import { EffectOption, ListedEffectOption } from "../../Types/CharactersTraits/EffectOption"

export function enviromentHeat(): EffectOption {
    let listedOpt: ListedEffectOption = enviromentOptions.find(elem => elem.id === 500301)!;
    let heatOpt: EffectOption = new EffectOption(listedOpt);
    return heatOpt;
}

export function enviromentCold(): EffectOption {
    let listedOpt: ListedEffectOption = enviromentOptions.find(elem => elem.id === 500302)!;
    let coldOpt: EffectOption = new EffectOption(listedOpt);
    return coldOpt;
}

export function enviromentImpedeMovement(): EffectOption {
    let listedOpt: ListedEffectOption = enviromentOptions.find(elem => elem.id === 500303)!;
    let impedeMovOpt: EffectOption = new EffectOption(listedOpt);
    return impedeMovOpt;
}

export function enviromentLight(): EffectOption {
    let listedOpt: ListedEffectOption = enviromentOptions.find(elem => elem.id === 500304)!;
    let lightOpt: EffectOption = new EffectOption(listedOpt);
    return lightOpt;
}

export function enviromentVisibility(): EffectOption {
    let listedOpt: ListedEffectOption = enviromentOptions.find(elem => elem.id === 500305)!;
    let visibilityOpt: EffectOption = new EffectOption(listedOpt);
    return visibilityOpt;
}

// **************************************************
// ** CAMUFLAGEM
// **************************************************

// "Audição (Um Sentido)"
export function concealOneAuditory(sense: string = ""): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500401)!;
    let oneAudiOpt: EffectOption = new EffectOption(listedOpt);
    oneAudiOpt.traitText = sense;
    return oneAudiOpt;
}

// "Audição (Total)"
export function concealAllAuditory(): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500402)!;
    let allAudiOpt: EffectOption = new EffectOption(listedOpt);
    return allAudiOpt;
}

// "Mental (Um Sentido)"
export function concealOneMental(sense: string = ""): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500403)!;
    let oneMentalOpt: EffectOption = new EffectOption(listedOpt);
    oneMentalOpt.traitText = sense;
    return oneMentalOpt;
}

// "Mental (Total)"
export function concealAllMental(): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500404)!;
    let allMentalOpt: EffectOption = new EffectOption(listedOpt);
    return allMentalOpt;
}

// "Olfato (Um Sentido)"
export function concealOneOlfactory(sense: string = ""): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500405)!;
    let oneOlfaOpt: EffectOption = new EffectOption(listedOpt);
    oneOlfaOpt.traitText = sense;
    return oneOlfaOpt;
}

// "Olfato (Total)"
export function concealAllOlfactory(): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500406)!;
    let allOlfaOpt: EffectOption = new EffectOption(listedOpt);
    return allOlfaOpt;
}

// "Visual (Um Sentido)"
export function concealOneVisual(sense: string = ""): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500407)!;
    let oneVisualOpt: EffectOption = new EffectOption(listedOpt);
    oneVisualOpt.traitText = sense;
    return oneVisualOpt;
}

// "Visual (Total)"
export function concealAllVisual(): EffectOption {
    let listedOpt: ListedEffectOption = concealmentOptions.find(elem => elem.id === 500408)!;
    let allVisualOpt: EffectOption = new EffectOption(listedOpt);
    return allVisualOpt;
}

export function concealAllSenses(): EffectOption[] {
    let allSenses: EffectOption[] = [];
    allSenses.push(concealAllAuditory(), concealAllMental(), concealAllOlfactory(), concealAllOlfactory(), concealAllVisual());
    return allSenses;
}

// **************************************************
// ** COMPREENDER
// **************************************************
// "Animais"
export function comprehendAnimals(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500701)!;
    let animalsOpt: EffectOption = new EffectOption(listedOpt);
    animalsOpt.rank = rank;
    return animalsOpt;
}

// "Espíritos"
export function comprehendSpirits(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500702)!;
    let spiritsOpt: EffectOption = new EffectOption(listedOpt);
    spiritsOpt.rank = rank;
    return spiritsOpt;
}

// "Idiomas"
export function comprehendLanguages(rank: number = 2): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500703)!;
    let languagesOpt: EffectOption = new EffectOption(listedOpt);
    languagesOpt.rank = rank;
    return languagesOpt;
}

// "Idiomas: Ler todos Idiomas"
export function comprehendReadAll(): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500706)!;
    let readAllOpt: EffectOption = new EffectOption(listedOpt);
    return readAllOpt;
}

// "Máquinas"
export function comprehendMachines(): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500704)!;
    let machineOpt: EffectOption = new EffectOption(listedOpt);
    return machineOpt;
}

// Objetos
export function comprehendObjects(): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500706)!;
    let objectsOpt: EffectOption = new EffectOption(listedOpt);
    return objectsOpt;
}

// "Plantas"
export function comprehendPlants(): EffectOption {
    let listedOpt: ListedEffectOption = comprehendOptions.find(elem => elem.id === 500705)!;
    let plantsOpt: EffectOption = new EffectOption(listedOpt);
    return plantsOpt;
}

// **************************************************
// ** CONTROLE DE SORTE
// **************************************************
// Conceder Sorte
export function luckControlGiveLuck(): EffectOption {
    let listedOpt: ListedEffectOption = luckControlOptions.find(elem => elem.id === 500901)!;
    let giveLuckOpt: EffectOption = new EffectOption(listedOpt);
    return giveLuckOpt;
}

// "Forçar Re-rolagem"
export function luckControlForceReroll(): EffectOption {
    let listedOpt: ListedEffectOption = luckControlOptions.find(elem => elem.id === 500902)!;
    let forceRerollOpt: EffectOption = new EffectOption(listedOpt);
    return forceRerollOpt;
}

// "Gastar por Outros"
export function luckControlUseForOthers(): EffectOption {
    let listedOpt: ListedEffectOption = luckControlOptions.find(elem => elem.id === 500903)!;
    let useOthersOpt: EffectOption = new EffectOption(listedOpt);
    return useOthersOpt;
}

// "Negar Sorte"
export function luckControlNegateLuck(): EffectOption {
    let listedOpt: ListedEffectOption = luckControlOptions.find(elem => elem.id === 500904)!;
    let negateLuckOpt: EffectOption = new EffectOption(listedOpt);
    return negateLuckOpt;
}


// **************************************************
// ** Imunidade
// ****************************************************

// "Acertos Críticos"
export function immunityCriticalHits(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 503502)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Aprisionamento"
export function immunityEntanglement(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502002)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Condição Ambiental"
export function immunityEnvironment(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502003)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Condições Ambientais (Todas)"
export function immunityAllEnvironment(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502004)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Descritor Comum"
export function immunityCommonDescriptor(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502005)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Descritor Incomum"
export function immunityUncommonDescriptor(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502006)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Descritor Muito Comum"
export function immunityVeryCommonDescriptor(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502007)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Descritor Raro"
export function immunityRareDescriptor(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502008)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Doenças"
export function immunityDiseases(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502009)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeitos de Alteração"
export function immunityAlterationEffects(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502010)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeito de Dano"
export function immunityDamageType(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502011)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Efeitos de Fadiga"
export function immunityFatigue(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502012)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeitos de Fortitude"
export function immunityFortitude(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502013)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeitos Emocionais"
export function immunityEmotionalEffects(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502014)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeitos de Resistência"
export function immunityToughness(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502015)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeitos Sensoriais"
export function immunitySensorialEffects(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502016)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Efeitos de Vontade"
export function immunityWillpower(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502017)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Envelhecimento"
export function immunityAging(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502018)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Fome e Sede"
export function immunityStarvingThirst(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502019)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Perícias de Interação"
export function immunityInteractionSkills(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502020)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Personalizado"
export function immunityCustom(rank: number = 1, immunity: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502021)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.rank = rank;
    immunityOpt.traitText = immunity;
    return immunityOpt;
}

// "Sono"
export function immunitySleep(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502022)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Sufocamento"
export function immunitySuffocation(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502023)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    immunityOpt.traitText = sense;
    return immunityOpt;
}

// "Sufocamento (Todos)"
export function immunityAllSuffocation(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502024)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Suporte Vital"
export function immunityLifeSupport(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502025)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// "Venenos"
export function immunityPoison(): EffectOption {
    let listedOpt: ListedEffectOption = immunityOptions.find(elem => elem.id === 502026)!;
    let immunityOpt: EffectOption = new EffectOption(listedOpt);
    return immunityOpt;
}

// **************************************************
// ** MOVIMENTO
// ****************************************************

// Adaptação ao Ambiente
export function movementAdaptation(environment: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502701)!;
    let adaptationOpt: EffectOption = new EffectOption(listedOpt);
    adaptationOpt.traitText = environment;
    return adaptationOpt;
}

// Andar na Água
export function movementWalkOnWater(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502702)!;
    let walkWaterOpt: EffectOption = new EffectOption(listedOpt);
    walkWaterOpt.rank = rank;
    return walkWaterOpt;
}

// Balançar-se
export function movementSwinging(): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502703)!;
    let swingingOpt: EffectOption = new EffectOption(listedOpt);
    return swingingOpt;
}

// Deslizar
export function movementSlide(): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502704)!;
    let slideOpt: EffectOption = new EffectOption(listedOpt);
    return slideOpt;
}

// Escalar Paredes
export function movementWalkOnWalls(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502705)!;
    let wallWalkOpt: EffectOption = new EffectOption(listedOpt);
    wallWalkOpt.rank = rank;
    return wallWalkOpt;
}

// Estabilidade
export function movementSureFooted(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502706)!;
    let sureFootedOpt: EffectOption = new EffectOption(listedOpt);
    sureFootedOpt.rank = rank;
    return sureFootedOpt;
}

// Permear
export function movementPermeate(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502707)!;
    let permeateOpt: EffectOption = new EffectOption(listedOpt);
    permeateOpt.rank = rank;
    return permeateOpt;
}

// Queda Suave
export function movementSlowFall(): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502708)!;
    let slowFallOpt: EffectOption = new EffectOption(listedOpt);
    return slowFallOpt;
}

// Sem Rastros
export function movementTrackless(rank: number = 1, sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502709)!;
    let tracklessOpt: EffectOption = new EffectOption(listedOpt);
    tracklessOpt.rank = rank;
    tracklessOpt.traitText = sense;
    return tracklessOpt;
}

// Viagem Dimensional
export function movementDimensional(rank: number = 1, dimensions: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502710)!;
    let dimesionalOpt: EffectOption = new EffectOption(listedOpt);
    dimesionalOpt.rank = (rank > 2) ? 2 : rank;
    dimesionalOpt.traitText = (rank === 3) ? 'Todas as Dimensões' : dimensions;
    return dimesionalOpt;
}

// Viagem Espacial
export function movementSpaceTravel(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502711)!;
    let spaceTravelOpt: EffectOption = new EffectOption(listedOpt);
    spaceTravelOpt.rank = rank;
    return spaceTravelOpt;
}

// Viagem Temporal
export function movementTimeTravel(rank: number = 1, timeSpace: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = movementOptions.find(elem => elem.id === 502712)!;
    let timeTravelOpt: EffectOption = new EffectOption(listedOpt);
    timeTravelOpt.rank = (rank > 3) ? 3 : rank;
    timeTravelOpt.traitText = (rank === 3) ? 'Qualquer ponto no tempo' : timeSpace;
    return timeTravelOpt;
}

// **************************************************
// ** SENTIDOS
// **************************************************

// "Acurado"
export function sensesAccurate(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503501)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Acurado (Tipo)"
export function sensesAccurateType(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503502)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "À Distância"
export function sensesRanged(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503503)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Aguçado"
export function sensesAcute(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503504)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Aguçado (Tipo)"
export function sensesAcuteType(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503505)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Analítico"
export function sensesAnalytic(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503506)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Analítico (Tipo)"
export function sensesAnalyticType(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503507)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Contra-ataca Camuflagem"
export function sensesCountersConcealment(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503508)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Contra-ataca Todas Camuflagens"
export function sensesCountersAllConcealment(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503532)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Contra-ataca Ilusão"
export function sensesCounterIllusion(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503509)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Detecção"
export function sensesDetection(sense: string = '', rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503510)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    senseOpt.rank = (rank > 2) ? 2 : rank;
    return senseOpt;
}

// "Elo de Comunicação"
export function sensesCommunicationLink(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503511)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Estendido"
export function sensesExtended(sense: string = '', rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503512)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    senseOpt.rank = rank;
    return senseOpt;
}

// "Infravisão"
export function sensesInfravision(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503513)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Penetra Cobertura"
export function sensesPenetratesCover(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503514)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Percepção"
export function sensesAwareness(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503515)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Póscognição"
export function sensesPoscognition(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503516)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Precognição"
export function sensesPrecognition(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503517)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Rádio"
export function sensesRadio(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503518)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Radial"
export function sensesRadial(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503519)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Radial (Tipo)"
export function sensesAllRadial(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503520)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Rápido"
export function sensesRapid(sense: string = '', rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503521)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    senseOpt.rank = rank;
    return senseOpt;
}

// "Rastrear"
export function sensesTracking(sense: string = '', rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503522)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    senseOpt.rank = (rank > 2) ? 2 : rank;
    return senseOpt;
}

// "Sentido de Direção"
export function sensesDirectionSense(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503523)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Sentido de Distância"
export function sensesDistanceSense(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503524)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Sentido de Perigo"
export function sensesDangerSense(sense: string = ''): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503525)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.traitText = sense;
    return senseOpt;
}

// "Sentido de Tempo"
export function sensesTimeSense(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503526)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Ultra-Audição"
export function sensesUltraHearing(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503527)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Ultravisão"
export function sensesUltravision(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503528)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Visão Microscópica"
export function sensesMicroscopticVision(rank: number = 1): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503529)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    senseOpt.rank = (rank > 4) ? 4 : rank;
    return senseOpt;
}

// "Visão na Penumbra"
export function sensesLowLightVision(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503530)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}

// "Visão no Escuro"
export function sensesDarkvision(): EffectOption {
    let listedOpt: ListedEffectOption = sensesOptions.find(elem => elem.id === 503531)!;
    let senseOpt: EffectOption = new EffectOption(listedOpt);
    return senseOpt;
}