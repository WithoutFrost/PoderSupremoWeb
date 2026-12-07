import { toast } from 'react-toastify';
import Character from "../../Types/Character";
import { Advantage, ImprovedCritical, MinionSideKick } from "../../Types/CharactersTraits/Advantage";
import { Power } from '../../Types/CharactersTraits/Power';
import { Skill } from "../../Types/CharactersTraits/Skill";
import { nameClamping } from '../StringUtils';
import { _NotificationStyle } from '../TraitRendering/NotificationRendering';
import * as CharacterBuilder from "./CharacterBuilder";

export class CharacterManager {

    character: (Character|undefined);

    constructor(character?: Character) { this.character = character; }

    public setCharacter(character: Character) { this.character = character; }

    /**
     * Define o valor de uma Habilidade.
     * @param {string} abiName Abreviação do nome da Habilidade.
     * @param {number} value Novo valor para a Habilidade.
     * @param {Character} character Personagem a ser alterado. Por padrão, o adicionado ao updater.
    **/
    public setAbility(abiName: string, value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        abiName = abiName.toUpperCase();
        switch(abiName) {
            default: return;
            // 0 - Força
            case 'FOR': character.abilities[0].rank = value; break;
            // 1 - Vigor
            case 'VIG': character.abilities[1].rank = value; break;
            // 2 - Agilidade
            case 'AGI': character.abilities[2].rank = value; break;
            // 3 - Destreza
            case 'DES': character.abilities[3].rank = value; break;
            // 4 - Luta
            case 'LUT': character.abilities[4].rank = value; break;
            // 5 - Intelecto
            case 'INT': character.abilities[5].rank = value; break;
            // 6 - Prontidão
            case 'PRO': character.abilities[6].rank = value; break;
            // 7 - Presença
            case 'PRE': character.abilities[7].rank = value; break;
        }
    }

    /**
     * Define o valor de uma Habilidade.
     * @param {string} abiName Abreviação do nome da Habilidade.
     * @param {number} value Novo valor para a Habilidade.
     * @param {Character} character Personagem a ser alterado. Por padrão, o adicionado ao updater.
    **/
    public addAbility(abiName: string, value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        abiName = abiName.toUpperCase();
        switch(abiName) {
            default: return;
            // 0 - Força
            case 'FOR': character.abilities[0].rank += value; break;
            // 1 - Vigor
            case 'VIG': character.abilities[1].rank += value; break;
            // 2 - Agilidade
            case 'AGI': character.abilities[2].rank += value; break;
            // 3 - Destreza
            case 'DES': character.abilities[3].rank += value; break;
            // 4 - Luta
            case 'LUT': character.abilities[4].rank += value; break;
            // 5 - Intelecto
            case 'INT': character.abilities[5].rank += value; break;
            // 6 - Prontidão
            case 'PRO': character.abilities[6].rank += value; break;
            // 7 - Presença
            case 'PRE': character.abilities[7].rank += value; break;
        }
    }

    /**
     * Define determinada Habilidade como Ausente/Não-Ausente.
     * @param abiName Abreviação do nome da Habilidade.
     * @param value Status para a Ausência. (True = Habilidade Ausente).
     * @param character 
    **/
    public setNull(abiName: string, value: boolean, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        abiName = abiName.toUpperCase();
        switch(abiName) {
            default: return;
            // 0 - Força
            case 'FOR': 
                character.abilities[0].isNull = value;
                character.abilities[0].rank = -5;
                break;
            // 1 - Vigor
            case 'VIG': 
                character.abilities[1].isNull = value;
                character.abilities[1].rank = -5;
                break;
            // 2 - Agilidade
            case 'AGI': 
                character.abilities[2].isNull = value;
                character.abilities[2].rank = -5;
                break;
            // 3 - Destreza
            case 'DES': 
                character.abilities[3].isNull = value;
                character.abilities[3].rank = -5;
                break;
            // 4 - Luta
            case 'LUT': 
                character.abilities[4].isNull = value;
                character.abilities[4].rank = -5;
                break;
            // 5 - Intelecto
            case 'INT': 
                character.abilities[5].isNull = value;
                character.abilities[5].rank = -5;
                break;
            // 6 - Prontidão
            case 'PRO': 
                character.abilities[6].isNull = value;
                character.abilities[6].rank = -5;
                break;
            // 7 - Presença
            case 'PRE': 
                character.abilities[7].isNull = value;
                character.abilities[7].rank = -5;
                break;
        }
    }

    /**
     * Define todos valores de Habilidade para o Personagem.
     * @param {number[]} abilitiesRanks Lista de Valores de Habilidades.
     * @param character Personagem a ser alterado. Por padrão, o adicionado ao updater.
    **/
    public setAbilities(abilitiesRanks: number[], character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        for(let i = 0; i < abilitiesRanks.length; i++) {
            character.abilities[i].rank = abilitiesRanks[i];
        }
    }

    /**
     * Define valor para Habilidade Força do Personagem.
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
    **/
    public setStrength(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[0].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Força do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addStrength(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[0].rank += value;
    }


    /**
     * 
     * @param character Personagem a ser definido como Null
    **/
    public setNullStrength(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[0].isNull = state;
    }

    /**
     * Define valor para Habilidade Vigor do Personagem.
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
    **/
    public setVigor(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[1].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Vigor do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addVigor(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[1].rank += value;
    }


    /**
     * 
     * @param character Personagem a ser definido como Null
    **/
    public setNullVigor(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[1].isNull = state;
    }

    /**
     * Define valor para Habilidade Agilidade do Personagem
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
    **/
    public setAgility(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[2].rank = value;
    }
   
    
    /**
     * Adiciona um valor para a Habilidade pa do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addAgility(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[2].rank += value;
    }


    /**
    * 
    * @param character Personagem a ser definido como Null
    **/
    public setNullAgility(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[2].isNull = state;
    }
   
    /**
     * Define valor para Habilidade Destreza do Personagem
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
     */
    public setDexterity(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[3].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Destr do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addDexterity(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[3].rank += value;
    }


    /**
     * @param character Personagem a ser definido como Null
    **/
    public setNullDexterity(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[3].isNull = state;
    }

    /**
     * Define valor para Habilidade Luta do Personagem
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
    **/
    public setFighting(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[4].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Luta  do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addFighting(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[4].rank += value;
    }


    /**
     * @param character Personagem a ser definido como Null
    **/
    public setNullFighting(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[4].isNull = state;
    }

    /**
     * Define valor para Habilidade Intelecto do Personagem
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
    **/
    public setIntellect(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[5].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Intel do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addIntellect(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[5].rank += value;
    }


    /**
     * @param character Personagem a ser definido como Null
    **/
    public setNullIntellect(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[5].isNull = state;
    }

    /**
     * Define valor para Habilidade Prontidão do Personagem
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
     */
    public setAwareness(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[6].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Pront do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addAwareness(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[6].rank += value;
    }


    /**
     * @param character Personagem a ser definido como Null
    **/
    public setNullAwareness(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[6].isNull = state;
    }

    /**
     * Define valor para Habilidade Presença do Personagem
     * @param {number} value Novo valor para Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Por padrão, o personagem adicionado ao Updater.
     */
    public setPresense(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[7].rank = value;
    }

    /**
     * Adiciona um valor para a Habilidade Prese do Personagem.
     * @param {number} value Valor a ser adicionado à Habilidade.
     * @param character Personagem a ser alterado o valor da Habilidade. Se não houver nenhum, usa o adicionado ao Personagem.
    **/
    public addPresense(value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[7].rank += value;
    }


    /**
     * @param character Personagem a ser definido como Null
    **/
    public setNullPresense(state: boolean, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.abilities[7].isNull = state;
    }

    /**
     * Define o valor para todas as Defesas do Personagem.
     * @param {number[]} defensesRanks Lista de Valores de Defesas. Sem Resistência.
     * @param character Personagem a ser alterado. Por padrão, o adicionado ao updater. 
    **/
    public setDefenses(defensesRanks: number[], character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        // Esquiva
        character.defenses[0].rank = defensesRanks[0];
        // Aparar
        character.defenses[1].rank = defensesRanks[1];
        // Fortitude
        character.defenses[3].rank = defensesRanks[2];
        // Vontade
        character.defenses[4].rank = defensesRanks[3];
    }

    /**
     * Define o valor para a Defesa Esquiva do Personagem.
     * @param {number} value Novo valor para a Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
    **/
    public setDodge(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[0].rank = value;
    }

    /**
     * Adiciona valor para graduação da Defesa Esquiva.
     * @param {number} value Valor a ser somado à Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
    **/
    public addDodge(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[0].rank += value;
    }

    /**
     * Define o valor para a Defesa Aparar do Personagem.
     * @param {number} value Novo valor para a Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
    **/
    public setParry(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[1].rank = value;
    }

    /**
     * Adiciona valor para graduação da Defesa Aparar.
     * @param {number} value Valor a ser somado à Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
    **/
    public addParry(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[1].rank += value;
    }

    /**
     * Define o valor para a Defesa Fortitude do Personagem.
     * @param {number} value Novo valor para a Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
    **/
    public setFortitude(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[3].rank = value;
    }

    /**
     * Adiciona valor para graduação da Defesa Fortitude.
     * @param {number} value Valor a ser somado à Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
     */
    public addFortitude(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[3].rank += value;
    }

    /**
     * Define o valor para a Defesa Vontade do Personagem.
     * @param {number} value Novo valor para a Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
    **/
    public setWillpower(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[4].rank = value;
    }

    /**
     * Adiciona valor para graduação da Defesa Vontade.
     * @param {number} value Valor a ser somado à Defesa.
     * @param character Personagem a ser alterado. Por padrão, o adicionado no Updater.
     */
    public addWillpower(value: number, character?: Character) {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        character.defenses[4].rank += value;
    }

    /**
     * Aumenta uma perícia por seu nome.
     * @param {string} skillName Nome abreviado da Perícia, sem acento, quatro primeiras letras (Ex: Acro, Veic, Furt, etc.)
     * @param {number} value Valor novo para Perícia.
     * @param character Personagem a ser editado a perícia
    **/
     public setSkill(skillName: string, value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }
        
        if(character === undefined) throw new Error('Não há personagem nesta ficha');

        skillName = skillName.toUpperCase();
        switch(skillName) {
            default: return;
            case ('ACRO' || 'ACROBACIAS'): 		character.skills[0].rank = value; break;
            case ('ATLE' || 'ATLETISMO'): 		character.skills[1].rank = value; break;
            case ('ENGA' || 'ENGANAÇÃO'): 		character.skills[2].rank = value; break;
            case ('FURT' || 'FURTIVIDADE'): 	character.skills[3].rank = value; break;
            case ('INTI' || 'INTIMIDAÇÃO'): 	character.skills[4].rank = value; break;
            case ('INTU' || 'INTUIÇÃO'): 		character.skills[5].rank = value; break;
            case ('INVE' || 'INVESTIGAÇÃO'): 	character.skills[6].rank = value; break;
            case ('PERC' || 'PERCEPÇÃO'): 		character.skills[7].rank = value; break;
            case ('PERS' || 'PERSUASÃO'): 		character.skills[8].rank = value; break;
            case ('PRES' || 'PRESTIDIGITAÇÃO'): character.skills[9].rank = value; break;
            case ('TECN' || 'TECNOLOGIA'): 		character.skills[10].rank = value; break;
            case ('TRAT' || 'TRATAMENTO'): 		character.skills[11].rank = value; break;
            case ('VEIC' || 'VEÍCULOS'): 		character.skills[12].rank = value; break;
        }
    }

    /**
     * Aumenta uma perícia por seu nome.
     * @param {string} skillName Nome abreviado da Perícia, sem acento (Ex: Acro, Veic, etc.)
     * @param {number} value Valor novo para Perícia.
     * @param character Personagem a ser editado a perícia
    **/
    public addToSkill(skillName: string, value: number, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');
        skillName = skillName.toUpperCase();
        switch(skillName) {
            default: return;
            case ('ACRO' || 'ACROBACIAS'): 		character.skills[0].rank += value; break;
            case ('ATLE' || 'ATLETISMO'): 		character.skills[1].rank += value; break;
            case ('ENGA' || 'ENGANAÇÃO'): 		character.skills[2].rank += value; break;
            case ('FURT' || 'FURTIVIDADE'): 	character.skills[3].rank += value; break;
            case ('INTI' || 'INTIMIDAÇÃO'): 	character.skills[4].rank += value; break;
            case ('INTU' || 'INTUIÇÃO'): 		character.skills[5].rank += value; break;
            case ('INVE' || 'INVESTIGAÇÃO'): 	character.skills[6].rank += value; break;
            case ('PERC' || 'PERCEPÇÃO'): 		character.skills[7].rank += value; break;
            case ('PERS' || 'PERSUASÃO'): 		character.skills[8].rank += value; break;
            case ('PRES' || 'PRESTIDIGITAÇÃO'): character.skills[9].rank += value; break;
            case ('TECN' || 'TECNOLOGIA'): 		character.skills[10].rank += value; break;
            case ('TRAT' || 'TRATAMENTO'): 		character.skills[11].rank += value; break;
            case ('VEIC' || 'VEÍCULOS'): 		character.skills[12].rank += value; break;
        }
    }

    /**
     * 
     * @param list 
     * @param type 
    **/
    public createSkill(list: Skill[], type: number) {
        CharacterBuilder.createExtraSkill(list, type);
    }

    public deleteSkill(list: Skill[], skillID: number, restoreCall: any) {
        let index: number = list.findIndex(elem => elem.id === skillID);
        let popStore: (Skill|undefined) = list[index];
        list.splice(index, 1);

        toast.error(<>
            <div className="grid_display">
                <b>Perícia "{nameClamping(popStore.name)}" Removida</b>
                <span>Clique aqui para restaurá-lo.</span>
            </div>
        </>, 
        {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            onClick: () => { if(popStore !== undefined) this.restoreSkill(list, popStore, restoreCall) },
            style: _NotificationStyle
        });
    }

    private restoreSkill(list: Skill[], skill: Skill, callback: any) {
        
    }

    public addExtraSkill(skill: Skill, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha');
        character.extraSkills.push(skill);
    }

    public addAdvantage(advantage: Advantage | ImprovedCritical | MinionSideKick, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha'); 
        character.advantages.push(advantage);
    }

    public addPowers(...powers: Power[]): void {
        if(this.character === undefined) throw new Error('Não há personagem nesta ficha'); 
        this.character.powers.push(...powers);
    }

    public addPower(power: Power, character?: Character): void {
        if(character === undefined && this.character === undefined) return;
        if(character === undefined && this.character !== undefined) {
            character = this.character;
        }

        if(character === undefined) throw new Error('Não há personagem nesta ficha'); 
        character.powers.push(power);
    }

}

export const _CharacterManager: CharacterManager = new CharacterManager();