export const _PortControl = {
    currentPowerLevel: 10,
    currentPointsPerLevel: 15,
    latestPowerLevel: 10,
    currentIsPC: true,
    portLength: 1,
    prevAbilitiesRank: {
        strenght: 0,
        vigor: 0,
        agility: 0,
        dexterity: 0,
        fighting: 0,
        intelect: 0,
        awareness: 0,
        presence: 0
    }
}

/**
 * Gera um novo ID.
 * @returns {number}
**/
export function IDSeed(): number { 
    return (Date.now() * Math.random()); 
}