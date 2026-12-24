import React, { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
  NavLink,
} from "react-router-dom";
import {
  Activity,
  LayoutDashboard,
  CalendarDays,
  HeartPulse,
  Salad,
  Dumbbell,
  Bot,
  FileChartColumn,
  Stethoscope,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  Plus,
  Droplets,
  Moon,
  Footprints,
  Weight,
  Sparkles,
  LogOut,
  UserRound,
  ClipboardList,
  Clock,
  ShieldCheck,
  Info,
  Send,
  CheckCircle2,
  Trash2,
  Download,
  MapPin,
  Star,
  ShoppingBag,
  Navigation,
  LocateFixed,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const initial = {
  sleepLogs: [],
  userReviews: [],
  profile: {
    name: "Demo User",
    email: "demo@pcoscare.com",
    age: 21,
    height: 165,
    weight: 62,
    healthStatus: "Not sure yet",
    dietType: "Vegetarian",
    goal: "General wellness",
    allergies: "",
    budget: 3000,
    activityLevel: "Moderate",
  },
  periods: [{ id: 1, start: "2026-11-18", end: "2026-11-22", cycle: 30 }],
  symptoms: [
    {
      id: 1,
      date: "2026-12-18",
      items: ["Acne", "Mood changes"],
      severity: "Mild",
      notes: "",
    },
  ],
  health: [
    {
      id: 1,
      date: "2026-12-20",
      weight: 62,
      water: 6,
      sleep: 7.5,
      steps: 5200,
      mood: "Good",
      exercise: 25,
    },
  ],
  reminders: [
    { id: 1, title: "Drink water", time: "10:00", done: false },
    { id: 2, title: "Evening walk", time: "18:00", done: false },
  ],
  appointments: [],
  chats: [],
};
function useStore() {
  const [db, setDb] = useState(() => {
    try {
      return {
        ...initial,
        ...JSON.parse(localStorage.getItem("pcos-care-data") || "{}"),
      };
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem("pcos-care-data", JSON.stringify(db));
  }, [db]);
  return [db, setDb];
}
const nav = [
  ["Overview", "/", LayoutDashboard],
  ["Period Tracker", "/period", CalendarDays],
  ["Symptoms", "/symptoms", Activity],
  ["Health Monitoring", "/health", HeartPulse],
  ["Diet Planner", "/diet", Salad],
  ["Exercise & Yoga", "/exercise", Dumbbell],
  ["AI Wellness Assistant", "/assistant", Bot],
  ["Reports", "/reports", FileChartColumn],
  ["PCOS Fact Check", "/fact-check", Info],
  ["Medical Reports", "/medical-reports", FileChartColumn],
  ["Find Doctors", "/doctors", Stethoscope],
  ["Period Products", "/products", ShoppingBag],
  ["User Reviews", "/reviews", Star],
  ["Health Services", "/services", HeartPulse],
  ["Offline Yoga Classes", "/yoga-classes", Activity],
  ["Free Delivery", "/delivery", ShoppingBag],
  ["Free Medical Info", "/free-medical", Info],
  ["Sleep Tracker", "/sleep", Moon],
  ["Admin Panel", "/admin", ShieldCheck],
  ["Professional Panel", "/professional", Stethoscope],
  ["Profile & Settings", "/profile", Settings],
];
function Shell({ children, db, setDb }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const navigate = useNavigate();
  const active = nav.find((n) => n[1] === loc.pathname)?.[0] || "Overview";
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "show" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={23} />
          </div>
          <div>
            <b>PCOS Care</b>
            <small>Beyond the Cycle</small>
          </div>
          <button className="mobile-close" onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {nav.map(([label, path, Icon]) => (
            <NavLink
              onClick={() => setOpen(false)}
              end={path === "/"}
              to={path}
              key={path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
              {path === "/" && <span className="nav-dot" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">
              <Sparkles size={18} />
            </div>
            <b>Your wellness matters</b>
            <p>Small steps can support healthier habits.</p>
            <NavLink to="/assistant">
              Ask wellness assistant <ChevronRight size={14} />
            </NavLink>
          </div>
          <div className="user-mini">
            <div className="avatar">
              {(db.profile.name || "U").slice(0, 1).toUpperCase()}
            </div>
            <div>
              <b>{db.profile.name}</b>
              <small>Personal account</small>
            </div>
            <button
              type="button"
              title="Open profile and settings"
              aria-label="Open profile and settings"
              onClick={() => navigate("/profile")}
            >
              <Settings size={17} />
            </button>
          </div>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <main className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <div className="crumb">
            Workspace <ChevronRight size={14} /> <b>{active}</b>
          </div>
          <div className="top-actions">
            <div className="searchbox">
              <Search size={16} />
              <input
                placeholder="Search features..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const query = e.target.value.trim().toLowerCase();
                    const match = nav.find((n) =>
                      n[0].toLowerCase().includes(query),
                    );
                    if (match) navigate(match[1]);
                  }
                }}
              />
            </div>
            <button
              type="button"
              className="icon-btn"
              title="Open health reminders"
              aria-label="Open health reminders"
              onClick={() => navigate("/health")}
            >
              <Bell size={18} />
            </button>
            <button
              type="button"
              className="avatar small avatar-button"
              title="Open profile"
              aria-label="Open profile"
              onClick={() => navigate("/profile")}
            >
              {(db.profile.name || "U").slice(0, 1).toUpperCase()}
            </button>
          </div>
        </header>
        <div className="content">
          {children}
          <footer>
            PCOS Care • Educational wellness support, not a medical diagnosis or
            substitute for professional care.
          </footer>
        </div>
      </main>
    </div>
  );
}
function PageHead({ eyebrow, title, desc, action }) {
  return (
    <div className="page-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}
function Card({ children, className = "" }) {
  return <section className={`card ${className}`}>{children}</section>;
}
function Stat({ icon: Icon, label, value, unit, change, tint = "purple" }) {
  return (
    <Card className="stat">
      <div className={`stat-icon ${tint}`}>
        <Icon size={20} />
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {value}
        <small>{unit}</small>
      </div>
      <div className="stat-change">{change}</div>
    </Card>
  );
}
function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
function Empty({ text }) {
  return (
    <div className="empty">
      <ClipboardList size={25} />
      <p>{text}</p>
    </div>
  );
}
function Dashboard({ db, setDb }) {
  const latest = db.health.at(-1) || initial.health[0],
    p = db.periods.at(-1),
    next = p
      ? new Date(new Date(p.start).getTime() + p.cycle * 86400000)
      : null;
  const days = next ? Math.ceil((next - new Date()) / 86400000) : null;
  const data = [
    { day: "Mon", water: 4, sleep: 6 },
    { day: "Tue", water: 6, sleep: 7 },
    { day: "Wed", water: 5, sleep: 6.5 },
    { day: "Thu", water: 7, sleep: 8 },
    { day: "Fri", water: 6, sleep: 7 },
    { day: "Sat", water: 8, sleep: 8 },
    { day: "Sun", water: latest.water, sleep: latest.sleep },
  ];
  const score = Math.min(
    100,
    Math.round(
      Math.min(latest.water / 8, 1) * 25 +
        Math.min(latest.sleep / 8, 1) * 25 +
        Math.min(latest.steps / 8000, 1) * 25 +
        Math.min(latest.exercise / 40, 1) * 25,
    ),
  );
  return (
    <>
      <PageHead
        eyebrow="YOUR WELLNESS OVERVIEW"
        title={`Good day, ${db.profile.name.split(" ")[0]} 👋`}
        desc="A gentle snapshot of your cycle, habits and wellbeing."
        action={
          <span className="date-pill">
            <CalendarDays size={15} />{" "}
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        }
      />
      <div className="hero">
        <div>
          <span className="hero-tag">
            <Sparkles size={14} /> YOUR PERSONAL WELLNESS SPACE
          </span>
          <h2>
            Understand your body.
            <br />
            Care for yourself every day.
          </h2>
          <p>
            Track patterns, build healthy habits and keep your health
            information in one place.
          </p>
          <NavLink className="btn white-btn" to="/health">
            Update today's health <ChevronRight size={16} />
          </NavLink>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit1" />
          <div className="hero-orbit orbit2" />
          <div className="hero-heart">
            <HeartPulse size={64} />
          </div>
          <span className="float-pill pill-a">Self care ✨</span>
          <span className="float-pill pill-b">One day at a time</span>
        </div>
      </div>
      <div className="stats-grid">
        <Stat
          icon={CalendarDays}
          label="Next period estimate"
          value={
            days === null
              ? "—"
              : days < 0
                ? "Overdue"
                : days === 0
                  ? "Today"
                  : `${days} days`
          }
          unit=""
          change="Estimate based on logged cycle"
          tint="pink"
        />
        <Stat
          icon={Weight}
          label="Latest weight"
          value={latest.weight ?? "—"}
          unit=" kg"
          change="Track changes over time"
          tint="purple"
        />
        <Stat
          icon={Droplets}
          label="Water intake"
          value={latest.water ?? "—"}
          unit=" glasses"
          change="Suggested goal: 8 glasses"
          tint="blue"
        />
        <Stat
          icon={Moon}
          label="Sleep duration"
          value={latest.sleep ?? "—"}
          unit=" hrs"
          change="A consistent routine can help"
          tint="gold"
        />
      </div>
      <div className="dashboard-grid">
        <Card>
          <div className="card-head">
            <div>
              <h3>Weekly wellness trends</h3>
              <p>Your daily water and sleep logs</p>
            </div>
            <span className="mini-badge">Last 7 days</span>
          </div>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9b7be0" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#9b7be0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eeeaf5"
                />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="water"
                  stroke="#9170d0"
                  fill="url(#water)"
                  strokeWidth={3}
                />
                <Area
                  type="monotone"
                  dataKey="sleep"
                  stroke="#e7a3b9"
                  fill="transparent"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="legend">
            <span>
              <i className="dot purple-dot" /> Water (glasses)
            </span>
            <span>
              <i className="dot pink-dot" /> Sleep (hours)
            </span>
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h3>Wellness score</h3>
              <p>Based on your habit logs</p>
            </div>
            <span className="soft-icon">
              <Sparkles size={18} />
            </span>
          </div>
          <div className="score-wrap">
            <div className="score-ring" style={{ "--score": `${score}%` }}>
              <div>
                <b>{score}</b>
                <small>/100</small>
              </div>
            </div>
            <div>
              <b className="score-title">
                {score >= 75
                  ? "Great consistency"
                  : score >= 50
                    ? "Building good habits"
                    : "Start with one small step"}
              </b>
              <p className="muted">
                This is a lifestyle activity indicator, not a medical score.
              </p>
            </div>
          </div>
          <div className="score-list">
            <span>
              Water intake <b>{latest.water}/8 glasses</b>
            </span>
            <span>
              Sleep <b>{latest.sleep} hrs</b>
            </span>
            <span>
              Steps <b>{latest.steps}</b>
            </span>
            <span>
              Exercise <b>{latest.exercise} min</b>
            </span>
          </div>
        </Card>
      </div>
      <div className="dashboard-grid lower">
        <Card>
          <div className="card-head">
            <div>
              <h3>Quick actions</h3>
              <p>Keep your health journal up to date</p>
            </div>
          </div>
          <div className="quick-grid">
            <NavLink to="/period">
              <CalendarDays />
              <b>Log period</b>
              <small>Update cycle dates</small>
            </NavLink>
            <NavLink to="/symptoms">
              <Activity />
              <b>Log symptoms</b>
              <small>Record how you feel</small>
            </NavLink>
            <NavLink to="/health">
              <HeartPulse />
              <b>Daily health</b>
              <small>Water, sleep & more</small>
            </NavLink>
            <NavLink to="/diet">
              <Salad />
              <b>Explore nutrition</b>
              <small>Healthy food ideas</small>
            </NavLink>
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h3>Today's reminders</h3>
              <p>Gentle nudges for your routine</p>
            </div>
            <NavLink to="/profile" className="text-link">
              Manage
            </NavLink>
          </div>
          {db.reminders.slice(0, 4).map((r) => (
            <div className="reminder" key={r.id}>
              <button
                className={`check-circle ${r.done ? "checked" : ""}`}
                onClick={() =>
                  setDb((d) => ({
                    ...d,
                    reminders: d.reminders.map((x) =>
                      x.id === r.id ? { ...x, done: !x.done } : x,
                    ),
                  }))
                }
              >
                {r.done && <CheckCircle2 size={15} />}
              </button>
              <div>
                <b className={r.done ? "done" : ""}>{r.title}</b>
                <small>
                  <Clock size={12} /> {r.time}
                </small>
              </div>
            </div>
          ))}
          {!db.reminders.length && <Empty text="No reminders added yet." />}
        </Card>
      </div>
    </>
  );
}
function Period({ db, setDb }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [cycle, setCycle] = useState(28);
  const [err, setErr] = useState("");
  const latest = db.periods.at(-1);
  const next = latest
    ? new Date(new Date(latest.start).getTime() + latest.cycle * 86400000)
    : null;
  function save(e) {
    e.preventDefault();
    if (end && end < start) {
      setErr("End date cannot be before start date.");
      return;
    }
    setErr("");
    setDb((d) => ({
      ...d,
      periods: [
        ...d.periods,
        { id: Date.now(), start, end, cycle: Number(cycle) },
      ],
    }));
    setStart("");
    setEnd("");
  }
  return (
    <>
      <PageHead
        eyebrow="MENSTRUAL HEALTH"
        title="Period tracker"
        desc="Record your period dates and understand your cycle patterns."
      />
      <div className="two-col">
        <Card>
          <div className="card-head">
            <div>
              <h3>Log a period</h3>
              <p>Add your latest period information</p>
            </div>
            <span className="soft-icon pink">
              <CalendarDays />
            </span>
          </div>
          <form onSubmit={save} className="form-grid">
            <Field label="Period start date">
              <input
                required
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
              />
            </Field>
            <Field label="Period end date (optional)">
              <input
                type="date"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
              />
            </Field>
            <Field label="Typical cycle length (days)">
              <input
                type="number"
                min="15"
                max="60"
                value={cycle}
                onChange={(e) => setCycle(e.target.value)}
              />
            </Field>
            {err && <p className="error">{err}</p>}
            <button className="btn primary" type="submit">
              <Plus size={16} /> Save period
            </button>
          </form>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h3>Next period estimate</h3>
              <p>Calculated from your last logged start date</p>
            </div>
          </div>
          <div className="next-date">
            <CalendarDays size={25} />
            <b>
              {next
                ? next.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "Not available yet"}
            </b>
            <small>Predictions are estimates, not guarantees.</small>
          </div>
          <div className="notice">
            <Info size={17} /> Cycle lengths can vary. Consult a healthcare
            professional about persistent irregularity or concerning symptoms.
          </div>
        </Card>
      </div>
      <Card>
        <div className="card-head">
          <div>
            <h3>Period history</h3>
            <p>Your previously logged cycles</p>
          </div>
        </div>
        {db.periods.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Start date</th>
                  <th>End date</th>
                  <th>Cycle length</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {[...db.periods].reverse().map((p) => (
                  <tr key={p.id}>
                    <td>{p.start}</td>
                    <td>{p.end || "—"}</td>
                    <td>{p.cycle} days</td>
                    <td>
                      <button
                        className="icon-btn danger"
                        onClick={() =>
                          setDb((d) => ({
                            ...d,
                            periods: d.periods.filter((x) => x.id !== p.id),
                          }))
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="No periods logged yet. Add your first record above." />
        )}
      </Card>
    </>
  );
}
const symptomOptions = [
  "Acne",
  "Hair fall",
  "Excess facial/body hair",
  "Irregular periods",
  "Bloating",
  "Pelvic pain",
  "Fatigue",
  "Mood changes",
  "Headache",
  "Sleep difficulty",
  "Cravings",
];
function Symptoms({ db, setDb }) {
  const [selected, setSelected] = useState([]),
    [severity, setSeverity] = useState("Mild"),
    [notes, setNotes] = useState("");
  function save(e) {
    e.preventDefault();
    if (!selected.length) return;
    setDb((d) => ({
      ...d,
      symptoms: [
        ...d.symptoms,
        {
          id: Date.now(),
          date: new Date().toISOString().slice(0, 10),
          items: selected,
          severity,
          notes,
        },
      ],
    }));
    setSelected([]);
    setNotes("");
  }
  return (
    <>
      <PageHead
        eyebrow="DAILY JOURNAL"
        title="Symptoms tracker"
        desc="Notice and record how you feel. Your entries can help you discuss patterns with a clinician."
      />
      <Card>
        <form onSubmit={save}>
          <h3>How are you feeling today?</h3>
          <p className="muted">Select any symptoms you are experiencing.</p>
          <div className="choice-grid">
            {symptomOptions.map((s) => (
              <button
                type="button"
                key={s}
                className={`choice ${selected.includes(s) ? "selected" : ""}`}
                onClick={() =>
                  setSelected((a) =>
                    a.includes(s) ? a.filter((x) => x !== s) : [...a, s],
                  )
                }
              >
                {selected.includes(s) && <CheckCircle2 size={15} />} {s}
              </button>
            ))}
          </div>
          <div className="form-grid three">
            <Field label="Overall severity">
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
              >
                <option>Mild</option>
                <option>Moderate</option>
                <option>Severe</option>
              </select>
            </Field>
            <Field label="Additional notes">
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes"
              />
            </Field>
            <div className="field">
              <span>&nbsp;</span>
              <button className="btn primary" disabled={!selected.length}>
                <Plus size={16} /> Save today's log
              </button>
            </div>
          </div>
        </form>
      </Card>
      <Card>
        <div className="card-head">
          <div>
            <h3>Symptom history</h3>
            <p>{db.symptoms.length} saved entries</p>
          </div>
        </div>
        {db.symptoms.length ? (
          <div className="history-list">
            {[...db.symptoms].reverse().map((s) => (
              <div className="history-item" key={s.id}>
                <div className="history-date">{s.date}</div>
                <div className="history-main">
                  <b>{s.items.join(", ")}</b>
                  <small>
                    {s.severity} severity {s.notes && `• ${s.notes}`}
                  </small>
                </div>
                <button
                  className="icon-btn danger"
                  onClick={() =>
                    setDb((d) => ({
                      ...d,
                      symptoms: d.symptoms.filter((x) => x.id !== s.id),
                    }))
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <Empty text="No symptom entries yet." />
        )}
      </Card>
      <div className="notice">
        <ShieldCheck size={17} /> Symptom logs are personal records, not a
        diagnostic tool. Seek medical care for severe or worrying symptoms.
      </div>
    </>
  );
}
function Health({ db, setDb }) {
  const [form, setForm] = useState({
    weight: db.profile.weight,
    water: 8,
    sleep: 7,
    steps: 5000,
    mood: "Good",
    exercise: 30,
  });
  function change(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }
  function save(e) {
    e.preventDefault();
    setDb((d) => ({
      ...d,
      health: [
        ...d.health,
        {
          id: Date.now(),
          date: new Date().toISOString().slice(0, 10),
          ...form,
          weight: Number(form.weight),
          water: Number(form.water),
          sleep: Number(form.sleep),
          steps: Number(form.steps),
          exercise: Number(form.exercise),
        },
      ],
      profile: { ...d.profile, weight: Number(form.weight) },
    }));
  }
  const bmi = (
    Number(form.weight) / Math.pow((db.profile.height || 165) / 100, 2)
  ).toFixed(1);
  return (
    <>
      <PageHead
        eyebrow="HEALTH JOURNAL"
        title="Daily health monitoring"
        desc="Track everyday habits and view your personal progress over time."
      />
      <div className="stats-grid">
        <Stat
          icon={Weight}
          label="Current weight"
          value={form.weight}
          unit=" kg"
          change="Latest entered value"
        />
        <Stat
          icon={Activity}
          label="BMI estimate"
          value={bmi}
          unit=""
          change={`Based on height ${db.profile.height} cm`}
          tint="pink"
        />
        <Stat
          icon={Droplets}
          label="Water"
          value={form.water}
          unit=" glasses"
          change="Daily hydration log"
          tint="blue"
        />
        <Stat
          icon={Footprints}
          label="Steps"
          value={Number(form.steps).toLocaleString("en-IN")}
          unit=""
          change="Daily activity"
          tint="gold"
        />
      </div>
      <Card>
        <div className="card-head">
          <div>
            <h3>Update today's health</h3>
            <p>Enter your daily wellness information</p>
          </div>
        </div>
        <form onSubmit={save} className="form-grid three">
          <Field label="Weight (kg)">
            <input
              type="number"
              min="20"
              max="300"
              step=".1"
              value={form.weight}
              onChange={(e) => change("weight", e.target.value)}
              required
            />
          </Field>
          <Field label="Water (glasses)">
            <input
              type="number"
              min="0"
              max="30"
              value={form.water}
              onChange={(e) => change("water", e.target.value)}
            />
          </Field>
          <Field label="Sleep (hours)">
            <input
              type="number"
              min="0"
              max="24"
              step=".5"
              value={form.sleep}
              onChange={(e) => change("sleep", e.target.value)}
            />
          </Field>
          <Field label="Daily steps">
            <input
              type="number"
              min="0"
              value={form.steps}
              onChange={(e) => change("steps", e.target.value)}
            />
          </Field>
          <Field label="Exercise (minutes)">
            <input
              type="number"
              min="0"
              value={form.exercise}
              onChange={(e) => change("exercise", e.target.value)}
            />
          </Field>
          <Field label="Mood">
            <select
              value={form.mood}
              onChange={(e) => change("mood", e.target.value)}
            >
              {["Great", "Good", "Okay", "Low", "Stressed"].map((x) => (
                <option>{x}</option>
              ))}
            </select>
          </Field>
          <button className="btn primary">
            <CheckCircle2 size={16} /> Save health log
          </button>
        </form>
      </Card>
      <Card>
        <h3>Health history</h3>
        {db.health.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Weight</th>
                  <th>Water</th>
                  <th>Sleep</th>
                  <th>Steps</th>
                  <th>Mood</th>
                </tr>
              </thead>
              <tbody>
                {[...db.health].reverse().map((h) => (
                  <tr key={h.id}>
                    <td>{h.date}</td>
                    <td>{h.weight} kg</td>
                    <td>{h.water}</td>
                    <td>{h.sleep} hrs</td>
                    <td>{h.steps}</td>
                    <td>{h.mood}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="No health records yet." />
        )}
      </Card>
    </>
  );
}
function Diet({ db, setDb }) {
  const [day, setDay] = useState("Monday");
  const [symptoms, setSymptoms] = useState([]);
  const [prefs, setPrefs] = useState({
    dietType: db.profile.dietType || "Vegetarian",
    goal: db.profile.goal || "General wellness",
    allergies: db.profile.allergies || "",
    budget: db.profile.budget || 3000,
    activityLevel: db.profile.activityLevel || "Moderate",
  });
  const meals = {
    Monday: [
      "Vegetable poha + curd",
      "Dal, roti, seasonal sabzi + salad",
      "Roasted chana + fruit",
      "Moong dal khichdi + vegetables",
    ],
    Tuesday: [
      "Besan chilla + curd",
      "Rajma + rice + salad",
      "Fruit + handful of nuts",
      "Paneer bhurji + roti",
    ],
    Wednesday: [
      "Oats with milk + seeds",
      "Chole + roti + cucumber",
      "Buttermilk + roasted makhana",
      "Vegetable dalia + curd",
    ],
    Thursday: [
      "Idli + sambar",
      "Dal + bhakri + leafy vegetables",
      "Sprouts chaat",
      "Mixed vegetable soup + paneer sandwich",
    ],
    Friday: [
      "Vegetable upma + peanuts",
      "Moong dal + rice + salad",
      "Apple + nuts",
      "Tofu/paneer stir fry + roti",
    ],
    Saturday: [
      "Eggs or paneer toast",
      "Vegetable pulao + raita",
      "Roasted chana",
      "Dal soup + roti",
    ],
    Sunday: [
      "Dosa + sambar",
      "Home-style thali with dal",
      "Seasonal fruit",
      "Vegetable khichdi + curd",
    ],
  };
  const options = [
    "Bloating",
    "Low energy",
    "Acne",
    "Irregular periods",
    "Hair loss",
    "Mood changes",
    "Cravings",
  ];
  const tips = symptoms.length
    ? `You selected ${symptoms.join(", ")}. Keep a food-and-symptom diary and discuss persistent or severe symptoms with a clinician. These symptoms alone cannot determine a medical diet.`
    : "Select any symptoms you want to track alongside food. Meal ideas remain general and are not a treatment.";
  function save(e) {
    e.preventDefault();
    setDb((d) => ({
      ...d,
      profile: { ...d.profile, ...prefs, budget: Number(prefs.budget) },
    }));
    alert("Nutrition preferences saved on this device.");
  }
  return (
    <>
      <PageHead
        eyebrow="NUTRITION & WELLNESS"
        title="Personalized Indian diet planner"
        desc="Set your food preferences and explore practical meal ideas. A clinician or registered dietitian can personalize a plan safely."
      />
      <Card>
        <h3>Your food & lifestyle preferences</h3>
        <form className="form-grid three" onSubmit={save}>
          <Field label="Diet type">
            <select
              value={prefs.dietType}
              onChange={(e) => setPrefs({ ...prefs, dietType: e.target.value })}
            >
              <option>Vegetarian</option>
              <option>Vegetarian + Eggs</option>
              <option>Vegan</option>
              <option>Eggetarian</option>
              <option>Non-vegetarian</option>
            </select>
          </Field>
          <Field label="Your goal">
            <select
              value={prefs.goal}
              onChange={(e) => setPrefs({ ...prefs, goal: e.target.value })}
            >
              <option>General wellness</option>
              <option>Energy & fitness</option>
              <option>Weight management</option>
              <option>Build strength</option>
            </select>
          </Field>
          <Field label="Monthly food budget (₹)">
            <input
              type="number"
              min="0"
              value={prefs.budget}
              onChange={(e) => setPrefs({ ...prefs, budget: e.target.value })}
            />
          </Field>
          <Field label="Activity level">
            <select
              value={prefs.activityLevel}
              onChange={(e) =>
                setPrefs({ ...prefs, activityLevel: e.target.value })
              }
            >
              <option>Low</option>
              <option>Moderate</option>
              <option>High</option>
            </select>
          </Field>
          <Field label="Allergies / foods to avoid">
            <input
              value={prefs.allergies}
              onChange={(e) =>
                setPrefs({ ...prefs, allergies: e.target.value })
              }
              placeholder="e.g. peanuts, lactose"
            />
          </Field>
          <button className="btn primary">
            <CheckCircle2 size={16} /> Save preferences
          </button>
        </form>
      </Card>
      <Card>
        <h3>Symptoms to track with your meals</h3>
        <p className="muted">
          This helps you notice patterns; it does not diagnose a condition or
          prescribe a symptom-specific diet.
        </p>
        <div className="choice-grid">
          {options.map((x) => (
            <button
              type="button"
              key={x}
              className={`choice ${symptoms.includes(x) ? "selected" : ""}`}
              onClick={() =>
                setSymptoms((a) =>
                  a.includes(x) ? a.filter((v) => v !== x) : [...a, x],
                )
              }
            >
              {x}
            </button>
          ))}
        </div>
        <p className="muted">{tips}</p>
      </Card>
      <Card>
        <div className="card-head">
          <div>
            <h3>Weekly Indian meal ideas</h3>
            <p>Choose a day to explore balanced meal suggestions</p>
          </div>
          <select
            className="day-select"
            value={day}
            onChange={(e) => setDay(e.target.value)}
          >
            {Object.keys(meals).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="meal-grid">
          {["Breakfast", "Lunch", "Snack", "Dinner"].map((m, i) => (
            <div className="meal-card" key={m}>
              <div className="meal-emoji">{["🥣", "🍛", "🍎", "🥗"][i]}</div>
              <small>{m}</small>
              <b>{meals[day][i]}</b>
              <span className="muted">Suggested meal • {prefs.dietType}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="notice">
        <Info size={17} /> PCOS/PCOD affects people differently. No single food
        plan cures PCOS. Consider allergies, medicines, pregnancy needs, budget
        and clinician/dietitian advice. Do not remove food groups or start
        supplements based only on symptoms.
      </div>
      <Card>
        <h3>Everyday nutrition basics</h3>
        <div className="tips-grid">
          <div>
            <b>🥬 Fibre</b>
            <p>Vegetables, pulses, fruit and whole grains.</p>
          </div>
          <div>
            <b>🥚 Protein</b>
            <p>Dal, beans, curd, tofu, paneer or eggs if suitable.</p>
          </div>
          <div>
            <b>💧 Hydration</b>
            <p>Drink water regularly according to your needs.</p>
          </div>
        </div>
      </Card>
    </>
  );
}

function FactCheck() {
  const items = [
    [
      "PCOS and PCOD are always the same term",
      "The terms are often used interchangeably in everyday conversation in India, but clinical language and usage can vary. Ask your clinician what diagnosis is recorded in your medical notes.",
    ],
    [
      "A diet alone can cure PCOS",
      "False. No single diet is a cure. Nutrition, activity, sleep and medical care may help manage aspects of health, but care is individualized.",
    ],
    [
      "Irregular periods automatically mean PCOS",
      "False. Many conditions can cause irregular periods. A qualified clinician assesses symptoms, history and sometimes tests before diagnosis.",
    ],
    [
      "Homeopathy or Ayurveda can replace prescribed treatment",
      "Do not stop or replace prescribed treatment without speaking with your clinician. Evidence and safety vary by treatment; disclose all medicines and supplements.",
    ],
    [
      "Everyone with PCOS has the same symptoms",
      "False. Symptoms and health needs vary widely; some people have few noticeable symptoms.",
    ],
  ];
  return (
    <>
      <PageHead
        eyebrow="LEARN & VERIFY"
        title="PCOS / PCOD fact check"
        desc="Short evidence-aware explanations to help separate common claims from reliable health information."
      />
      <div className="notice">
        <ShieldCheck size={17} /> This is general education, not personal
        medical advice. Diagnosis and treatment decisions belong with a
        qualified healthcare professional.
      </div>
      {items.map(([q, a], i) => (
        <Card key={q}>
          <div className="card-head">
            <h3>
              {i + 1}. {q}
            </h3>
            <span className="mini-badge">Fact check</span>
          </div>
          <p>{a}</p>
        </Card>
      ))}
      <Card>
        <h3>When to seek medical advice</h3>
        <p>
          Book a clinician appointment for persistent irregular periods, new or
          worsening symptoms, fertility concerns, or questions about medicines.
          Seek urgent care for severe pain, fainting, very heavy bleeding, or
          other alarming symptoms.
        </p>
      </Card>
    </>
  );
}

function Exercise() {
  const plans = [
    ["Gentle walk", "20–30 minutes", "Walking at a comfortable pace."],
    ["Beginner yoga", "10–15 minutes", "Gentle stretches and breathing."],
    [
      "Strength basics",
      "15–20 minutes",
      "Bodyweight movements at a comfortable level.",
    ],
    ["Mobility break", "5–10 minutes", "Gentle mobility after long sitting."],
  ];
  const [done, setDone] = useState([]);
  return (
    <>
      <PageHead
        eyebrow="MOVEMENT & SELF CARE"
        title="Exercise & yoga planner"
        desc="Explore gentle activity ideas and build a routine at your own pace."
      />
      <div className="exercise-grid">
        {plans.map(([name, time, desc], i) => (
          <Card>
            <div className="exercise-emoji">{["🚶‍♀️", "🧘‍♀️", "🏋️‍♀️", "🌿"][i]}</div>
            <span className="mini-badge">{time}</span>
            <h3>{name}</h3>
            <p className="muted">{desc}</p>
            <button
              className={`btn ${done.includes(i) ? "outline" : "primary"}`}
              onClick={() =>
                setDone((a) =>
                  a.includes(i) ? a.filter((x) => x !== i) : [...a, i],
                )
              }
            >
              {done.includes(i) ? "Completed today" : "Mark as completed"}
            </button>
          </Card>
        ))}
      </div>
      <div className="notice">
        <Info size={17} /> Choose activities that feel safe and comfortable.
        Stop if you feel pain, dizziness or unusual discomfort, and ask a
        healthcare professional about exercise restrictions.
      </div>
    </>
  );
}
function Assistant() {
  const [input, setInput] = useState(""),
    [messages, setMessages] = useState([
      {
        role: "bot",
        text: "Hi! I can share general educational information about PCOS, cycle tracking and healthy habits. What would you like to learn about?",
      },
    ]);
  const suggestions = [
    "What is PCOS?",
    "What foods contain fibre?",
    "How can I track my cycle?",
    "What is a balanced exercise routine?",
  ];
  function send(text = input) {
    if (!text.trim()) return;
    const q = text.trim();
    setMessages((m) => [
      ...m,
      { role: "user", text: q },
      { role: "bot", text: answer(q) },
    ]);
    setInput("");
  }
  function answer(q) {
    const s = q.toLowerCase();
    if (s.includes("what is pcos") || s.includes("pcos"))
      return "PCOS (polycystic ovary syndrome) is a common hormonal condition that can affect menstrual cycles, skin, hair growth and metabolism. Experiences differ. A qualified healthcare professional can assess symptoms and discuss testing and care.";
    if (s.includes("food") || s.includes("diet") || s.includes("fibre"))
      return "General balanced eating ideas include vegetables, fruits, pulses, whole grains, nuts and a suitable protein source. There is no single diet that treats PCOS. A registered dietitian can help tailor advice to individual needs.";
    if (s.includes("cycle") || s.includes("period"))
      return "You can record the first day of bleeding, the last day, cycle length and any symptoms. Track several cycles to notice patterns. Cycle predictions are estimates, not a diagnosis.";
    if (s.includes("exercise") || s.includes("workout"))
      return "A mix of activities you enjoy—such as walking, strength exercises and gentle yoga—can support general wellbeing. Start gradually and adapt to your fitness and health needs.";
    return "I can help with general PCOS education, cycle tracking, balanced nutrition and activity habits. For diagnosis, medication, fertility concerns or severe symptoms, please consult a qualified clinician.";
  }
  return (
    <>
      <PageHead
        eyebrow="YOUR WELLNESS COMPANION"
        title="AI wellness assistant"
        desc="Explore general PCOS education and healthy lifestyle information."
      />
      <div className="chat-layout">
        <Card className="chat-card">
          <div className="chat-top">
            <div className="bot-avatar">
              <Bot />
            </div>
            <div>
              <b>PCOS Care Assistant</b>
              <small>
                <span className="online-dot" /> Educational support
              </small>
            </div>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div className={`message ${m.role}`} key={i}>
                <div className="message-icon">
                  {m.role === "bot" ? (
                    <Bot size={16} />
                  ) : (
                    <UserRound size={16} />
                  )}
                </div>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
          <div className="suggestions">
            {suggestions.map((s) => (
              <button onClick={() => send(s)}>{s}</button>
            ))}
          </div>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a wellness question..."
            />
            <button className="btn primary" aria-label="Send">
              <Send size={17} />
            </button>
          </form>
        </Card>
        <div className="notice">
          <ShieldCheck size={17} /> Demo assistant uses built-in educational
          responses. It is not connected to a medical AI service and does not
          diagnose, prescribe or replace a clinician.
        </div>
      </div>
    </>
  );
}
function Reports({ db }) {
  const rows = [...db.health].map((h) => ({
    date: h.date,
    weight: h.weight,
    water: h.water,
    sleep: h.sleep,
    steps: h.steps,
  }));
  function csv() {
    const data = [
      ["Date", "Weight kg", "Water glasses", "Sleep hours", "Steps"],
      ...rows.map((r) => [r.date, r.weight, r.water, r.sleep, r.steps]),
    ]
      .map((r) => r.join(","))
      .join("\\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data], { type: "text/csv" }));
    a.download = "pcos-care-health-report.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  return (
    <>
      <PageHead
        eyebrow="YOUR PROGRESS"
        title="Health reports"
        desc="Review your saved health entries and export a personal activity summary."
        action={
          <button className="btn primary" onClick={csv}>
            <Download size={16} /> Export CSV
          </button>
        }
      />
      <div className="stats-grid">
        <Stat
          icon={CalendarDays}
          label="Period records"
          value={db.periods.length}
          unit=""
          change="Saved cycles"
        />
        <Stat
          icon={Activity}
          label="Symptom logs"
          value={db.symptoms.length}
          unit=""
          change="Saved entries"
          tint="pink"
        />
        <Stat
          icon={HeartPulse}
          label="Health logs"
          value={db.health.length}
          unit=""
          change="Saved entries"
          tint="blue"
        />
      </div>
      <Card>
        <h3>Health log history</h3>
        {rows.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Weight</th>
                  <th>Water</th>
                  <th>Sleep</th>
                  <th>Steps</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.date}</td>
                    <td>{r.weight} kg</td>
                    <td>{r.water}</td>
                    <td>{r.sleep} hrs</td>
                    <td>{r.steps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="Add daily health entries to build your report." />
        )}
      </Card>
    </>
  );
}
function MedicalReports() {
  const [files, setFiles] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pcos-care-report-meta") || "[]");
    } catch {
      return [];
    }
  });
  function add(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const entry = {
      id: Date.now(),
      name: f.name,
      size: (f.size / 1024).toFixed(1) + " KB",
      type: f.type || "Unknown",
      date: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...files];
    setFiles(next);
    localStorage.setItem("pcos-care-report-meta", JSON.stringify(next));
    e.target.value = "";
  }
  function remove(id) {
    const next = files.filter((x) => x.id !== id);
    setFiles(next);
    localStorage.setItem("pcos-care-report-meta", JSON.stringify(next));
  }
  return (
    <>
      <PageHead
        eyebrow="PRIVATE HEALTH JOURNAL"
        title="Medical reports"
        desc="Keep a local list of report filenames for your own reference."
      />
      <Card>
        <h3>Add a report</h3>
        <Field label="Choose PDF or image">
          <input
            type="file"
            accept=".pdf,image/png,image/jpeg,image/webp"
            onChange={add}
          />
        </Field>
        <p className="muted">
          Demo privacy note: this page saves only filename and file details in
          browser storage; it does not upload or securely store the actual
          medical document. Avoid sensitive files on a shared device.
        </p>
      </Card>
      <Card>
        <h3>Saved report list</h3>
        {files.length ? (
          files.map((f) => (
            <div className="history-item" key={f.id}>
              <div className="history-main">
                <b>{f.name}</b>
                <small>
                  {f.date} • {f.size} • {f.type}
                </small>
              </div>
              <button className="icon-btn danger" onClick={() => remove(f.id)}>
                <Trash2 size={15} />
              </button>
            </div>
          ))
        ) : (
          <Empty text="No report details saved yet." />
        )}
      </Card>
    </>
  );
}

const doctorDirectory = [
  {
    id: 1,
    name: "Dr. Aditi Deshmukh",
    specialty: "Gynecologist",
    clinic: "Women’s Wellness Clinic",
    area: "Amravati",
    rating: 4.8,
    reviews: 126,
    experience: "12 years",
    type: "Allopathy",
    distance: 2.1,
  },
  {
    id: 2,
    name: "Dr. Sneha Kulkarni",
    specialty: "Gynecologist",
    clinic: "Sakhi Women’s Care",
    area: "Amravati",
    rating: 4.7,
    reviews: 98,
    experience: "10 years",
    type: "Allopathy",
    distance: 3.4,
  },
  {
    id: 3,
    name: "Dr. Rutuja Patil",
    specialty: "Ayurvedic Consultant",
    clinic: "Aarogya Ayurveda Centre",
    area: "Amravati",
    rating: 4.6,
    reviews: 74,
    experience: "9 years",
    type: "Ayurveda",
    distance: 4.2,
  },
  {
    id: 4,
    name: "Dr. Meera Joshi",
    specialty: "Homeopathy Consultant",
    clinic: "Health & Harmony Clinic",
    area: "Amravati",
    rating: 4.5,
    reviews: 61,
    experience: "8 years",
    type: "Homeopathy",
    distance: 5.1,
  },
];
function Doctors({ db, setDb }) {
  const [city, setCity] = useState("Amravati"),
    [location, setLocation] = useState(""),
    [locating, setLocating] = useState(false),
    [sort, setSort] = useState("near"),
    [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ date: "", time: "", notes: "" });
  const list = doctorDirectory
    .filter((d) => filter === "All" || d.type === filter)
    .sort((a, b) =>
      sort === "rating" ? b.rating - a.rating : a.distance - b.distance,
    );
  function locate() {
    if (!navigator.geolocation) {
      setLocation("Location not supported by this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocation(
          `Location detected (${p.coords.latitude.toFixed(3)}, ${p.coords.longitude.toFixed(3)}). Nearby directory results require verified clinic listings.`,
        );
        setLocating(false);
      },
      () => {
        setLocation(
          "Location permission unavailable. Showing Amravati directory.",
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }
  function book(e) {
    e.preventDefault();
    setDb((d) => ({
      ...d,
      appointments: [
        ...d.appointments,
        {
          id: Date.now(),
          doctor: selected.name,
          specialty: selected.specialty,
          date: form.date,
          time: form.time,
          notes: form.notes,
          status: "Requested",
        },
      ],
    }));
    setSelected(null);
    setForm({ date: "", time: "", notes: "" });
    alert(
      "Appointment request saved in this demo. Clinic confirmation is not connected.",
    );
  }
  return (
    <>
      <PageHead
        eyebrow="LOCAL PROFESSIONAL CARE"
        title="Find doctors near you"
        desc="Choose a care type, compare ratings and save an appointment request."
        action={
          <button className="btn outline" onClick={locate}>
            <LocateFixed size={16} />
            {locating ? "Finding..." : "Use my location"}
          </button>
        }
      />
      <Card>
        <div className="form-grid">
          <Field label="Search city / area">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city or area"
            />
          </Field>
          <Field label="Care system">
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Allopathy</option>
              <option>Ayurveda</option>
              <option>Homeopathy</option>
            </select>
          </Field>
          <Field label="Sort by">
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="near">Nearest (sample distance)</option>
              <option value="rating">Highest rated</option>
            </select>
          </Field>
        </div>
        {location && (
          <p className="notice">
            <MapPin size={16} />
            {location}
          </p>
        )}
        <p className="muted small-note">
          Showing illustrative directory entries for {city || "your area"}.
          Names, ratings, review counts and distances are demo data—not verified
          live listings. Connect a verified maps/doctor directory API before
          publishing.
        </p>
      </Card>
      <div className="doctor-grid">
        {list.map((d) => (
          <Card key={d.id} className="doctor-card">
            <div className="doctor-top">
              <div className="doctor-avatar">
                <Stethoscope />
              </div>
              <span className="rating">
                <Star size={15} fill="currentColor" /> {d.rating}{" "}
                <small>({d.reviews} reviews)</small>
              </span>
            </div>
            <h3>{d.name}</h3>
            <p className="muted">
              {d.specialty} • {d.type}
            </p>
            <b>{d.clinic}</b>
            <p className="muted">
              <MapPin size={14} /> {d.area} • {d.distance} km (sample)
            </p>
            <p className="muted">{d.experience} experience</p>
            <button className="btn primary full" onClick={() => setSelected(d)}>
              Request appointment <ChevronRight size={16} />
            </button>
          </Card>
        ))}
      </div>
      <Card>
        <h3>Patient reviews</h3>
        <p className="muted">
          Review section is ready for verified patient feedback. Demo directory
          currently displays aggregate sample ratings only; no individual
          patient review is represented as real.
        </p>
        <div className="review-row">
          <Star fill="currentColor" />
          <div>
            <b>How reviews should work</b>
            <p className="muted">
              Only patients with a completed appointment should be able to
              submit a rating and written review. Admin moderation should
              prevent fake or abusive reviews.
            </p>
          </div>
        </div>
      </Card>
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <Card className="booking-modal">
            <button className="modal-x" onClick={() => setSelected(null)}>
              <X />
            </button>
            <h3>Request appointment</h3>
            <p className="muted">
              {selected.name} • {selected.clinic}
            </p>
            <form className="form-grid" onSubmit={book}>
              <Field label="Date">
                <input
                  required
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </Field>
              <Field label="Preferred time">
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </Field>
              <Field label="Note / reason">
                <input
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional"
                />
              </Field>
              <button className="btn primary">Save request</button>
            </form>
          </Card>
        </div>
      )}
      <Card>
        <h3>Your appointment requests</h3>
        {db.appointments.length ? (
          db.appointments.map((a) => (
            <div className="history-item" key={a.id}>
              <div className="history-date">{a.date}</div>
              <div className="history-main">
                <b>{a.doctor}</b>
                <small>
                  {a.specialty} • {a.time} • {a.status || "Saved"}
                </small>
              </div>
            </div>
          ))
        ) : (
          <Empty text="No appointment requests yet." />
        )}
      </Card>
      <div className="notice">
        <Info size={17} /> This is a demo directory, not a live verified doctor
        search or booking service. For urgent symptoms, seek local emergency
        medical care.
      </div>
    </>
  );
}
const periodProducts = [
  {
    id: 1,
    name: "Reusable period underwear",
    category: "Period care",
    price: 499,
    desc: "Washable absorbent underwear; choose correct size and care instructions.",
    img:"https://m.media-amazon.com/images/I/61NxTLPpQ+L._SL1500_.jpg"
  },
  {
    id: 2,
    name: "Sanitary pads – cotton cover",
    category: "Disposable care",
    price: 120,
    desc: "Pack of pads. Change regularly and choose fragrance-free if sensitive.",
    img:"https://tse1.mm.bing.net/th/id/OIP.KwE3RSD3Z75y52bp6mIkpwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 3,
    name: "Menstrual cup",
    category: "Reusable care",
    price: 299,
    desc: "Reusable option; follow manufacturer cleaning and sizing instructions.",
    img:"https://cdn01.pharmeasy.in/dam/products_otc/K58148/sanfe-reusable-menstrual-cup-with-no-rashes-leakage-or-odor-premium-design-for-women-large-2-1641790059.jpg"
  },
  {
    id: 4,
    name: "Heating pad",
    category: "Comfort & relief",
    price: 399,
    desc: "For external warmth and comfort. Avoid excessive heat and do not sleep on it.",
    img:"https://tse4.mm.bing.net/th/id/OIP.cx1HE7jJr6ZRJQZ9EyjAfQHaIG?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 5,
    name: "Period disposal bags",
    category: "Period hygiene",
    price: 99,
    desc: "Discreet disposal bags for used disposable products.",
    img:"https://th.bing.com/th?id=OIF.Mxr50tzN61%2b4HH3rXjRObQ&r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 6,
    name: "Intimate wash – gentle",
    category: "Hygiene",
    price: 149,
    desc: "External use only; plain water is often sufficient. Avoid internal washing.",
    img:"https://cdn-prd-02.pnp.co.za/sys-master/images/h0e/h21/11121617240094/silo-product-image-v2-16Mar2023-181608-6009709570047-Straight_on-113358-3504_515Wx515H"
  },
];
function PeriodProducts() {
  const [category, setCategory] = useState("All"),
    [cart, setCart] = useState([]);
  const cats = ["All", ...new Set(periodProducts.map((p) => p.category))],
    items = periodProducts.filter(
      (p) => category === "All" || p.category === category,
    );
  return (
    <>
      <PageHead
        eyebrow="PERIOD CARE STORE"
        title="Period products"
        desc="Explore menstrual care, hygiene and comfort essentials."
        action={
          <span className="date-pill">
            <ShoppingBag size={15} /> Cart: {cart.length}
          </span>
        }
      />
      <div className="notice">
        <Info size={17} /> Product examples and prices are illustrative.
        Availability, seller, safety certification and delivery fees must be
        confirmed with a real store before purchase.
      </div>
      <div className="filter-pills">
        {cats.map((c) => (
          <button
            key={c}
            className={`filter-pill ${category === c ? "selected" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="product-grid">
  {items.map((p) => (
    <Card className="product-card" key={p.id}>
      <div className="product-art">
        <img
          src={p.img}
          alt={p.name}
          className="product-image"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <span className="mini-badge">{p.category}</span>
      <h3>{p.name}</h3>
      <p className="muted">{p.desc}</p>

      <div className="product-buy">
        <b>₹{p.price}</b>
        <button
          className="btn primary"
          onClick={() => setCart((c) => [...c, p.id])}
        >
          <Plus size={15} /> Add
        </button>
      </div>
    </Card>
  ))}
</div>
      <Card>
        <h3>Delivery information</h3>
        <p className="muted">
          Free delivery can be offered only when a participating seller confirms
          the service and order value. No delivery promise or payment processing
          is active in this frontend demo.
        </p>
        <p>
          <b>{cart.length}</b> item(s) added to demo cart.
        </p>
        <button className="btn outline" onClick={() => setCart([])}>
          <Trash2 size={15} /> Clear cart
        </button>
      </Card>
    </>
  );
}

function SleepTracker({ db, setDb }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    bed: "22:30",
    wake: "06:30",
    quality: "Good",
    notes: "",
  });
  const logs = db.sleepLogs || [];
  function save(e) {
    e.preventDefault();
    const duration = (() => {
      let [bh, bm] = form.bed.split(":").map(Number),
        [wh, wm] = form.wake.split(":").map(Number);
      let mins = wh * 60 + wm - (bh * 60 + bm);
      if (mins < 0) mins += 1440;
      return +(mins / 60).toFixed(1);
    })();
    setDb((d) => ({
      ...d,
      sleepLogs: [
        ...(d.sleepLogs || []),
        { ...form, id: Date.now(), duration },
      ].slice(-10),
    }));
  }
  return (
    <>
      <PageHead
        eyebrow="REST & RECOVERY"
        title="Sleep tracker"
        desc="Record bedtime, wake-up time and sleep quality. The latest 10 entries are kept in this demo."
      />
      <Card>
        <h3>Add sleep entry</h3>
        <form className="form-grid three" onSubmit={save}>
          <Field label="Date">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </Field>
          <Field label="Bedtime">
            <input
              type="time"
              value={form.bed}
              onChange={(e) => setForm({ ...form, bed: e.target.value })}
            />
          </Field>
          <Field label="Wake-up time">
            <input
              type="time"
              value={form.wake}
              onChange={(e) => setForm({ ...form, wake: e.target.value })}
            />
          </Field>
          <Field label="Sleep quality">
            <select
              value={form.quality}
              onChange={(e) => setForm({ ...form, quality: e.target.value })}
            >
              <option>Great</option>
              <option>Good</option>
              <option>Average</option>
              <option>Poor</option>
            </select>
          </Field>
          <Field label="Notes">
            <input
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Optional"
            />
          </Field>
          <button className="btn primary">
            <Plus size={16} /> Save sleep entry
          </button>
        </form>
      </Card>
      <Card>
        <div className="card-head">
          <div>
            <h3>Sleep history</h3>
            <p>{logs.length}/10 latest entries</p>
          </div>
        </div>
        {logs.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Bedtime</th>
                  <th>Wake</th>
                  <th>Duration</th>
                  <th>Quality</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {[...logs].reverse().map((x) => (
                  <tr key={x.id}>
                    <td>{x.date}</td>
                    <td>{x.bed}</td>
                    <td>{x.wake}</td>
                    <td>{x.duration} hrs</td>
                    <td>{x.quality}</td>
                    <td>
                      <button
                        className="icon-btn danger"
                        onClick={() =>
                          setDb((d) => ({
                            ...d,
                            sleepLogs: d.sleepLogs.filter((y) => y.id !== x.id),
                          }))
                        }
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="No sleep entries yet. Add your first entry above." />
        )}
      </Card>
      <div className="notice">
        <Info size={17} /> Sleep logs are for personal tracking only and do not
        diagnose sleep disorders.
      </div>
    </>
  );
}
function Reviews({ db, setDb }) {
  const [form, setForm] = useState({
    name: "",
    service: "Doctor appointment",
    rating: 5,
    comment: "",
  });
  const reviews = db.userReviews || [];
  function save(e) {
    e.preventDefault();
    setDb((d) => ({
      ...d,
      userReviews: [
        ...(d.userReviews || []),
        {
          ...form,
          id: Date.now(),
          date: new Date().toISOString().slice(0, 10),
        },
      ],
    }));
    setForm({
      name: "",
      service: "Doctor appointment",
      rating: 5,
      comment: "",
    });
    alert("Review saved in this browser demo.");
  }
  return (
    <>
      <PageHead
        eyebrow="COMMUNITY FEEDBACK"
        title="User reviews"
        desc="Share feedback about a doctor, service, class or product you used."
      />
      <Card>
        <h3>Write a review</h3>
        <form className="form-grid" onSubmit={save}>
          <Field label="Your display name">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <Field label="Review for">
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              {[
                "Doctor appointment",
                "Period product",
                "Dietitian",
                "Gym / Trainer",
                "Yoga class",
                "Medical delivery",
                "Other service",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
          <Field label="Rating">
            <select
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: Number(e.target.value) })
              }
            >
              {[5, 4, 3, 2, 1].map((x) => (
                <option value={x}>{x} stars</option>
              ))}
            </select>
          </Field>
          <Field label="Your review">
            <textarea
              required
              rows="3"
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              placeholder="Share your experience respectfully"
            />
          </Field>
          <button className="btn primary">
            <Star size={16} /> Submit review
          </button>
        </form>
      </Card>
      <Card>
        <h3>Community reviews</h3>
        {reviews.length ? (
          [...reviews].reverse().map((r) => (
            <div className="history-item" key={r.id}>
              <div className="history-date">{r.date}</div>
              <div className="history-main">
                <b>
                  {r.name} • {r.service}
                </b>
                <small>
                  <span className="rating">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </span>{" "}
                  — {r.comment}
                </small>
              </div>
            </div>
          ))
        ) : (
          <Empty text="No reviews yet. Be the first to share feedback." />
        )}
        <p className="muted small-note">
          Demo reviews are stored locally and are not verified. A live service
          needs moderation and appointment/purchase verification.
        </p>
      </Card>
    </>
  );
}
const wellnessServices = [
  {
    name: "Gym / Fitness centre",
    desc: "Find a nearby gym and check membership, timings and women-friendly facilities.",
    type: "Fitness",
  },
  {
    name: "Dietitian / Nutritionist",
    desc: "Get individualized nutrition guidance from a qualified registered professional.",
    type: "Nutrition",
  },
  {
    name: "Personal trainer",
    desc: "Ask about one-to-one training, goals, safety and trainer credentials.",
    type: "Fitness",
  },
  {
    name: "Wellness consultant",
    desc: "Explore general wellness support and confirm qualifications before booking.",
    type: "Wellness",
  },
];
function Services() {
  return (
    <>
      <PageHead
        eyebrow="LOCAL WELLNESS DIRECTORY"
        title="Gym, dietitian & trainers"
        desc="Explore the service categories and record verified provider details before choosing."
      />
      <div className="doctor-grid">
        {wellnessServices.map((s) => (
          <Card className="doctor-card" key={s.name}>
            <div className="doctor-avatar">
              <Activity />
            </div>
            <span className="mini-badge">{s.type}</span>
            <h3>{s.name}</h3>
            <p className="muted">{s.desc}</p>
            <div className="notice">
              <Info size={15} /> Provider listings and prices are not connected
              yet.
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <h3>Provider verification checklist</h3>
        <ul>
          <li>Confirm qualifications and registration where applicable.</li>
          <li>Check location, fees, timings and cancellation policy.</li>
          <li>
            Ask about experience with your goals and any health limitations.
          </li>
          <li>Do not rely on ratings alone when choosing care.</li>
        </ul>
      </Card>
    </>
  );
}
function YogaClasses() {
  const [area, setArea] = useState("Amravati"),
    [interest, setInterest] = useState("Beginner"),
    [request, setRequest] = useState(false);
  return (
    <>
      <PageHead
        eyebrow="IN-PERSON WELLNESS"
        title="Personal yoga classes (offline)"
        desc="Find an in-person yoga instructor or request a one-to-one class."
      />
      <Card>
        <form
          className="form-grid"
          onSubmit={(e) => {
            e.preventDefault();
            setRequest(true);
          }}
        >
          <Field label="Preferred area">
            <input value={area} onChange={(e) => setArea(e.target.value)} />
          </Field>
          <Field label="Experience level">
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Experienced</option>
            </select>
          </Field>
          <Field label="Preferred session">
            <select>
              <option>Personal one-to-one</option>
              <option>Small group</option>
              <option>Women-only batch (if available)</option>
            </select>
          </Field>
          <button className="btn primary">
            Request instructor information
          </button>
        </form>
        {request && (
          <div className="notice">
            <CheckCircle2 size={16} /> Demo request noted for {area}. No
            instructor is contacted; add verified local instructor details to
            activate this feature.
          </div>
        )}
      </Card>
      <Card>
        <h3>Before joining a class</h3>
        <p className="muted">
          Confirm instructor certification, class venue, fees, schedule and
          whether the session is suitable for your fitness and health needs.
          This section does not currently list verified instructors.
        </p>
      </Card>
    </>
  );
}
function Delivery() {
  return (
    <>
      <PageHead
        eyebrow="ORDER & DELIVERY"
        title="Medical and wellness free delivery"
        desc="A section for participating pharmacies and wellness stores offering delivery."
      />
      <div className="stats-grid">
        <Stat
          icon={ShoppingBag}
          label="Medical supplies"
          value="Listed"
          unit=""
          change="Seller connection pending"
        />
        <Stat
          icon={HeartPulse}
          label="Wellness products"
          value="Listed"
          unit=""
          change="Seller connection pending"
        />
      </div>
      <Card>
        <h3>Free delivery eligibility</h3>
        <p className="muted">
          Free delivery should appear only when a verified seller confirms
          service area, minimum order value, stock and delivery charges. No
          seller integration or delivery promise is active in this demo.
        </p>
        <ul>
          <li>Medical essentials and period products</li>
          <li>Basic wellness and hygiene products</li>
          <li>Delivery status and order tracking (planned)</li>
        </ul>
      </Card>
      <Card>
        <h3>Seller onboarding (admin)</h3>
        <p className="muted">
          Admin can later add seller name, license/registration details, service
          PIN codes, delivery fee, free-delivery threshold and customer support
          contact.
        </p>
      </Card>
    </>
  );
}
function FreeMedical() {
  return (
    <>
      <PageHead
        eyebrow="FREE / LOW-COST CARE INFORMATION"
        title="Aarogya Bharti & online medical help"
        desc="Information links for Amravati and official online consultation options."
      />
      <Card>
        <h3>Aarogya Bharti — Amravati information</h3>
        <p className="muted">
          Public search results show references to Arogya Bharti activities in
          Amravati, but I could not verify a current official page confirming a
          free online medical consultation service, timings or registration
          process. Contact the organization directly before relying on any
          free-service claim.
        </p>
        <p>
          <b>Related reference:</b> Arogya Bharti app information describes
          scheduling health camps and training activities; it does not confirm a
          free online doctor consultation service.
        </p>
        <a
          className="btn outline"
          href="https://play.google.com/store/apps/details?id=com.arogyabharati"
          target="_blank"
          rel="noreferrer"
        >
          View Arogya Bharti app information <ChevronRight size={15} />
        </a>
      </Card>
      <Card>
        <h3>Government online free OPD consultation</h3>
        <p className="muted">
          Maharashtra Public Health Department describes eSanjeevani OPD as an
          online consultation service with medical officers through video and
          chat. Check current availability and timings on the official portal.
        </p>
        <a
          className="btn primary"
          href="https://esanjeevani.mohfw.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          Open eSanjeevani OPD <ChevronRight size={15} />
        </a>
      </Card>
      <Card>
        <h3>Amravati health assistance contact</h3>
        <p className="muted">
          For scheme-related assistance, the Maharashtra Chief Minister Medical
          Assistance Cell lists an Amravati regional contact. Confirm
          eligibility and current contact details on the official site.
        </p>
        <a
          className="btn outline"
          href="https://www.mahacmmrf.com/district-co-ordinators/"
          target="_blank"
          rel="noreferrer"
        >
          View official district coordinators <ChevronRight size={15} />
        </a>
      </Card>
    </>
  );
}
function AdminPanel({ db }) {
  return (
    <>
      <PageHead
        eyebrow="ADMIN ROLE"
        title="Admin dashboard"
        desc="Demo overview for managing users, professionals, reviews and service listings."
      />
      <div className="stats-grid">
        <Stat
          icon={UserRound}
          label="Profile records"
          value="Local"
          unit=""
          change="Single-browser demo"
        />
        <Stat
          icon={Star}
          label="User reviews"
          value={(db.userReviews || []).length}
          unit=""
          change="Moderation needed"
        />
        <Stat
          icon={Stethoscope}
          label="Appointment requests"
          value={db.appointments.length}
          unit=""
          change="Demo requests"
        />
        <Stat
          icon={ShoppingBag}
          label="Period product items"
          value={periodProducts.length}
          unit=""
          change="Sample catalogue"
        />
      </div>
      <Card>
        <h3>Admin tasks</h3>
        <ul>
          <li>Review and moderate user feedback.</li>
          <li>Verify doctor, dietitian, trainer, yoga and seller profiles.</li>
          <li>
            Manage product catalogue, delivery areas and pop-up announcements.
          </li>
          <li>Review appointment requests and service enquiries.</li>
        </ul>
        <p className="muted">
          This is a front-end role preview only. It does not provide secure
          admin permissions or server-side management.
        </p>
      </Card>
    </>
  );
}
function ProfessionalPanel({ db }) {
  return (
    <>
      <PageHead
        eyebrow="PROFESSIONAL ROLE"
        title="Professional workspace"
        desc="A demo workspace for doctors, dietitians, trainers and yoga instructors."
      />
      <Card>
        <h3>Professional profile</h3>
        <p className="muted">
          Professionals can later add their verified name, qualification,
          registration number (where applicable), specialty, clinic/studio
          address, timings, fees and appointment availability.
        </p>
        <div className="notice">
          <ShieldCheck size={16} /> Professional identity and credentials must
          be verified by an administrator before public listing.
        </div>
      </Card>
      <Card>
        <h3>Appointment enquiries</h3>
        {db.appointments.length ? (
          db.appointments.map((a) => (
            <div className="history-item" key={a.id}>
              <div className="history-date">{a.date}</div>
              <div className="history-main">
                <b>{a.doctor}</b>
                <small>
                  {a.specialty} • {a.time} • {a.status}
                </small>
              </div>
            </div>
          ))
        ) : (
          <Empty text="No appointment enquiries in this demo." />
        )}
      </Card>
    </>
  );
}
function Profile({ db, setDb }) {
  const [form, setForm] = useState(db.profile);
  useEffect(() => setForm(db.profile), [db.profile]);
  function save(e) {
    e.preventDefault();
    setDb((d) => ({
      ...d,
      profile: {
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
      },
    }));
    alert("Profile saved on this device.");
  }
  function reset() {
    if (confirm("Clear all locally saved demo data? This cannot be undone.")) {
      localStorage.removeItem("pcos-care-data");
      localStorage.removeItem("pcos-care-email");
      localStorage.removeItem("pcos-care-demo-login");
      localStorage.removeItem("pcos-care-demo-users");
      location.reload();
    }
  }
  return (
    <>
      <PageHead
        eyebrow="PERSONAL ACCOUNT"
        title="Profile & settings"
        desc="Manage your profile and local demo data."
      />
      <Card>
        <h3>Personal information</h3>
        <form className="form-grid" onSubmit={save}>
          <Field label="Name">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>
          <Field label="Age">
            <input
              type="number"
              min="13"
              max="100"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
          </Field>
          <Field label="Health status">
            <select
              value={form.healthStatus || "Not sure yet"}
              onChange={(e) =>
                setForm({ ...form, healthStatus: e.target.value })
              }
            >
              <option>General wellness / learning</option>
              <option>Diagnosed PCOS</option>
              <option>Diagnosed PCOD</option>
              <option>Symptoms, not diagnosed</option>
              <option>Not sure yet</option>
            </select>
          </Field>
          <Field label="Height (cm)">
            <input
              type="number"
              min="80"
              max="230"
              value={form.height}
              onChange={(e) => setForm({ ...form, height: e.target.value })}
            />
          </Field>
          <Field label="Weight (kg)">
            <input
              type="number"
              min="20"
              max="300"
              step=".1"
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
            />
          </Field>
          <button className="btn primary">
            <CheckCircle2 size={16} /> Save profile
          </button>
        </form>
      </Card>
      <Card>
        <h3>Data & privacy</h3>
        <p className="muted">
          This frontend demo saves information in this browser's LocalStorage.
          It is not a secure medical record system. Do not enter real sensitive
          health information until authentication, backend security and privacy
          controls are implemented.
        </p>
        <button className="btn outline danger-text" onClick={reset}>
          <Trash2 size={16} /> Clear demo data
        </button>
      </Card>
    </>
  );
}
function Auth({ onLogin }) {
  const [register, setRegister] = useState(false),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [role, setRole] = useState("User"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="auth-brand">
          <div className="brand-icon">
            <HeartPulse />
          </div>
          <b>PCOS Care</b>
        </div>
        <div>
          <span className="hero-tag">BEYOND THE CYCLE</span>
          <h1>
            A little more understanding.
            <br />A lot more self-care.
          </h1>
          <p>
            Your personal space to track cycles, understand patterns and build
            healthy habits.
          </p>
        </div>
        <div className="auth-note">
          Your wellness journey, at your own pace. ✨
        </div>
      </div>
      <div className="auth-form-wrap">
        <form
          className="auth-form"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError("");
            try {
              await onLogin({
                name: name || email.split("@")[0] || "User",
                email,
                password,
                register,
                role,
              });
            } catch (err) {
              setError(err.message || "Unable to sign in to this demo");
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="brand-icon auth-logo">
            <HeartPulse />
          </div>
          <h2>{register ? "Create your account" : "Welcome back"}</h2>
          <p className="muted">
            {register
              ? "Start your personal wellness journal."
              : "Sign in to continue to your wellness dashboard."}
          </p>
          {register && (
            <Field label="Your name">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
              />
            </Field>
          )}
          {register && (
            <Field label="Account type">
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option>User</option>
                <option>Admin</option>
                <option>Professional</option>
              </select>
            </Field>
          )}
          <Field label="Email address">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </Field>
          <Field label="Password">
            <input
              type="password"
              minLength="6"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </Field>
          {error && (
            <p className="muted" style={{ color: "#b42318" }}>
              {error}
            </p>
          )}
          <button disabled={busy} className="btn primary full">
            {busy ? "Please wait..." : register ? "Create account" : "Sign in"}{" "}
            <ChevronRight size={16} />
          </button>
          <p className="auth-switch">
            {register ? "Already have an account?" : "New to PCOS Care?"}{" "}
            <button type="button" onClick={() => setRegister(!register)}>
              {register ? "Sign in" : "Create account"}
            </button>
          </p>
          <small className="muted">
            Frontend-only demo: account and data stay in this browser. Do not
            use a real or reused password.
          </small>
        </form>
      </div>
    </div>
  );
}
export default function App() {
  const [db, setDb] = useStore();
  const [logged, setLogged] = useState(
    () => localStorage.getItem("pcos-care-demo-login") === "yes",
  );
  const [showWelcome, setShowWelcome] = useState(
    () =>
      localStorage.getItem("pcos-care-popup-seen") !== "yes" &&
      localStorage.getItem("pcos-care-demo-login") === "yes",
  );
  const login = async ({ name, email, password, register, role }) => {
    const users = JSON.parse(
      localStorage.getItem("pcos-care-demo-users") || "{}",
    );
    const key = email.trim().toLowerCase();
    if (register) {
      if (users[key])
        throw new Error(
          "This email already has a demo account. Please sign in.",
        );
      users[key] = { name: name || key.split("@")[0], password, role };
      localStorage.setItem("pcos-care-demo-users", JSON.stringify(users));
    } else if (!users[key] || users[key].password !== password) {
      throw new Error(
        "Email or password is incorrect. Create a demo account first.",
      );
    }
    const account = users[key];
    localStorage.setItem("pcos-care-email", key);
    localStorage.setItem("pcos-care-demo-login", "yes");
    setDb((d) => ({
      ...d,
      profile: {
        ...d.profile,
        name: account.name,
        email: key,
        role: account.role || role || "User",
      },
    }));
    setLogged(true);
    setShowWelcome(true);
  };
  if (!logged) return <Auth onLogin={login} />;
  return (
    <Shell db={db} setDb={setDb}>
      {showWelcome && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setShowWelcome(false);
            localStorage.setItem("pcos-care-popup-seen", "yes");
          }}
        >
          <Card className="booking-modal popup-card">
            <button
              className="modal-x"
              onClick={() => {
                setShowWelcome(false);
                localStorage.setItem("pcos-care-popup-seen", "yes");
              }}
            >
              <X />
            </button>
            <div className="soft-icon">
              <Bell />
            </div>
            <h3>Welcome to PCOS Care 🌸</h3>
            <p className="muted">
              Track your cycle, symptoms, daily health and sleep. Explore
              doctors, period products and wellness services. This is an
              educational frontend demo.
            </p>
            <button
              className="btn primary"
              onClick={() => {
                setShowWelcome(false);
                localStorage.setItem("pcos-care-popup-seen", "yes");
              }}
            >
              Continue
            </button>
          </Card>
        </div>
      )}
      <Routes>
        <Route path="/" element={<Dashboard db={db} setDb={setDb} />} />
        <Route path="/period" element={<Period db={db} setDb={setDb} />} />
        <Route path="/symptoms" element={<Symptoms db={db} setDb={setDb} />} />
        <Route path="/health" element={<Health db={db} setDb={setDb} />} />
        <Route path="/diet" element={<Diet db={db} setDb={setDb} />} />
        <Route path="/fact-check" element={<FactCheck />} />
        <Route path="/exercise" element={<Exercise />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/reports" element={<Reports db={db} />} />
        <Route path="/medical-reports" element={<MedicalReports />} />
        <Route path="/doctors" element={<Doctors db={db} setDb={setDb} />} />
        <Route path="/products" element={<PeriodProducts />} />
        <Route path="/reviews" element={<Reviews db={db} setDb={setDb} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/yoga-classes" element={<YogaClasses />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/free-medical" element={<FreeMedical />} />
        <Route path="/sleep" element={<SleepTracker db={db} setDb={setDb} />} />
        <Route path="/admin" element={<AdminPanel db={db} />} />
        <Route path="/professional" element={<ProfessionalPanel db={db} />} />
        <Route path="/profile" element={<Profile db={db} setDb={setDb} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
