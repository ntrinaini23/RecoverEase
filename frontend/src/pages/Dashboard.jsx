
import {
  Activity,
  CalendarCheck,
  Pill,
  TrendingUp,
  Clock,
  CheckCircle2,
  Circle,
  ArrowUpRight,
  AlertTriangle,
  Heart
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip
} from "recharts";

import { useState } from "react";

const recoveryData = [
  { day: "Mon", progress: 25 },
  { day: "Tue", progress: 32 },
  { day: "Wed", progress: 40 },
  { day: "Thu", progress: 52 },
  { day: "Fri", progress: 58 },
  { day: "Sat", progress: 70 },
  { day: "Sun", progress: 76 }
];

const initialMedicines = [
  {
    id: 1,
    name: "Paracetamol",
    dose: "500 mg",
    time: "09:00 AM",
    instruction: "As prescribed"
  },
  {
    id: 2,
    name: "Amoxicillin",
    dose: "500 mg",
    time: "01:00 PM",
    instruction: "As prescribed"
  },
  {
    id: 3,
    name: "Vitamin D3",
    dose: "As prescribed",
    time: "08:00 PM",
    instruction: "As prescribed"
  }
];

export default function Dashboard() {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [completed, setCompleted] = useState([]);

  function toggleMedicine(id) {
    setCompleted((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">PATIENT OVERVIEW</p>
          <h1>Good morning, Rahul 👋</h1>
          <p className="muted">
            Here's your recovery progress for today.
          </p>
        </div>

        <div className="date-pill">
          <CalendarCheck size={17} />
          Recovery Day 7
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon teal">
            <Activity />
          </div>
          <p>Recovery progress</p>
          <h2>76%</h2>
          <span className="positive">
            <TrendingUp size={14} /> Progress overview
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <Pill />
          </div>
          <p>Medicines completed</p>
          <h2>{completed.length}/{medicines.length}</h2>
          <span className="positive">Today's tracking</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Clock />
          </div>
          <p>Remaining medicines</p>
          <h2>{medicines.length - completed.length}</h2>
          <span className="muted">Scheduled for today</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <CalendarCheck />
          </div>
          <p>Next follow-up</p>
          <h2>24 Dec</h2>
          <span className="muted">Example appointment</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel recovery-panel">
          <div className="panel-heading">
            <div>
              <h3>Recovery journey</h3>
              <p>Your illustrative recovery progress</p>
            </div>
            <span className="small-tag">7 DAYS</span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recoveryData}>
                <defs>
                  <linearGradient
                    id="progressGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#159B88" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#159B88" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="progress"
                  stroke="#159B88"
                  strokeWidth={3}
                  fill="url(#progressGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-footer">
            <span>Illustrative data for prototype</span>
            <strong>76% displayed progress</strong>
          </div>
        </section>

        <section className="panel appointment-panel">
          <div className="panel-heading">
            <div>
              <h3>Next appointment</h3>
              <p>Example follow-up information</p>
            </div>
            <CalendarCheck color="#159B88" />
          </div>

          <div className="appointment-date">
            <span>DEC</span>
            <strong>24</strong>
          </div>

          <h4>General physician</h4>
          <p className="muted">Follow-up consultation</p>

          <div className="appointment-detail">
            <Clock size={16} />
            <span>10:30 AM · Example time</span>
          </div>
        </section>
      </div>

      <div className="dashboard-grid bottom-grid">
        <section className="panel medication-panel">
          <div className="panel-heading">
            <div>
              <h3>Today's medications</h3>
              <p>Example schedule. Confirm against the prescription.</p>
            </div>
            <span className="small-tag">
              {completed.length}/{medicines.length} DONE
            </span>
          </div>

          <div className="medicine-list">
            {medicines.map((medicine) => {
              const isDone = completed.includes(medicine.id);

              return (
                <div
                  className={`medicine-row ${isDone ? "medicine-done" : ""}`}
                  key={medicine.id}
                >
                  <button
                    className="check-button"
                    onClick={() => toggleMedicine(medicine.id)}
                    aria-label={`Mark ${medicine.name} ${
                      isDone ? "not taken" : "taken"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 color="#159B88" />
                    ) : (
                      <Circle color="#AAB5C3" />
                    )}
                  </button>

                  <div className="medicine-info">
                    <strong>{medicine.name}</strong>
                    <span>
                      {medicine.dose} · {medicine.instruction}
                    </span>
                  </div>

                  <div className="medicine-time">
                    <Clock size={14} />
                    {medicine.time}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="medication-footer">
            <span>Tracking is local demo data.</span>
            <button className="text-button">
              View all <ArrowUpRight size={15} />
            </button>
          </div>
        </section>

        <section className="panel warning-panel">
          <div className="warning-heading">
            <AlertTriangle color="#D58A27" size={21} />
            <h3>Important reminders</h3>
          </div>

          <div className="reminder-item">
            <div className="reminder-dot" />
            <div>
              <strong>Follow your discharge instructions</strong>
              <p>Use only the clinician-confirmed medication schedule.</p>
            </div>
          </div>

          <div className="reminder-item">
            <div className="reminder-dot orange-dot" />
            <div>
              <strong>Attend your follow-up</strong>
              <p>Confirm the appointment date with your hospital.</p>
            </div>
          </div>

          <div className="health-note">
            <Heart size={17} />
            <span>
              This dashboard is a demonstration, not a medical
              recommendation.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
