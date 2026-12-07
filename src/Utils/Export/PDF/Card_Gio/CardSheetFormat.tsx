import { ReactElement } from "react";
import Character from "../../../../Types/Character";
import { Ability } from "../../../../Types/CharactersTraits/Ability";
import { getEnhancedAbilityByID } from "../../../FindInCharacter/FindTrait";
import { totalCharacterSpent } from "../../../GetPoints";
import { getTotalDefense, getTotalToughness } from "../../../GetRanks/Defense";
import { getPowerLevel } from "../../../NPCCalculation";
import './style.css';

type charProps = { character: Character }

export default function CardSheetFormat(props: charProps): ReactElement {
    const character: Character = props.character;
    let img: string = `url(${character.gallery[0]})`;

    return <>
    {/** Primeiro Card */}
    <section className="card__block first_card" style={{backgroundImage: img}}>
        <section className="first_card__PL_Defenses">
            <header className="first_card__powerLevel_head">NP</header>
            <section className="first_card__powerLevel_points">
                <div className="first_card__powerLevel">{getPowerLevel(character)}</div>
                <section className="first_card__points">
                    <section className="first_cad__PA_PP">
                        <div className="first_cad__PA_PP__number">2</div>
                        <span>PH</span>
                    </section>
                    <section className="first_cad__PA_PP">
                        <div className="first_cad__PA_PP__number">{totalCharacterSpent(character)}</div>
                        <span>PP</span>
                    </section>
                </section>
            </section>
            <div className="first_card__defense">
                <div className="defense__point">
                    <div> <span>{getTotalDefense(2001, character)}</span> </div>
                </div>
                <span className="defense__title"  id="defense__parry">Aparar</span>
            </div>
            <div className="first_card__defense">
                <div className="defense__point">
                    <div> <span>{getTotalDefense(2002, character)}</span> </div>
                </div>
                <span className="defense__title"  id="defense__dodge">Esquiva</span>
            </div>
            <div className="first_card__defense">
                <div className="defense__point">
                    <div> <span>{getTotalToughness(character)}</span> </div>
                </div>
                <span className="defense__title"  id="defense__tough">
                    Resistência
                </span>
            </div>
            <div className="first_card__defense">
                <div className="defense__point">
                    <div> <span>{getTotalDefense(2004, character)}</span> </div>
                </div>
                <span className="defense__title"  id="defense__fort">Fortitude</span>
            </div>
            <div className="first_card__defense">
                <div className="defense__point">
                    <div> <span>{getTotalDefense(2005, character)}</span> </div>
                </div>
                <span className="defense__title"  id="defense__will">Vontade</span>
            </div>
        </section>
        <div />
        <section className="first_card__abilities">
            {character.abilities.map((elem: Ability) => <>
            <div className="ability__block">
                <div className="ability__title">
                    <span className="title__first">{elem.abrev.charAt(0)}</span>
                    <span className="title__latter">{elem.abrev.substring(1)}</span>
                </div>
                <div className="ability__rank">
                    <span>{getEnhancedAbilityByID(elem.id, character)}</span>
                </div>
            </div>
            </>)}
        </section>
    </section>
    </>;
}