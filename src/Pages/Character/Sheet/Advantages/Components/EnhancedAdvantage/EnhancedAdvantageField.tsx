import ReactTooltip from 'react-tooltip';
import { Advantage } from '../../../../../../Types/CharactersTraits/Advantage';
import './style.css'

type enhancedAdvProps = { advantage: Advantage }

export default function EnhancedAdvantageField(props: enhancedAdvProps) {
    const adv: Advantage = props.advantage;
    
    return(<>
        <div 
        data-tip    = {adv.description} 
        data-class  = {'def_toolTipText'}
        data-html   = {true}
        data-place  = {'bottom'}
        className   = 'advantages-section__table__enhanced'
        >
            <span>
                {adv.name}
                {" "}{adv.ranked && adv.rank} 
                {" "}{adv.traitText && <>({adv.traitText})</>}
            </span>
        </div>
        <ReactTooltip />
    </>);
}