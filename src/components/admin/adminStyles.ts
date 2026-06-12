export const cx = {
  // Form — sibling login/modal pattern
  field:
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none transition-all focus:border-[#003B73] focus:ring-2 focus:ring-[#003B73]/20",
  label: "mb-1 block text-sm font-medium text-slate-500",

  // Buttons
  btnPrimary:
    "inline-flex items-center gap-2 rounded-xl bg-[#003B73] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#002a55] active:scale-[0.98] disabled:opacity-60",
  btnOutline:
    "rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-800",
  btnIconEdit:
    "rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#003B73]",
  btnIconDelete:
    "rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500",

  // Page header
  pageTitle: "font-display text-2xl font-bold text-slate-900",
  pageCount: "mt-0.5 text-sm text-slate-500",

  // Table card — sibling card pattern
  tableCard:
    "overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md",
  tableHeadRow: "border-b border-slate-100",
  tableHeadCell:
    "px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500",
  tableBodyRow: "hover:bg-slate-50",
  cellPrimary: "font-medium text-slate-900",
  cellMuted: "text-slate-500",

  // Empty / loading states
  loadingText: "p-10 text-center text-sm text-slate-400",
  emptyRoot: "flex flex-col items-center py-20 text-center",
  emptyIconBox: "mb-4 rounded-full bg-slate-100 p-4",
  emptyIcon: "h-8 w-8 text-slate-400",
  emptyTitle: "text-sm font-semibold text-slate-600",
  emptyHint: "mt-1 text-xs text-slate-400",

  // Dialog
  dialogTitle: "font-display font-semibold text-slate-900",

  // Badges
  badgeBrand:
    "inline-block rounded-full bg-[#003B73]/10 px-2.5 py-0.5 text-xs font-semibold text-[#003B73]",
} as const;
