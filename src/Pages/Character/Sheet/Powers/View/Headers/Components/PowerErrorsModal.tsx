import React, { ReactElement, useEffect, useState } from "react";
import { useDisplayContext } from "../../../../../../../Components/Context/CharacterDisplayProvider";
import { Power } from "../../../../../../../Types/CharactersTraits/Power";
import TraitError from "../../../../../../../Types/CharactersTraits/TraitError";
import { powerErrorTest } from "../../../../../../../Utils/FindInCharacter/FindErrors";

interface Props { power: Power; }

export default function PowerErrorsModal(props: Props): ReactElement {
    const { character } = useDisplayContext();
    const [list, setList] = useState<TraitError[]>(getErrorList())

    useEffect(() => { setList(getErrorList()); }, [props]);

    function getErrorList(): TraitError[] { return powerErrorTest(props.power, character); }

    return <>
        <ul>
            {list.map(elem => <React.Fragment key={`${elem.traitID}+${elem.errorCode}`}>
                <li>{elem.description}</li>
            </React.Fragment>)}
        </ul>
    </>;
}