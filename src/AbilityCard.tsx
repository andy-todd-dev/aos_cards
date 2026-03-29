import { AbilityType, Phase, PhaseScope, type Ability } from "./data";

import defensive_icon from "/src/assets/images/defensive_ability.png";
import offensive_icon from "/src/assets/images/offensive_ability.png";
import movement_icon from "/src/assets/images/movement_ability.png";
import rallying_icon from "/src/assets/images/rallying_ability.png";
import shooting_icon from "/src/assets/images/shooting_ability.png";
import special_icon from "/src/assets/images/special_ability.png";

const phaseToString = (phase: Phase) => {
  switch (phase) {
    case Phase.START:
      return "ST";
    case Phase.HERO:
      return "H";
    case Phase.MOVEMENT:
      return "M";
    case Phase.SHOOTING:
      return "SH";
    case Phase.CHARGE:
      return "CH";
    case Phase.COMBAT:
      return "CO";
    case Phase.END:
      return "E";
    case Phase.PASSIVE:
      return "P";
  }
};

const phaseScopeToString = (scope: PhaseScope) => {
  switch (scope) {
    case PhaseScope.YOURS:
      return "y";
    case PhaseScope.OPPONENT:
      return "o";
    case PhaseScope.ANY:
      return "a";
    case PhaseScope.NONE:
      return "";
  }
};

const abilityTypeToIcon = (type: AbilityType) => {
  switch (type) {
    case AbilityType.DEFENSIVE:
      return defensive_icon;
    case AbilityType.OFFENSIVE:
      return offensive_icon;
    case AbilityType.MOVEMENT:
      return movement_icon;
    case AbilityType.RALLYING:
      return rallying_icon;
    case AbilityType.SHOOTING:
      return shooting_icon;
    case AbilityType.SPECIAL:
      return special_icon;
  }
};

const AbilityCard = ({ ability }: { ability: Ability }) => {
  return (
    <table className="ability" key={`ability ${ability.name}`}>
      <thead>
        <tr key={ability.name}>
          <th colSpan={2}>
            <img src={abilityTypeToIcon(ability.type)} />
            <span className="name">{ability.name}</span>
            {ability.capacity && (
              <span className="capacity">
                (
                {ability.capacity === "ONCE_PER_BATTLE"
                  ? "1 / battle"
                  : "1 / turn"}
                )
              </span>
            )}
            <span className="timing">
              ({phaseToString(ability.timing.phase)}
              {phaseScopeToString(ability.timing.scope)})
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        {ability.declare && (
          <tr>
            <th>Declare</th>
            <td>{ability.declare}</td>
          </tr>
        )}
        <tr>
          <th>Effect</th>
          <td>{ability.effect}</td>
        </tr>
      </tbody>
    </table>
  );
};

export default AbilityCard;
