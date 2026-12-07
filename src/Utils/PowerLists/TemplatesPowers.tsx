import * as Powerbuilder from '../Builders-Factories/PowerBuilder';
import * as ModFactory from '../Builders-Factories/ModifiersFactory';
import * as OptionsFactory from '../Builders-Factories/EffectOptionsFactory';
import { Complication } from "../../Types/CharactersTraits/Complication";
import { Affliction, Damage, MultiplePowers, Power, PowerArray, PowerOptions } from "../../Types/CharactersTraits/Power";
import { IDSeed } from "../IDGenerator";
import { modifiersTreatment } from '../CharacterTreatment/ModifierTreatment';

export function powersTemplateList(): Power[] {
    let powerList: Power[] = [];

    

    return powerList;
}

/******************************************** */
/**
 * Retorna uma lista de Poderes normalmente associados a construtos.
 * @returns {Power[]} Lista de Poderes do Modelo.
**/
export function constructPowers(): Power[] {
    let powerList: Power[] = [];

    // Imunidade a Efeitos de Fortitude.
    powerList.push(Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude()));

    return powerList;   
}

/**
 * Retorna uma lista de complicações normalmente associadas a construtos.
 * @returns {Complication[]} Lista de Complicações.
**/
export function constructComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: '', description: '' },
        { id: IDSeed(), title: '', description: '' },
        { id: IDSeed(), title: '', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Alien Caçador
 * @returns {Power[]}
**/
export function alienHunterPowers(): Power[] {
    let powerList: Power[] = [];
    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas a 
 * Alien Caçador
 * @returns {Complication[]} Lista de Complicações.
**/
export function alienHunterComplications(): Complication[] {
    let complicationList: Complication[] = [
        {id: IDSeed(), title: "Caçado por Governo/Coorporação", description: '' },
        {id: IDSeed(), title: "Código de Conduta", description: '' },
        {id: IDSeed(), title: "Necessidade de provar a si mesmo", description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Alien Híbrido
 * @returns {Power[]}
**/
export function alienHybridPowers(): Power[] {
    let powerList: Power[] = [];

    // Aquático: Imunidade 3, Movimento 1 (Adatapação Ambiente), Sentidos 1 (Visão na Penumbra), Nadar 4

    let aquatic: MultiplePowers = Powerbuilder.createMultiplePowers('Aquático');
    aquatic.name = "Aquático";

    // Aquático     - Imunidade 3 (Afogamento, Frio, Pressão)
    let aquaticImmunity: PowerOptions = Powerbuilder.createImmunity('Imunidades Aquáticas', OptionsFactory.immunitySuffocation('Afogamento'), OptionsFactory.immunityEnvironment('Frio'), OptionsFactory.immunityEnvironment('Pressão'));
    aquatic.powers.push(aquaticImmunity);

    // Aquático     - Adaptação Aquática
    let aquaticAdaptation: PowerOptions = Powerbuilder.createMovement('Adaptação Aquática', OptionsFactory.movementAdaptation('Ambiente Aquático'));
    aquatic.powers.push(aquaticAdaptation);
    
    // Aquático     - Visão na Penumbra (503530)
    let aquaticSenses: PowerOptions = Powerbuilder.createSenses('Visão na Penumbra', OptionsFactory.sensesLowLightVision());
    aquatic.powers.push(aquaticSenses);

    powerList.push(aquatic);

    // Natação
    let swimming: Power = Powerbuilder.createSwimming('Natação', 4);
    powerList.push(swimming);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas a 
 * Alien Híbrido
 * @returns {Complication[]} Lista de Complicações.
**/
export function alienHybridComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Instintos Conflitantes', description: '' },
        { id: IDSeed(), title: 'Sentidos Conflitantes', description: '' },
        { id: IDSeed(), title: 'Hábitos Alimentares Estranhos', description: '' }
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Alien Infiltrador
 * @returns {Power[]}
**/
export function alienInfiltratorPowers(): Power[] {
    let powerList: Power[] = [];

    // Leitura Mental
    powerList.push(Powerbuilder.createMindReading('Leitura Mental', 4));

    // Morfar 3, Ação Movimento
    let morph: Power = Powerbuilder.createMorph('Morfar', 3);
    morph.flaws.push(ModFactory.createIncreasedAction());
    modifiersTreatment(morph, ...morph.flaws);
    powerList.push(morph);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas a 
 * Alien Infiltrador
 * @returns {Complication[]} Lista de Complicações.
**/
export function alienInfiltratorComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: "Incapaz de separar memórias", description: '' },
        { id: IDSeed(), title: 'Fácil de se perder no papel', description: '' },
        { id: IDSeed(), title: 'Caçado por antigos líderes/governo/corporação', description: '' }
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Anjo
 * @returns {Power[]}
**/
export function angelPowers(): Power[] {
    let powerList: Power[] = [];
    
    // Pasmar em Área Percepção
    let dazzle: Affliction = Powerbuilder.createAffliction('Pasmar', 1, 4, 'Esquiva', 'Fortitude', 'Visão Prejudicada', 'Visão Desabilitada', 'Visão Desatenta');
    dazzle.extras.push(ModFactory.createArea(1, 'Percepção'), ModFactory.createCumulative());
    dazzle.flaws.push(ModFactory.createLimited(1, 'Apenas um sentido'));

    // EA: Controle de Emoção
    let emotionControl: Affliction = Powerbuilder.createAffliction(
        'Controle de Emoções', 
        3, 
        4, 
        'Vontade', 
        'Vontade', 
        'Prejudicado', 
        'Desabilitado', 
        'Incapacitado'
    );
    emotionControl.flats.push(ModFactory.createSubtle(1, 'Detectar Sentidos Mentais'), ModFactory.createVariableDescriptor(1, 'Emoções'));

    // Arranjo
    let divinePowers: PowerArray = Powerbuilder.createArray('Poderes Divinos', dazzle, emotionControl);

    powerList.push(divinePowers);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas a 
 * Anjos
 * @returns {Complication[]} Lista de Complicações.
**/
export function angelComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Suscetível à Tentação', description: '' },
        { id: IDSeed(), title: 'Aprendendo a ser humano', description: '' },
        { id: IDSeed(), title: 'Seguindo Ordens estranhas', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Bastet
 * @returns {Power[]}
**/
export function bastetPowers(): Power[] {
    let powerList: Power[] = [];

    // Garras: Dano baseado em Força 2
    powerList.push(Powerbuilder.createDamage('Garras', 1, 2, true));

    // Salto 3
    powerList.push(Powerbuilder.createLeaping('Salto', 3));

    // Sentidos 3 (Visão na Penumbra, Rastrear Olfato)
    powerList.push(
        Powerbuilder.createSenses('Sentidos Aprimorados', 
        OptionsFactory.sensesAcute('Olfato'), 
        OptionsFactory.sensesTracking('Olfato'), 
        OptionsFactory.sensesLowLightVision())
    );

    // Encolhimento 8
    powerList.push(Powerbuilder.createShrinking('Forma de Gato', 8));

    // Membro Extra: Rabo
    powerList.push(Powerbuilder.createExtraLimbs('Rabo'));

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Bastet
 * @returns {Complication[]} Lista de Complicações.
**/
export function bastetComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Fácil de irritar', description: '' },
        { id: IDSeed(), title: 'Caçado por caçadores de monstros', description: '' },
        { id: IDSeed(), title: 'Facilmente distraível', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Demônio
 * @returns {Power[]}
**/
export function demonPowers(): Power[] {
    let powerList: Power[] = [];

    // Controle de Fogo: Mover Objetos 6 Percepção, Limitado a Fogo
    let fireControl: Power = Powerbuilder.createMoveObjects('Controle de Fogo', 6);
    fireControl.extras.push(ModFactory.createIncreasedRange());
    modifiersTreatment(fireControl, ...fireControl.extras);
    fireControl.flaws.push(ModFactory.createMoveObjectsLimitedMaterial('Apenas Fogo'));

    // EA: Rajada de Fogo 6
    let fireBlast: Damage = Powerbuilder.createDamage('Rajada de Fogo', 2, 6);

    // Arranjo
    let demonicPowers: PowerArray = Powerbuilder.createArray('Poderes Demoníacos', fireControl, fireBlast);
    powerList.push(demonicPowers);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Demônio
 * @returns {Complication[]} Lista de Complicações.
**/
export function demonComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Caçado por outros demônios/forças angelicais', description: '' },
        { id: IDSeed(), title: 'Buscando perdão por suas ações', description: '' },
        { id: IDSeed(), title: 'Questionando sua capacidade de se manter "bom"', description: '' }
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Doppelganger
 * @returns {Power[]}
**/
export function doppelgangerPowers(): Power[] {
    let powerList: Power[] = [];

    // Leitura Mental 4
    powerList.push(Powerbuilder.createMindReading('Leitura Mental', 4));

    // Morfar 3
    let morph: Power = Powerbuilder.createMorph('Morfar', 3);
    morph.description = 'Humanoides';
    powerList.push(morph);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Doppelganger
 * @returns {Complication[]} Lista de Complicações.
**/
export function doppelgangerComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Crise de Identidade', description: '' },
        { id: IDSeed(), title: 'Confusão de Memória', description: '' },
        { id: IDSeed(), title: 'Apenas capaz de imitar aparências e identidades existentes', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Drone
 * @returns {Power[]}
**/
export function swarmerPowers(): Power[] {
    let powerList: Power[] = [];

    // Garras - Dano baseado em Força 2
    powerList.push(Powerbuilder.createDamage('Garras', 1, 2, true));

    // Salto 3
    powerList.push(Powerbuilder.createLeaping('Salto', 3));

    // Velocidade 3
    powerList.push(Powerbuilder.createSpeed('Velocidade', 3));

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * swarmer
 * @returns {Complication[]} Lista de Complicações.
**/
export function swarmerComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Facilmente leal aos outros demais', description: '' },
        { id: IDSeed(), title: 'Abstinência de ligação mental reconfortante', description: '' },
        { id: IDSeed(), title: 'Caçado pela colmeia/enxame', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Experimento Científico Maluco
 * @returns {Power[]}
**/
export function scientificExperimentPowers(): Power[] {
    let powerList: Power[] = [];

    // Movimento 3 (Escalar Paredes 2, Queda Suave)
    powerList.push(
        Powerbuilder.createMovement('Movimento Especial', 
        OptionsFactory.movementWalkOnWalls(2), 
        OptionsFactory.movementSlowFall())
    );

    // Rapidez 2
    powerList.push(Powerbuilder.createQuickness('Rapidez', 2));
    
    // Sentidos 2 (Visão Radial, Visão na Penumbra)
    powerList.push(
        Powerbuilder.createSenses('Sentidos Especiais', 
        OptionsFactory.sensesRadial('Visão Normal'), 
        OptionsFactory.sensesLowLightVision())
    );
    
    // Velocidade 1
    powerList.push(Powerbuilder.createSpeed());

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Experimento Científico Maluco
 * @returns {Complication[]} Lista de Complicações.
**/
export function scientificExperimentComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Dificuldade de entender outras pessoas', description: '' },
        { id: IDSeed(), title: 'Vagarosamente perdendo controle humano', description: '' },
        { id: IDSeed(), title: 'Incapaz de medir a própria força', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * ghost
 * @returns {Power[]}
**/
export function ghostPowers(): Power[] {
    let powerList: Power[] = [];

    // Imunidade 30 (Efeitos de Fortitude)
    powerList.push(Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude()));

    // Invisibilidade - Camuflagem 2 (Visão Normal)
    powerList.push(Powerbuilder.createConcealment('Invisibilidade', OptionsFactory.concealOneVisual('Visão Normal')));

    // Telecinese: Mover Objetos 3, Dano, afeta corporeo 3, preciso
    let telekinesis: Power = Powerbuilder.createMoveObjects('Telecinse', 3);
    telekinesis.flats.push(ModFactory.createAffectsCorporeal(3), ModFactory.createPrecise());
    telekinesis.extras.push(ModFactory.createMoveObjectsDamage());
    powerList.push(telekinesis);

    // Intangibilidade 4, Inato, Permanente
    let insubstantial: Power = Powerbuilder.createInsubstantial('Intangibilidade', 4);
    insubstantial.flats.push(ModFactory.createInnate());
    insubstantial.flaws.push(ModFactory.createPermanent());
    modifiersTreatment(insubstantial, ...insubstantial.flaws);
    powerList.push(insubstantial);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * ghost
 * @returns {Complication[]} Lista de Complicações.
**/
export function ghostComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Amarrado a local (deve voltar uma vez por dia)', description: '' },
        { id: IDSeed(), title: 'Amarrado a Pessoa', description: '' },
        { id: IDSeed(), title: 'Amnesia sobre a vida antes da morte', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Fera
 * @returns {Power[]}
**/
export function beastPowers(): Power[] {
    let powerList: Power[] = [];
    
    // Armas Naturais: Dano baseado em Força 2
    powerList.push(Powerbuilder.createDamage('Armas Naturais', 1, 2, true));
    
    // Sentidos 3 (Olfato Aguçado, Visão na Penumbra, Rastrear [Olfato]);
    powerList.push(
        Powerbuilder.createSenses('Sentidos Aprimorados', 
        OptionsFactory.sensesAcute('Olfato'), 
        OptionsFactory.sensesTracking('Olfato'), 
        OptionsFactory.sensesLowLightVision())
    );

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas a
 * Fera
 * @returns {Complication[]} Lista de Complicações.
**/
export function beastComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Facilmente irritável e frustrado', description: '' },
        { id: IDSeed(), title: 'Caçado por sociedade/organização', description: '' },
        { id: IDSeed(), title: 'Medo de sua própria força', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Familiar
 * @returns {Power[]}
**/
export function familiarPowers(): Power[] {
    let powerList: Power[] = [];

    // Glamour: Ilusão 4 (Tudos Sentidos), Seletivo, Resistível por Vontade
    let glamour: Power = Powerbuilder.createIllusion('Glamour', 4, 5);
    glamour.extras.push(ModFactory.createIllusionSelective());
    glamour.flaws.push(ModFactory.createIllusionResistible('Vontade'));
    powerList.push(glamour);

    // Invisibilidade - Camuflagem 2 (Visão Normal)
    powerList.push(Powerbuilder.createConcealment('Invisibilidade', OptionsFactory.concealOneVisual('Visão Normal')));

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * familiar
 * @returns {Complication[]} Lista de Complicações.
**/
export function familiarComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Caçado pelo criador', description: '' }, 
        { id: IDSeed(), title: 'Fome por Magia', description: '' }, 
        { id: IDSeed(), title: 'Guardador de segredo', description: '' }, 
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Golem
 * @returns {Power[]}
**/
export function golemPowers(): Power[] {
    let powerList: Power[] = [];

    // Proteção 4
    powerList.push(Powerbuilder.createProtection('Proteção', 4));
    // SuperForça: Levantamento de Carga 4
    powerList.push(Powerbuilder.createPowerLifting('Super-Força', 4));

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao 
 * Golem
 * @returns {Complication[]} Lista de Complicações.
**/
export function golemComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Inocente e Curioso', description: '' },
        { id: IDSeed(), title: 'Não tem noção da própria força', description: '' },
        { id: IDSeed(), title: 'Runa mágica o desativa', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Imortal
 * @returns {Power[]}
**/
export function immortalPowers(): Power[] {
    let powerList: Power[] = [];

    // Cura 4 Limitado a si.
    let selfHealing: Power = Powerbuilder.createHealing('Cura Pessoal', 4);
    selfHealing.flaws.push(ModFactory.createLimited(1, 'Apenas pessoal'));
    powerList.push(selfHealing);

    // Imortalidade 5
    powerList.push(Powerbuilder.createImmortality('Imortalidade', 5));

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Imortal
 * @returns {Complication[]} Lista de Complicações.
**/
export function immortalComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Confundido com demônio', description: '' },
        { id: IDSeed(), title: 'Jurado a ajudar', description: '' },
        { id: IDSeed(), title: 'Caçado por segredos de imortalidade', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Licantropo
 * @returns {Power[]}
**/
export function lycanthropePowers(): Power[] {
    let powerList: Power[] = [];

    // Crescimento 1, Contínuo
    let growth: Power = Powerbuilder.createGrowth();
    growth.extras.push(ModFactory.createIncreasedDuration());
    modifiersTreatment(growth, ...growth.extras);
    powerList.push(growth);

    // Morfar 1
    powerList.push(Powerbuilder.createMorph('Forma de Licantropo'));

    // Proteção 4 Impenetrável (Não contra armas de prata)
    let protection: Power = Powerbuilder.createProtection('Proteção', 4);
    protection.extras.push(ModFactory.createImpervious());
    protection.flaws.push(ModFactory.createLimited(1, 'Não contra armas de prata'));
    powerList.push(protection);

    // Garras: Dano baseado em Força 2
    powerList.push(Powerbuilder.createDamage('Garras', 1, 2, true));

    // Sentidos 3 (Visão na Penumbra, Rastrear Olfato)
    powerList.push(
        Powerbuilder.createSenses('Sentidos Aprimorados', 
        OptionsFactory.sensesAcute('Olfato'), 
        OptionsFactory.sensesTracking('Olfato'), 
        OptionsFactory.sensesLowLightVision())
    );

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Licantropo
 * @returns {Complication[]} Lista de Complicações.
**/
export function lycanthropeComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Medo de Mudar de Forma', description: '' },
        { id: IDSeed(), title: 'Mais animalesco', description: '' },
        { id: IDSeed(), title: 'Medo de machucar alguém', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Múmia
 * @returns {Power[]}
**/
export function mummyPowers(): Power[] {
    let powerList: Power[] = [];
    
    // Imortalidade 5
    powerList.push(Powerbuilder.createImmortality('Imortalidade', 5));

    // Imunidade Envelhecimento e Suporte Vital 
    powerList.push(
        Powerbuilder.createImmunity('Imunidades', 
        OptionsFactory.immunityAging(), 
        OptionsFactory.immunityLifeSupport())
    );

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Múmia
 * @returns {Complication[]} Lista de Complicações.
**/
export function mummyComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Obrigação aos deuses anciões', description: '' },
        { id: IDSeed(), title: 'Não consegue se relacionar com tempos modernos', description: '' },
        { id: IDSeed(), title: 'Corpo vivo mumificado', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Possessor
 * @returns {Power[]}
**/
export function possessorPowers(): Power[] {
    let powerList: Power[] = [];

    // Imunidade 30 (Efeitos de Fortitude)
    powerList.push(Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude()));

    // Invisibilidade - Camuflagem 2 (Visão Normal)
    powerList.push(Powerbuilder.createConcealment('Invisibilidade', OptionsFactory.concealOneVisual('Visão Normal')));

    // Possessão: Aflição 
    let possession: Affliction = Powerbuilder.createAffliction('Possessão', 3, 1, 'Vontade', 'Vontade', 'Tonto', 'Compelido', 'Controlado');
    possession.flats.push(ModFactory.createSubtle(1, 'Sentidos Detecção Mental'), ModFactory.createAffectsCorporeal(4));
    possession.extras.push(ModFactory.createCustomExtraPerRank(1, 'Funde-se com o alvo'), ModFactory.createCumulative());
    powerList.push(possession);

    // Intangibilidade 4, Inato, Permanente
    let insubstantial: Power = Powerbuilder.createInsubstantial('Intangibilidade', 4);
    insubstantial.flats.push(ModFactory.createInnate());
    insubstantial.flaws.push(ModFactory.createPermanent());
    powerList.push(insubstantial);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Possessor
 * @returns {Complication[]} Lista de Complicações.
**/
export function possessorComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Viciado em possuir alvos', description: '' },
        { id: IDSeed(), title: 'Desejo de voltar a vida através de seus alvos', description: '' },
        { id: IDSeed(), title: 'Necessidade de proteger alguém', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Robô
 * @returns {Power[]}
**/
export function robotPowers(): Power[] {
    let powerList: Power[] = [];

    // Armadura: Proteção 5, Impenetrável
    let armor: Power = Powerbuilder.createProtection('Proteção', 5);
    armor.extras.push(ModFactory.createImpervious());
    powerList.push(armor);
    
    // Datalink: Comunicação 1 Rádio, Sentidos 2 (Infravisão, Rádio)
    
    let communication: Power = Powerbuilder.createCommunication('Datalink', 1, 'Radio', 'Rádio-Frequência de Rádio de Ondas Curtas');
    
    // Sentidos 2 (Infravisão, Rádio)
    let dataSenses: PowerOptions = Powerbuilder.createSenses('Sentidos Especiais', OptionsFactory.sensesInfravision(), OptionsFactory.sensesRadio());
    
    let dataLink: MultiplePowers = Powerbuilder.createMultiplePowers('Datalink', communication, dataSenses);
    powerList.push(dataLink);

    // Robô: Imunidade 30 (Efeitos de Fortitude)
    let immunityFortitude: PowerOptions = Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude());
    powerList.push(immunityFortitude);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Robô
 * @returns {Complication[]} Lista de Complicações.
**/
export function robotComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: "Lutando contra programação original", description: ''},
        { id: IDSeed(), title: "Caçado por criador/corporação", description: ''},
        { id: IDSeed(), title: "Limpeza de programação revela função misteriosa", description: ''}
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Vampiro Clássico
 * @returns {Power[]}
**/
export function classicVampirePowers(): Power[] {
    let powerList: Power[] = [];
    
    //  Sugar Sangue: Enfraquecer Vigor 3, Resistido por Fortitude, Baseado em agarrar, limitado a sugar uma graduação por rodada
    let drawBlood: Power = Powerbuilder.createWeaken('Sugar Sangue', 1, 3, 'Vigor', 'Fortitude');
    drawBlood.flaws.push(
        ModFactory.createLimited(1, "Limitado a sugar uma graduação por rodada"), 
        ModFactory.createGrabBased()
    );

    // Controle de Emoções: Aflição Percepção Cumulativa, Vontade, prejudicado, desabilitado, incapacitado. Sutil, Descritor Variável
    let emotionControl: Affliction = Powerbuilder.createAffliction(
        'Controle de Emoções', 
        3, 4, 
        'Vontade', 'Vontade', 
        'Prejudicado', 
        'Desabilitado', 
        'Incapacitado'
    );
    emotionControl.flats.push(
         ModFactory.createSubtle(1, 'Percepção CD 20'), 
         ModFactory.createVariableDescriptor(1, 'Emoções')
    );

    let vampireAbilities: PowerArray = Powerbuilder.createArray('Habilidades Vampíricas', drawBlood, emotionControl);
    vampireAbilities.name = "Habilidades Vampíricas";
    powerList.push(vampireAbilities);

    // Voo 3
    let flight: Power = Powerbuilder.createFlight('Voo', 3);
    powerList.push(flight);

    // Invulnerabilidade Morto-Vivo: Imortalidade 2 (Limitado, quando não estacado ou decapitado)
    let immortality: Power = Powerbuilder.createImmortality('Invulnerabilidade Morto-Viva', 2);
    immortality.flaws.push(ModFactory.createLimited(1, 'Não volta a vida quando estacado ou decapitado'));

    // Imunidade 30: Efeitos de Fortitude
    let immunityFortitude: PowerOptions = Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude());
    powerList.push(immunityFortitude);

    // Proteção 7 Impenetrável (não contra armas sagradas)
    let protection: Power = Powerbuilder.createProtection('Proteção', 7);
    protection.extras.push(ModFactory.createImpervious());
    protection.flaws.push(ModFactory.createLimited(1, 'Não contra armas sagradas'));
    powerList.push(protection);

    // Forma de Névoa: Intangibilidade 2
    let mistForm: Power = Powerbuilder.createInsubstantial('Forma de Névoa', 2);
    powerList.push(mistForm);

    // Caminhada da Aranha: Escalar paredes 1
    let spiderCrawl: PowerOptions = Powerbuilder.createMovement('Caminhada da Aranha', OptionsFactory.movementWalkOnWalls());
    powerList.push(spiderCrawl);

    return powerList;
}

/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Vampiro Clássico
 * @returns {Complication[]} Lista de Complicações.
**/
export function classicVampireComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Caçado por caçadores de vampiros', description: '' },
        { id: IDSeed(), title: 'Anacronista', description: '' },
        { id: IDSeed(), title: 'Lamentando antigos erros', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Vampiro Metrossexual
 * @returns {Power[]}
**/
export function metroVampirePowers(): Power[] {
    let powerList: Power[] = [];
    
    // Sugar Sangue: Enfraquecer Vigor 3, Resistido por Fortitude,  Baseado em agarrar, limitado a sugar uma graduação por rodada
    let drawBlood: Power = Powerbuilder.createWeaken('Sugar Sangue', 1, 3, 'Vigor', 'Fortitude');
    drawBlood.flaws.push(
        ModFactory.createLimited(1, "Limitado a sugar uma graduação por rodada"), 
        ModFactory.createGrabBased()
    );

    // Controle de Emoções: Aflição Percepção Cumulativa, Vontade, prejudicado, desabilitado, incapacitado. Sutil, Descritor Variável
    let emotionControl: Affliction = Powerbuilder.createAffliction(
        'Controle de Emoções', 
        3, 4, 
        'Vontade', 'Vontade', 
        'Prejudicado', 
        'Desabilitado', 
        'Incapacitado'
    );
    emotionControl.flats.push(
        ModFactory.createSubtle(1, 'Percepção CD 20'), 
        ModFactory.createVariableDescriptor(1, 'Emoções')
    );

    let vampireAbilities: PowerArray = Powerbuilder.createArray('Habilidades Vampíricas', drawBlood, emotionControl);
    vampireAbilities.name = "Habilidades Vampíricas";
    powerList.push(vampireAbilities);

    // Voo 3
    let flight: Power = Powerbuilder.createFlight('Voo', 3);
    powerList.push(flight);

    // Invulnerabilidade Morto-Vivo: Imortalidade 2 (Limitado, quando não estacado ou decapitado)
    let immortality: Power = Powerbuilder.createImmortality('Invulnerabilidade Morto-Viva', 2);
    immortality.flaws.push(ModFactory.createLimited(1, 'Não volta a vida quando estacado ou decapitado'));

    // Imunidade 30: Efeitos de Fortitude
    let immunityFortitude: PowerOptions = Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude());
    powerList.push(immunityFortitude);

    // Proteção 7 Impenetrável (não contra armas sagradas)
    let protection: Power = Powerbuilder.createProtection('Proteção', 7);
    protection.extras.push(ModFactory.createImpervious());
    protection.flaws.push(ModFactory.createLimited(1, 'Não contra armas sagradas'));
    powerList.push(protection);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Vampiro Metrossexual
 * @returns {Complication[]} Lista de Complicações.
**/
export function metroVampireComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Alienado da sociedade vampírica', description: '' },
        { id: IDSeed(), title: 'Solitário em busca de outros', description: '' },
        { id: IDSeed(), title: 'Lutando contra fome', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Zumbi
 * @returns {Power[]}
**/
export function zombiePowers(): Power[] {
    let powerList: Power[] = [];

    // Proteção 3
    let protection: Power = Powerbuilder.createProtection('Proteção', 3);
    powerList.push(protection);

    // Imunidade a Efeitos de Fortitude.
    // Imunidade 30: Efeitos de Fortitude
    let immunityFortitude: PowerOptions = Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude());
    powerList.push(immunityFortitude);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Zumbi
 * @returns {Complication[]} Lista de Complicações.
**/
export function zombieComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Incapaz de sentir sensações', description: '' },
        { id: IDSeed(), title: 'Fome por cérebros/carne', description: '' },
        { id: IDSeed(), title: 'Odores decadentes estranhos', description: '' },
    ];
    return complicationList;
}
/******************************************** */
/******************************************** */
/**
 * Retorna a lista de poderes para o Modelo 
 * Zumbi
 * @returns {Power[]}
**/
export function brainlessZombiePowers(): Power[] {
    let powerList: Power[] = [];

    // Proteção 5
    let protection: Power = Powerbuilder.createProtection('Proteção', 5);
    powerList.push(protection);

    // Imunidade 30: Efeitos de Fortitude
    let immunityFortitude: PowerOptions = Powerbuilder.createImmunity('Imunidade a Fortitude', OptionsFactory.immunityFortitude());
    powerList.push(immunityFortitude);

    return powerList;
}
/**
 * Retorna uma lista de complicações normalmente associadas ao
 * Zumbi
 * @returns {Complication[]} Lista de Complicações.
**/
export function brainlessZombieComplications(): Complication[] {
    let complicationList: Complication[] = [
        { id: IDSeed(), title: 'Aparência decadente', description: '' },
        { id: IDSeed(), title: 'Fome por cérebros/carne', description: '' },
        { id: IDSeed(), title: 'Mordida pode causar infecção', description: '' },
    ];
    return complicationList;
}