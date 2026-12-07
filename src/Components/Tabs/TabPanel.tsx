import { useEffect, useState } from "react";

import './style.css'

type tabProps = { children: any, index: number }

export default function TabPanel(props: tabProps) {
    const [index, setIndex] = useState<number>(props.index);

    useEffect(() => { setIndex(props.index); }, [props.index]);
    
    return (
        <section className="Tab-Panel">
            <div className="Tab-Content">{props.children[index]}</div>
        </section>
    );
}