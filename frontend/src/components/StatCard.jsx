function StatCard({ label, value, description, icon }) {
  return (
    <div className="group rounded-2xl border border-[#e2e7ef] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            {label}
          </p>

          <p className="mt-3 text-3xl font-black tracking-tight text-[#172033]">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg transition group-hover:bg-cyan-50">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-sm leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default StatCard;