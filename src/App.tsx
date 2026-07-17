import { NavLink, Route, Routes } from "react-router-dom";
import { useRepository } from "./context/RepositoryContext";
import { Dashboard } from "./components/Dashboard/Dashboard";
import { CurriculumMap } from "./components/Curriculum/CurriculumMap";
import { SimulationPlayer } from "./components/Simulation/SimulationPlayer";
import { GlossaryPage } from "./components/Glossary/GlossaryPage";
import { ReadingsPage } from "./components/Readings/ReadingsPage";

const NAV = [
  { to: "/", label: "Dashboard", end: true, icon: "◧" },
  { to: "/curriculum", label: "Curriculum", end: false, icon: "▤" },
  { to: "/glossary", label: "Glossary", end: false, icon: "❡" },
  { to: "/readings", label: "Readings", end: false, icon: "▦" },
];

export default function App() {
  const { ready, displayName } = useRepository();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden>
            LA
          </div>
          <div className="brand-text">
            <span className="brand-title">Associate</span>
            <span className="brand-subtitle">Deal Simulator</span>
          </div>
        </div>

        <nav className="nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                "nav-link" + (isActive ? " nav-link--active" : "")
              }
            >
              <span className="nav-icon" aria-hidden>
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <span className="user-avatar" aria-hidden>
              {displayName.slice(0, 1).toUpperCase()}
            </span>
            <span className="user-name">{displayName}</span>
          </div>
          <p className="disclaimer">
            Training tool. All scenarios and documents are synthetic — no client
            or confidential materials.
          </p>
        </div>
      </aside>

      <main className="content">
        {!ready ? (
          <div className="loading">Loading your workspace…</div>
        ) : (
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/curriculum" element={<CurriculumMap />} />
            <Route path="/simulation/:id" element={<SimulationPlayer />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/readings" element={<ReadingsPage />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        )}
      </main>
    </div>
  );
}
