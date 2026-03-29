import { useEffect, useState } from "react";
import yaml from "js-yaml";

import type { SpearheadData } from "./data";
import AbilityCard from "./AbilityCard";

const SpearheadCard = ({ yamlString }: { yamlString: string }) => {
  const [cardData, setCardData] = useState<SpearheadData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = yaml.load(yamlString) as SpearheadData;
        setCardData(data);
      } catch (error) {
        console.error("Error loading YAML:", error);
      }
    };
    fetchData();
  }, [yamlString]);

  if (!cardData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="spearhead">
      <h1>{cardData.name}</h1>
      <div className="composition">
        <ul>
          <li>{cardData.composition.general} (General)</li>
          {cardData.composition.units.map((unit) => (
            <li key={unit}>{unit}</li>
          ))}
        </ul>
      </div>
      <h2>Battle Traits</h2>
      <div className="battleTraits">
        {cardData.battleTraits.map((trait) => (
          <AbilityCard key={trait.name} ability={trait} />
        ))}
      </div>
      <h2>Regiment Abilities</h2>
      <div className="regimentAbilities">
        {cardData.regimentAbilities.map((ability) => (
          <AbilityCard key={ability.name} ability={ability} />
        ))}
      </div>
      <h2>Enhancements</h2>
      <div className="enhancements">
        {cardData.enhancements.map((enhancement) => (
          <AbilityCard key={enhancement.name} ability={enhancement} />
        ))}
      </div>
      <h2>Warscrolls</h2>
      <div className="warscrolls">
        {cardData.warscrolls.map((warscroll) => (
          <div className="warscroll">
            <div className="attributes">
              <span className="name">{warscroll.name}</span>
              <span>
                {warscroll.move}
                <span className="icon">&#x21E2;</span>
              </span>
              <span>{warscroll.health}&#x2665;</span>
              <span>{warscroll.save}&#9960;</span>
              <span>{warscroll.control}&#x2691;</span>
            </div>
            <div className="keywords">
              {warscroll.keywords?.join(", ") || "No keywords"}
            </div>
            <table className="meleeWeapon">
              <tbody>
                {warscroll.meleeWeapons?.length ? (
                  warscroll.meleeWeapons.map((meleeWeapon) => (
                    <tr key={meleeWeapon.name}>
                      <th className="name">{meleeWeapon.name}</th>
                      <td>{meleeWeapon.attacks}&#x2694;</td>
                      <td>{meleeWeapon.hit}&#x2316;</td>
                      <td>{meleeWeapon.wound}&#x2620;</td>
                      <td>
                        {meleeWeapon.rend == 0 ? "-" : meleeWeapon.rend}&#x21AF;
                      </td>
                      <td>{meleeWeapon.damage}&#x2738;</td>
                      <td className="abilities">
                        {meleeWeapon.abilities?.join("\n") || ""}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7}>No melee weapon</td>
                  </tr>
                )}
              </tbody>
            </table>

            {warscroll.abilities?.map((ability) => (
              <AbilityCard key={ability.name} ability={ability} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpearheadCard;
