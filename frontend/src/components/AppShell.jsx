import { NavLink } from "react-router";

export function Icon({ name, size = 18 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (name === "home") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    );
  }

  if (name === "resume") {
    return (
      <svg {...commonProps}>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5" />
        <path d="M9 12h6" />
        <path d="M9 16h6" />
      </svg>
    );
  }

  if (name === "briefcase") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 11h18" />
      </svg>
    );
  }

  if (name === "screening") {
    return (
      <svg {...commonProps}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
        <path d="M8 10.5h5" />
        <path d="M10.5 8v5" />
      </svg>
    );
  }

  if (name === "arrow") {
    return (
      <svg {...commonProps}>
        <path d="M5 12h13" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    );
  }

  return null;
}

const navigation = [
  {
    name: "Overview",
    path: "/",
    icon: "home",
  },
  {
    name: "Candidate Pool",
    path: "/resumes",
    icon: "resume",
  },
  {
    name: "Open Roles",
    path: "/job-descriptions",
    icon: "briefcase",
  },
  {
    name: "Match Engine",
    path: "/screenings",
    icon: "screening",
  },
];

function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#172033]">
      <header className="border-b border-[#e4e8f0] bg-[#111827]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 sm:px-8">

          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-sm font-black text-[#0f172a] shadow-lg shadow-cyan-400/20">
              TM
            </div>

            <div>
              <p className="text-lg font-extrabold tracking-tight text-white">
                TalentMatch
              </p>

              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Intelligent Hiring
              </p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-cyan-400 text-[#0f172a] shadow-sm"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon name={item.icon} size={16} />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}

export default AppShell;