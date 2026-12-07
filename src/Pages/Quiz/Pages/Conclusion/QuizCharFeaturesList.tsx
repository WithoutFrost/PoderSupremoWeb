import { _AbilitiesOptions, _AdvantagesOptions, _ArchetypesOptions, _PowerOptions, _SkillsOptions } from "../../../../Database/Quiz";
import { QuizChoices } from "../../../../Types/QuizChoices";

type quizProps = { choices: QuizChoices }

export default function QuizCharFeats(props: quizProps) {
    const maxAdv3: number[] = [0, 3, 2];

    return (<>
        <ul>
            <li><b>{_ArchetypesOptions[props.choices.archetype].head}</b></li>
            <li><b>{_AbilitiesOptions[props.choices.archetype][props.choices.abilities].head}</b>, com suas habilidades.</li>
            <li>Que é {" "}
                <b>{_SkillsOptions[props.choices.archetype][props.choices.skills[0]].head}</b> e {' '}
                <b>{_SkillsOptions[props.choices.archetype][props.choices.skills[1]].head}</b>.
            </li>
            <li>Avantajado de formas: {" "}
                <b>{_AdvantagesOptions[props.choices.archetype][props.choices.advantages[0]].head}</b>, {' '}
                <b>{_AdvantagesOptions[props.choices.archetype][props.choices.advantages[1]].head}</b>
                {maxAdv3.includes(props.choices.archetype) ? <>, {' '}
                    <b>{_AdvantagesOptions[props.choices.archetype][props.choices.advantages[2]].head}</b>.
                </>:<>.</>}
            </li>
            <li>Com poderes de <b>{_PowerOptions[props.choices.archetype][props.choices.powerKit].head}</b>.</li>
        </ul>
    </>)
}