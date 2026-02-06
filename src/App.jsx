import { useState } from "react";
import "./App.css";
import CatFacts from "./components/CatFacts";
import Users from "./components/Users";
import { mockData } from "./data/mockData";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="main-title">
        <span className="first-title">Cookie</span>
        <span className="second-title">Clicker</span>
      </h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          {" "}
          <img
            className="cookie-img"
            src="cookie.png"
            alt="Image of a Cookie"
          />
        </button>
        <h2>Your Cookie Score: {count}</h2>
      </div>
      <div className="card">
        <h1>
          <span className="second-title">Cat</span>
          <span className="first-title">Facts</span>
        </h1>
        <CatFacts />
      </div>
      <div className="card">
        <Users mockData={mockData} />
      </div>

      <footer>
        <p>
          Made by <a href="https://github.com/Brage1025">Brage1025</a>.
        </p>
        <p className="read-the-docs">
          "To <span className="brage">&lt;div&gt;</span> or not to{" "}
          <span className="brage">&lt;div&gt;</span>, that is the
          question."{" "}
        </p>
        <br className="camillas-break" />
        <p className="read-the-docs">
          Made possible by <span className="first-title">React</span> and{" "}
          <span className="second-title">Vite</span>.
        </p>
        <img className="ReactxVite" src="React X Vite.png" alt="React X Vite" />
      </footer>
    </>
  );
}

export default App;
