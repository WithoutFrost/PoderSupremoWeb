import { createContext, ReactElement, useContext, useEffect, useState } from "react";
import Character from "../../Types/Character";

interface Props {
    character: Character;
    children: ReactElement;
}

export const DisplayContext = createContext({} as any);

export function CharacterDisplayProvider(props: Props): ReactElement {
    const [character, setDisplay] = useState<Character>(props.character);

    useEffect(() => { setDisplay({...props.character}); }, [props]);

    const fullCharContext: any = {
        character,
        setDisplay,
    }

    return <>
        <DisplayContext.Provider value={fullCharContext}>
            {props.children}
        </DisplayContext.Provider>
    </>;
}

export const useDisplayContext = () => useContext(DisplayContext);