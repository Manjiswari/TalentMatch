import { NavLink } from "react-router";

export function Icon({ name, size = 18 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (name === "home") {
    return (
      <svg {...commonProps}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M9 21v-6h6v6" />
      </svg>
    );
  }

  if (name === "resume") {
    return (
      <svg {...commonProps}>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6" />
        <path d="M9 12h6" />
        <path d="M9 16h4" />
      </svg>
    );
  }

  if (name === "briefcase") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18" />
        <path d="M10 12v2h4v-2" />
      </svg>
    );
  }

  if (name === "screening") {
    return (
      <svg {...commonProps}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
        <path d="M8 11h6" />
        <path d="M11 8v6" />
      </svg>
    );
  }

  if (name === "arrow") {
    return (
      <svg {...commonProps}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    );
  }

  return null;
}

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: "home",
  },
  {
    name: "Resumes",
    path: "/resumes",
    icon: "resume",
  },
  {
    name: "Job Descriptions",
    path: "/job-descriptions",
    icon: "briefcase",
  },
  {
    name: "Screening",
    path: "/screenings",
    icon: "screening",
  },
];

function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[#f6f7f2] text-[#15222c]">
      <header className="border-b border-[#e1e4dd] bg-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8">
          
          <NavLink
            to="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#15222c] text-sm font-black text-white">
              H
            </div>

            <div>
              <p className="text-lg font-black tracking-tight">
                TalentMatch
              </p>

              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#82908e]">
                AI Recruitment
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
                  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#edf3e7] text-[#526e3e]"
                      : "text-[#718087] hover:bg-[#f5f6f2] hover:text-[#15222c]"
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

      <main className="px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}

export default AppShell;