import { ReactElement } from "react";
import { FeatData } from "../../Utils/Types/CharacterDataTypes";

export default function PSSFeatRender(feat: FeatData): ReactElement {
    return <>{feat.name}
    {feat.rank !== 1 && <> {feat.rank}</>}
    {feat.trait.length > 0 && <> ({feat.trait})</>}</>
}