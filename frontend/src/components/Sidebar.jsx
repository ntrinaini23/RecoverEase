
import {
  LayoutDashboard,
  FileUp,
  Pill,
  CalendarDays,
  Users,
  Settings,
  HeartPulse,
  LogOut,
  ShieldCheck
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Upload Documents", icon: FileUp },
  { name: "Medications", icon: Pill },
  { name: "Recovery Plan", icon: CalendarDays },
  { name: "Caregiver", icon: Users },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <HeartPulse size={25} />
        </div>
        <div>
          <h2>RecoverEase</h2>
          <span>RECOVERY COMPANION</span>
        </div>
      </div>

      <div className="patient-mini">
        <div className="avatar">RK</div>
        <div>
          <strong>Rahul Kumar</strong>
          <span>Patient Account</span>
        </div>
      </div>

      <p className="nav-label">WORKSPACE</p>

      <nav className="nav-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="privacy-note">
          <ShieldCheck size={19} />
          <div>
            <strong>Your health matters</strong>
            <span>Your information stays protected.</span>
          </div>
        </div>

        <button className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <button className="nav-item">
          <LogOut size={19} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
