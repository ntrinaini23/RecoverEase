import UploadDocument from "./pages/UploadDocument";
import { useState } from "react";
import { Bell, Search, Menu } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <button className="mobile-menu">
              <Menu size={21} />
            </button>
            <div>
              <span>RECOVERY WORKSPACE</span>
              <h2>{activePage}</h2>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search..." />
            </div>

            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>

            <div className="topbar-avatar">RK</div>
          </div>
        </header>

        {activePage === "Dashboard" && <Dashboard />}
        {activePage === "Upload Documents" && <UploadDocument />}
        {!["Dashboard", "Upload Documents"].includes(activePage) && (
          <div className="placeholder-page">
            <h2>{activePage}</h2>
            <p>
              This section is under development. It will be connected
              in the next development stages.
            </p>
          </div>
        )}

        <footer className="app-footer">
          <span>© 2026 RecoverEase</span>
          <span>For informational support only · Not medical advice</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
