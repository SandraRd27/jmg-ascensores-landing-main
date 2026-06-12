import type { LucideIcon } from "lucide-react";

interface Props {
  label: string;
  value: number;
  icon: LucideIcon;
  variant?: "brand" | "success" | "warning" | "danger" | "slate";
}

const VARIANTS = {
  brand:   { bar: "from-[#003B73] to-[#005BAA]",    iconBg: "bg-[#003B73]/10", icon: "text-[#003B73]" },
  success: { bar: "from-emerald-500 to-emerald-400", iconBg: "bg-emerald-50",   icon: "text-emerald-600" },
  warning: { bar: "from-amber-400 to-[#F5B301]",     iconBg: "bg-amber-50",     icon: "text-amber-600" },
  danger:  { bar: "from-red-500 to-red-400",          iconBg: "bg-red-50",       icon: "text-red-500" },
  slate:   { bar: "from-slate-400 to-slate-300",      iconBg: "bg-slate-100",    icon: "text-slate-500" },
} as const;

export function AdminStatCard({ label, value, icon: Icon, variant = "brand" }: Props) {
  const v = VARIANTS[variant];
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className={`h-1 bg-gradient-to-r ${v.bar}`} />
      <div className="flex items-center gap-4 p-5">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${v.iconBg}`}>
          <Icon className={`h-[18px] w-[18px] ${v.icon}`} strokeWidth={1.5} />
        </div>
        <div>
          <p className="font-display text-4xl font-bold leading-none text-slate-900">{value}</p>
          <p className="mt-1.5 text-xs font-medium text-slate-500">{label}</p>
        </div>
      </div>
    </div>
  );
}
