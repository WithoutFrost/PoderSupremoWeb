import { ReactElement, useEffect, useState } from "react";
import { Power } from "../../../../../../Types/CharactersTraits/Power";
import { shouldFilter } from "../../../../../../Utils/StringUtils";
import './style.css';

type filterProps = {
    powerList: Power[],
    filterText: string
}

export default function FilterCountView(props: filterProps): ReactElement {
    const [powerList, setList] = useState<Power[]>(props.powerList);
    const [filterText, setFilter] = useState<string>(props.filterText);

    useEffect(() => {
        setList(props.powerList);
        setFilter(props.filterText);
    }, [props]);

    function FilteredCount(): number {
        return powerList.filter(power => shouldFilter(power.name, filterText)).length;
    }

    return <>
        {(FilteredCount() !== powerList.length) && <>
            <span className="filterCount">
                {powerList.length - FilteredCount()} poderes ocultos...
            </span>
        </>}
    </>
}