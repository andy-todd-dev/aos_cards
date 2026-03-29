import { useState } from "react";
import "./App.css";
import SpearheadCard from "./SpearheadCard";

const rawFiles = import.meta.glob("/src/assets/data/*.yaml", {
  eager: true,
  query: "?raw",
  import: "default",
});

const spearheads = Object.entries(rawFiles).map(([path, content]) => {
  const name = path.split("/").pop()?.replace(".yaml", "") || "Unknown";
  return { name, content };
});

function App() {
  const [selectedSpearhead, setSelectedSpearhead] = useState<string | null>(
    null,
  );

  if (selectedSpearhead) {
    return (
      <>
        <SpearheadCard yamlString={selectedSpearhead} />
      </>
    );
  } else {
    return (
      <>
        <h1>AOS Cards</h1>
        <div className="card-container">
          {spearheads.map((spearhead) => (
            <div key={spearhead.name} className="card">
              <h2 onClick={() => setSelectedSpearhead(spearhead.content)}>
                {spearhead.name}
              </h2>
            </div>
          ))}
        </div>
      </>
    );
  }
}

export default App;
