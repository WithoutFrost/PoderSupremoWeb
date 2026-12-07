import { ReactElement } from "react";
import ReactTooltip from "react-tooltip";
import { Modifier } from "../../../../../../../Types/CharactersTraits/Modifier";
import { getModifierDescription } from "../../../../../../../Utils/FindInCharacter/FindPower";
import ModTypeSnippet from "../../Components/ModTypeSnippet";

interface Props { modifier: Modifier; }

export default function ModHeader(props: Props): ReactElement {
    let previewDescription: string = getModifierDescription(props.modifier.id);
    const description: string = (props.modifier.id !== 11021) ? previewDescription : reducedRemovableDescription();

    function reducedRemovableDescription(): string {
        return previewDescription[0] + previewDescription.split('</p>')[1] + previewDescription.split('</p>')[2] + previewDescription.split('</p>')[3];
    }

    return <>
    <header>
        <ModTypeSnippet modifier={props.modifier} />{" "}
        <span data-tip={description} data-html={true} data-class='def_toolTipText'>
            {props.modifier.name}
        </span>
    </header>
    <ReactTooltip />
    </>;
}