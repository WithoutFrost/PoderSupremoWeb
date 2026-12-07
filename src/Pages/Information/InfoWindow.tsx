import { ReactElement } from "react";
import './style.css';
import MaterialToughness from "./Pages/MaterialToughness";
import SensesInfo from "./Pages/Senses";
import AbilitiesInfo from "./Pages/AbilitiesInfo";
import DefensesInfo from "./Pages/DefensesInfo";
import ConditionsInfo from "./Pages/ConditionsInfo";
import SkillsInfo from "./Pages/SkillsInfo";
import EquipmentInfo from "./Pages/EquipmentInfo";
import ComplicationsInfo from "./Pages/ComplicationsInfo";

export default function InfoWindow(): ReactElement {
    return <>
        <AbilitiesInfo />
        <DefensesInfo />
        <ConditionsInfo />
        <SkillsInfo />
        <EquipmentInfo />
        <ComplicationsInfo />
        <MaterialToughness />
        <SensesInfo />
    </>
}