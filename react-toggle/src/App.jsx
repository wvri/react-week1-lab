import { useState } from "react";
import "./App.css";

function App() {
  const [isHighlighted, setIsHighlighted] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Declarative Toggle</h1>

      <p className={isHighlighted ? "highlight" : ""}>
        Click the button to highlight this paragraph.
      </p>

      <button onClick={() => setIsHighlighted(!isHighlighted)}>
        Toggle Highlight
      </button>
    </div>
  );
}

export default App;
