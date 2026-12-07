import React, { ReactElement } from "react";
import ReactTooltip from "react-tooltip";

import { nameClamping } from "../../../../../../Utils/StringUtils";
import './style.css';

type listProps = {
    title: string,
    list: any[],
    openModal: any
}

export default function ExtraPowerTraitList(props: listProps): ReactElement {
    const list: any[] = props.list;

    return (<>
    <div className="power_element__sectionTitles" 
    onClick     = {() => props.openModal()}
    data-tip    = {`Abrir ${props.title}`} 
    data-class  = {'def_toolTipText'}
    style       = {{textAlign: 'center', cursor: 'pointer'}}>
        <strong>{props.title}</strong>
    </div>
    {list.length ? <>
        {list.length > 3 
        ? <>{list.slice(0,3).map(elem => <React.Fragment key={elem.id+'-'+elem.instanceID}>
            <span data-tip={elem.name} data-class={'def_toolTipText'} className="listed_extra">
                {nameClamping(elem.name)}
            </span>
        </React.Fragment>)}
        <span>... e mais {list.length - 3} outros.</span>
        </> 
        : <>
        {list.slice(0,3).map(elem => <React.Fragment key={elem.id}>
            <span data-tip={elem.name} data-class={'def_toolTipText'} className="listed_extra">
                {nameClamping(elem.name)}
            </span>
        </React.Fragment>)}
        </>}
    </>
    : <>Sem {props.title}</>}
    <ReactTooltip />
    </>);
}