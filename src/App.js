import Header from "./components/Header";
import CharacterName from "./components/CharacterName";
import ClassSelector from "./components/ClassSelector";
import StatsEditor from "./components/StatsEditor";
import CharacterPreview from "./components/CharacterPreview";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header>
        <Header />
      </header>

      <div className="grid">
        <div className="card">
          <h3>📝 Informations</h3>
          <CharacterName />
          <ClassSelector />
        </div>

        <div className="card">
          <h3>📊 Attributs</h3>
          <StatsEditor />
        </div>

        <div className="card preview">
          <h3>👤 Aperçu</h3>
          <CharacterPreview />
        </div>
      </div>
    </div>
  );
}
