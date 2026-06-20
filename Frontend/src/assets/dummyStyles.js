// ============================================================
//  dummyStyles.js  —  Premium Aesthetic Minimalist Edition
//  Design Language: "Liquid Glass" — soft depth, warm neutrals,
//  luminous teal accents, refined micro-contrast, living surfaces
// ============================================================

// ─────────────────────────────────────────────────────────────
//  DESIGN TOKENS  (reference everywhere)
// ─────────────────────────────────────────────────────────────
// Primary    : teal-500  (#14b8a6)  →  teal-600  (#0d9488)
// Accent     : cyan-400  (#22d3ee)
// Warm Base  : slate-50  (#f8fafc)  /  white
// Text Main  : slate-800 (#1e293b)
// Text Muted : slate-500 (#64748b)
// Income     : emerald-500 (#10b981)
// Expense    : orange-500  (#f97316)
// Border     : slate-200/60  (translucent)
// Shadow     : rgba(15,23,42,0.06) — very soft, stacked
// ─────────────────────────────────────────────────────────────

const statToneClasses = {
  teal: {
    bg: "bg-teal-100",
    text: "text-teal-600",
  },
  green: {
    bg: "bg-emerald-100",
    text: "text-emerald-600",
  },
  orange: {
    bg: "bg-orange-100",
    text: "text-orange-600",
  },
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  purple: {
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
};

// ╔══════════════════════════════════════════════════════════╗
//  DASHBOARD STYLES
// ╚══════════════════════════════════════════════════════════╝
export const dashboardStyles = {

  // ── Layout ──────────────────────────────────────────────
  container:
    "min-h-screen p-4 md:p-6 bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/20",

  // ── Header ──────────────────────────────────────────────
  headerContainer:
    "relative bg-white/70 backdrop-blur-xl rounded-3xl p-6 mb-8 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-white/80 overflow-hidden " +
    "before:absolute before:inset-0 before:rounded-3xl " +
    "before:bg-gradient-to-br before:from-teal-400/[0.06] before:to-cyan-400/[0.04] " +
    "before:pointer-events-none",

  headerContent:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 relative z-10",

  headerTitle:
    "text-3xl md:text-4xl font-bold " +
    "bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent " +
    "tracking-tight",

  headerSubtitle:
    "text-slate-500 mt-2 text-sm font-medium tracking-wide",

  // ── Add Button ──────────────────────────────────────────
  addButton:
    "flex items-center gap-2 " +
    "bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 " +
    "text-white px-5 py-3 rounded-2xl transition-all duration-300 " +
    "shadow-[0_4px_14px_rgba(20,184,166,0.40)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.50)] " +
    "font-semibold text-sm tracking-wide " +
    "hover:-translate-y-0.5 active:translate-y-0",

  // ── Time Frame Selector ─────────────────────────────────
  timeFrameContainer: "flex justify-end mt-4",

  timeFrameWrapper:
    "flex gap-0 bg-slate-100/80 backdrop-blur-sm p-1 -mx-5 rounded-2xl border border-slate-200/60",

  timeFrameButton: (isActive) =>
    `px-3 py-2 text-sm rounded-xl font-medium transition-all duration-200 ${
      isActive
        ? "bg-white text-teal-600 shadow-[0_2px_8px_rgba(15,23,42,0.10)] font-semibold"
        : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
    }`,

  // ── Summary Cards Grid ──────────────────────────────────
  summaryGrid:
    "grid grid-cols-1 lg:-mx-3 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5 mb-8",

  // ── Financial Card Badges ───────────────────────────────
  balanceBadge:
    "bg-teal-50 text-teal-700 border border-teal-200/60 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide",

  expenseBadge:
    "bg-orange-50 text-orange-600 border border-orange-200/60 px-2 py-1 rounded-lg text-xs font-semibold tracking-wide",

  // ── Gauge Grid ──────────────────────────────────────────
  gaugeGrid:
    "grid grid-cols-1 -mx-5 xl:-mx-5 md:grid-cols-3 md:gap-12 lg:gap-3 " +
    "lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8",

  // ── Pie Chart Container ─────────────────────────────────
  pieChartContainer:
    "hidden md:block bg-white/80 backdrop-blur-xl lg:-mx-6 md:-mx-4 lg:p-1 xl:-mx-3 " +
    "rounded-3xl p-5 shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden mb-8 " +
    "before:absolute before:top-0 before:right-0 before:w-64 before:h-64 " +
    "before:bg-gradient-to-bl before:from-teal-100/40 before:to-transparent " +
    "before:rounded-full before:translate-x-20 before:-translate-y-20 before:pointer-events-none",

  pieChartHeader:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3 relative z-10",

  pieChartTitle:
    "text-xl lg:pt-3 xl:pl-3 font-bold text-slate-800 mb-5 flex items-center gap-3 tracking-tight",

  pieChartSubtitle:
    "text-sm lg:text-center xl:text-start xl:pl-3 text-slate-500 mb-3 font-medium",

  pieChartHeight: "h-[360px] xl:h-80",

  // ── Pie Chart Tooltip ───────────────────────────────────
  tooltipContent: {
    backgroundColor: "rgba(255,255,255,0.97)",
    border: "1px solid rgba(203,213,225,0.60)",
    borderRadius: "1rem",
    boxShadow: "0 8px 24px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.06)",
    padding: "12px 16px",
    backdropFilter: "blur(12px)",
  },
  tooltipItem: { fontWeight: 500, color: "#475569" },

  // ── Legend ───────────────────────────────────────────────
  legendWrapper: { paddingTop: 8 },
  legendText: "text-sm font-semibold text-slate-600",

  // ── Income/Expense Lists Grid ────────────────────────────
  listsGrid: "grid grid-cols-1 gap-6",

  // ── List Container ───────────────────────────────────────
  listContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl lg:p-5 md:p-6 -mx-8 md:-mx-3 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  listHeader:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3",

  listTitle:
    "text-xl font-bold text-slate-800 md:mt-3 mt-3 flex items-center gap-3 tracking-tight",

  listSubtitle: "text-sm text-slate-500 font-medium",

  // ── Record Count Badges ──────────────────────────────────
  incomeCountBadge:
    "text-sm bg-emerald-50 border border-emerald-200/60 px-2.5 mx-2 text-emerald-700 " +
    "md:mx-2 md:mt-2 py-1 rounded-full font-semibold",

  expenseCountBadge:
    "text-sm bg-orange-50 border border-orange-200/60 text-orange-600 " +
    "px-2.5 mx-2 md:mx-2 md:mt-2 py-1 rounded-full font-semibold",

  // ── Transaction Items ────────────────────────────────────
  transactionList: "space-y-3",

  incomeTransactionItem:
    "flex items-center px-3 mx-2 my-2 md:p-4 md:mx-2 lg:px-3 justify-between p-3 " +
    "bg-gradient-to-r from-emerald-50/70 to-teal-50/50 rounded-2xl " +
    "border border-emerald-100/60 hover:shadow-[0_2px_12px_rgba(16,185,129,0.12)] " +
    "transition-all duration-200 hover:-translate-y-0.5",

  expenseTransactionItem:
    "flex items-center justify-between mx-1 p-3 lg:p-3 md:p-4 md:mx-2 " +
    "bg-gradient-to-r from-orange-50/70 to-amber-50/50 rounded-2xl " +
    "border border-orange-100/60 hover:shadow-[0_2px_12px_rgba(249,115,22,0.12)] " +
    "transition-all duration-200 hover:-translate-y-0.5",

  // ── Transaction Icon Containers ──────────────────────────
  incomeIconContainer:
    "p-2.5 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(16,185,129,0.18)]",

  expenseIconContainer:
    "p-2.5 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(249,115,22,0.18)]",

  // ── Transaction Content ──────────────────────────────────
  transactionContent: "flex items-center lg:gap-3 md:gap-3 gap-1",
  transactionDescription: "font-semibold text-slate-800 text-sm tracking-tight",
  transactionCategory: "text-xs text-slate-500 font-medium mt-0.5",
  transactionAmount: "text-right",
  incomeAmount: "font-bold text-emerald-600 text-sm",
  expenseAmount: "font-bold text-orange-600 text-sm",
  transactionDate: "text-xs text-slate-400 font-medium",

  // ── Empty State ───────────────────────────────────────────
  emptyState: "text-center py-10",

  emptyIconContainer: (color) =>
    `w-16 h-16 mx-auto mb-4 rounded-2xl ${color} flex items-center justify-center ` +
    `shadow-[0_4px_16px_rgba(15,23,42,0.08)]`,

  emptyText: "text-slate-600 font-semibold text-sm",

  // ── View All ──────────────────────────────────────────────
  viewAllContainer: "pt-4 border-t border-slate-100",

  viewAllButton:
    "w-full flex items-center justify-center gap-2 py-3 text-teal-600 font-semibold text-sm " +
    "hover:bg-teal-50 rounded-2xl transition-all duration-200 tracking-wide " +
    "hover:shadow-[0_2px_8px_rgba(20,184,166,0.14)]",

  summaryMetaRow:
    "flex items-center gap-2 mt-2 text-sm text-slate-500 font-medium",

  summaryTrendRow:
    "mt-2 text-xs flex items-center gap-1.5 font-medium",

  summarySavingsRow:
    "mt-2 text-xs text-cyan-600 flex items-center gap-2 font-medium",

  summaryMiniRow: "flex items-center gap-1",

  savingsRateBadge:
    "px-2 py-1 rounded-full text-xs font-semibold shadow-[0_1px_4px_rgba(15,23,42,0.08)]",

  sectionSuffix: "text-sm text-slate-500 font-medium",
  pieChartIcon: "w-6 h-6 text-teal-500",
  recentIncomeIcon: "w-6 h-6 text-emerald-500",
  recentExpenseIcon: "w-6 h-6 text-orange-500",
  emptyIncomeIcon: "w-8 h-8 text-emerald-400",
  emptyExpenseIcon: "w-8 h-8 text-orange-400",
  viewAllIcon: "w-5 h-5",

  // ── Generic Icon Container ────────────────────────────────
  iconContainer: (color) => `p-2.5 ${color} rounded-xl shadow-sm`,

  walletIconContainer:
    "p-2.5 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(20,184,166,0.20)]",

  arrowDownIconContainer:
    "p-2.5 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(249,115,22,0.20)]",

  piggyBankIconContainer:
    "p-2.5 bg-gradient-to-br from-cyan-100 to-sky-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(34,211,238,0.20)]",
};


// ╔══════════════════════════════════════════════════════════╗
//  TREND STYLES
// ╚══════════════════════════════════════════════════════════╝
export const trendStyles = {
  positive:
    "text-orange-500 font-semibold text-xs flex items-center gap-0.5",
  negative:
    "text-emerald-500 font-semibold text-xs flex items-center gap-0.5",
  positiveRate:
    "bg-teal-50 text-teal-700 border border-teal-200/50 px-2 py-0.5 rounded-lg text-xs font-bold tracking-wide",
  negativeRate:
    "bg-red-50 text-red-600 border border-red-200/50 px-2 py-0.5 rounded-lg text-xs font-bold tracking-wide",
};


// ╔══════════════════════════════════════════════════════════╗
//  CHART STYLES
// ╚══════════════════════════════════════════════════════════╝
export const chartStyles = {
  pieChart:
    "lg:-px-5 lg:text-xs xl:text-xl",
};


// ╔══════════════════════════════════════════════════════════╗
//  INCOME PAGE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const incomeStyles = {

  // ── Layout ──────────────────────────────────────────────
  wrapper:
    "space-y-4 md:space-y-6 px-3 pb-3 pt-0 md:px-4 md:pb-4 md:pt-0 max-w-7xl mx-auto",

  headerContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-4 -mx-7 lg:-mx-7 overflow-x-hidden md:p-6 mb-6 md:mb-8 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden " +
    "before:absolute before:top-0 before:right-0 before:w-48 before:h-48 " +
    "before:bg-gradient-to-bl before:from-emerald-100/50 before:to-transparent " +
    "before:rounded-full before:translate-x-16 before:-translate-y-16 before:pointer-events-none",

  header:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-10",

  headerTitle:
    "text-xl md:text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight",

  headerSubtitle:
    "text-slate-500 mt-1 text-sm md:text-base font-medium",

  addButton:
    "flex items-center gap-2 " +
    "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 " +
    "text-white px-3 py-2 md:px-5 md:py-3 rounded-2xl transition-all duration-300 " +
    "shadow-[0_4px_14px_rgba(16,185,129,0.38)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.48)] " +
    "font-semibold text-sm md:text-base tracking-wide " +
    "hover:-translate-y-0.5 active:translate-y-0",

  // ── Summary Cards ────────────────────────────────────────
  summaryGrid:
    "grid grid-cols-1 -mx-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5",

  // ── Chart ────────────────────────────────────────────────
  chartContainer:
    "hidden md:block -mx-7 bg-white/80 backdrop-blur-xl rounded-3xl p-6 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  chartTitle:
    "text-lg md:text-xl font-bold text-slate-800 mb-4 md:mb-5 flex items-center gap-2 md:gap-3 tracking-tight",

  chartTitleIcon: "w-5 h-5 md:w-6 md:h-6 text-emerald-500",

  // ── Transaction List ─────────────────────────────────────
  listContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl -mx-7 md:rounded-3xl p-4 md:p-6 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden",

  sectionTitle:
    "text-lg md:text-xl font-bold text-slate-800 mb-4 md:mb-5 flex items-center gap-2 md:gap-3 tracking-tight",

  // ── Filter Section ───────────────────────────────────────
  filterContainer: "flex flex-col sm:flex-row gap-2 md:gap-3 w-full sm:w-auto",
  filterWrapper: "relative w-full sm:w-auto",

  filterSelect:
    "appearance-none bg-white/90 border border-slate-200/70 rounded-xl pl-3 pr-8 py-2 text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400 " +
    "text-slate-700 font-medium transition-all duration-200 w-full " +
    "shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  exportButton:
    "flex items-center justify-center gap-1.5 bg-white/90 border border-slate-200/70 " +
    "hover:bg-slate-50 text-slate-600 px-3 py-2 rounded-xl transition-all text-sm " +
    "hover:shadow-[0_2px_8px_rgba(15,23,42,0.10)] w-full sm:w-auto font-medium",

  // ── Transaction Items ─────────────────────────────────────
  transactionList: "space-y-3 -mx-3 lg:-mx-0 md:-mx-0",

  viewAllButton:
    "mt-4 w-full text-center py-3 text-emerald-600 font-semibold text-sm " +
    "hover:bg-emerald-50 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 " +
    "hover:shadow-[0_2px_8px_rgba(16,185,129,0.14)] tracking-wide",

  summaryMeta:
    "mt-2 text-xs text-slate-500 flex items-center font-medium",

  summaryMetaIcon: "w-3 h-3 mr-1",

  sectionSuffix: "text-sm text-slate-500 font-medium",
  addButtonIcon: "md:size-5",
  sectionTitleIcon: "w-5 h-5 md:w-6 md:h-6 text-emerald-500",
  emptyStateActionIcon: "md:size-5 cursor-pointer",

  // ── Empty State ───────────────────────────────────────────
  emptyStateContainer: "text-center py-6 md:py-10",

  emptyStateIcon:
    "w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 rounded-2xl " +
    "bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100/60 " +
    "flex items-center justify-center shadow-[0_4px_16px_rgba(16,185,129,0.12)]",

  emptyStateText: "text-slate-600 font-semibold text-sm md:text-base",

  emptyStateSubtext: "text-xs md:text-sm text-slate-400 mt-1 md:mt-2 font-medium",

  emptyStateButton:
    "mt-3 md:mt-4 flex items-center gap-2 " +
    "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 " +
    "text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl md:rounded-2xl transition-all " +
    "shadow-[0_4px_14px_rgba(16,185,129,0.38)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.48)] " +
    "mx-auto text-sm md:text-base font-semibold hover:-translate-y-0.5",

  // ── Time Frame Selector ──────────────────────────────────
  timeFrameContainer:
    "flex px-10 -mx-14 justify-center lg:-mx-0 md:-mx-0 lg:justify-end md:justify-end mt-4",

  // ── Chart Header ─────────────────────────────────────────
  chartHeaderContainer:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",

  chartHeight: "h-64 md:h-80",

  // ── Tooltip ───────────────────────────────────────────────
  tooltipContent: {
    backgroundColor: "rgba(255,255,255,0.97)",
    border: "1px solid rgba(203,213,225,0.60)",
    borderRadius: "1rem",
    boxShadow: "0 8px 24px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.06)",
    padding: "12px 16px",
    backdropFilter: "blur(12px)",
  },

  // ── Icon Containers ───────────────────────────────────────
  iconGreen:
    "p-2.5 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(16,185,129,0.18)]",

  iconBlue:
    "p-2.5 bg-gradient-to-br from-blue-100 to-sky-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(59,130,246,0.18)]",

  iconPurple:
    "p-2.5 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(139,92,246,0.18)]",

  // ── Icon Text Colors ──────────────────────────────────────
  textGreen: "text-emerald-600 font-semibold",
  textBlue: "text-blue-600 font-semibold",
  textPurple: "text-purple-600 font-semibold",

  // ── Filter Icon ───────────────────────────────────────────
  filterIcon:
    "absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 text-slate-400 pointer-events-none",

  // ── Border Accents ────────────────────────────────────────
  borderGreen: "border-l-4 border-emerald-400",
  borderBlue: "border-l-4 border-blue-400",
  borderPurple: "border-l-4 border-purple-400",
};


// ╔══════════════════════════════════════════════════════════╗
//  EXPENSE PAGE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const expensePageStyles = {

  // ── Container ─────────────────────────────────────────────
  container: "space-y-6 max-w-7xl",

  // ── Header Card ───────────────────────────────────────────
  headerCard:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-4 lg:-mx-0 -mx-3.5 overflow-x-hidden mb-8 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden " +
    "before:absolute before:top-0 before:right-0 before:w-52 before:h-52 " +
    "before:bg-gradient-to-bl before:from-orange-100/50 before:to-transparent " +
    "before:rounded-full before:translate-x-20 before:-translate-y-20 before:pointer-events-none",

  headerContainer:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-10",

  headerTitle:
    "text-2xl md:text-3xl font-bold text-slate-800 tracking-tight",

  headerSubtitle:
    "text-slate-500 mt-1 font-medium text-sm",

  addButton:
    "flex items-center gap-2 " +
    "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 " +
    "text-white px-4 py-3 rounded-2xl transition-all duration-300 " +
    "shadow-[0_4px_14px_rgba(249,115,22,0.38)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.48)] " +
    "font-semibold text-sm tracking-wide hover:-translate-y-0.5 active:translate-y-0",

  // ── Cards Grid ────────────────────────────────────────────
  cardsGrid:
    "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5",

  // ── Chart Container ───────────────────────────────────────
  chartContainer:
    "hidden md:block bg-white/80 backdrop-blur-xl rounded-3xl p-4 -mx-7 lg:-mx-0 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  chartHeader:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",

  chartTitle:
    "text-xl font-bold text-slate-800 mb-5 flex items-center gap-3 tracking-tight",

  chartTitleIcon: "w-6 h-6 text-orange-500",

  exportButton:
    "flex items-center gap-1.5 bg-white/90 border border-slate-200/70 " +
    "hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-xl transition-all text-sm " +
    "hover:shadow-[0_2px_8px_rgba(15,23,42,0.10)] font-medium",

  chart: "h-80",

  // ── Transactions Container ────────────────────────────────
  transactionsContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-5 -mx-4 lg:-mx-0 md:-mx-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden",

  transactionsHeader:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-5",

  transactionsTitle:
    "text-lg md:text-xl font-bold text-slate-800 mb-4 md:mb-5 flex items-center gap-2 md:gap-3 tracking-tight",

  filterContainer: "flex flex-col sm:flex-row gap-2 md:gap-3 w-full sm:w-auto",

  filterSelect:
    "appearance-none bg-white/90 border border-slate-200/70 rounded-xl pl-3 pr-8 py-2 text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400 " +
    "text-slate-700 font-medium transition-all duration-200 w-full " +
    "shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  // ── Transaction Items ─────────────────────────────────────
  transactionsList: "space-y-3 -mx-2 lg:-mx-0 md:-mx-0",

  summaryMeta:
    "mt-2 text-xs text-slate-500 flex items-center font-medium",

  summaryMetaIcon: "w-3 h-3 mr-1",

  sectionSuffix: "text-sm text-slate-500 font-medium",
  titleIcon: "w-5 h-5 md:w-6 md:h-6 text-orange-500",
  filterWrapper: "relative w-full sm:w-auto",

  viewAllButton:
    "mt-4 w-full text-center py-3 text-orange-600 font-semibold text-sm " +
    "hover:bg-orange-50 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 " +
    "hover:shadow-[0_2px_8px_rgba(249,115,22,0.14)] tracking-wide",

  emptyState: "text-center py-10",

  emptyStateIcon:
    "w-16 h-16 mx-auto mb-4 rounded-2xl " +
    "bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100/60 " +
    "flex items-center justify-center shadow-[0_4px_16px_rgba(249,115,22,0.10)]",

  emptyStateText: "text-slate-600 font-semibold text-sm",
  emptyStateSubtext: "text-sm text-slate-400 mt-2 font-medium",

  // ── Icons ─────────────────────────────────────────────────
  iconOrange:
    "p-2.5 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(249,115,22,0.20)]",

  iconAmber:
    "p-2.5 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(245,158,11,0.20)]",

  iconYellow:
    "p-2.5 bg-gradient-to-br from-yellow-100 to-lime-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(234,179,8,0.18)]",

  textOrange: "text-orange-600 font-semibold",
  textAmber: "text-amber-600 font-semibold",
  textYellow: "text-yellow-600 font-semibold",

  // ── Border Accents ────────────────────────────────────────
  borderOrange: "border-l-4 border-orange-400",
  borderAmber: "border-l-4 border-amber-400",
  borderYellow: "border-l-4 border-yellow-400",

  // ── Tooltip ───────────────────────────────────────────────
  tooltipContent: {
    backgroundColor: "rgba(255,255,255,0.97)",
    border: "1px solid rgba(203,213,225,0.60)",
    borderRadius: "1rem",
    boxShadow: "0 8px 24px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.06)",
    padding: "12px 16px",
    backdropFilter: "blur(12px)",
  },

  chartHeight: "h-80",

  chartExportButton:
    "flex items-center gap-1.5 bg-white/90 border border-slate-200/70 " +
    "hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-xl transition-all text-sm " +
    "hover:shadow-[0_2px_8px_rgba(15,23,42,0.10)] font-medium",

  timeframePositioning:
    "flex px-10 -mx-14 justify-center lg:-mx-0 md:-mx-0 lg:justify-end md:justify-end mt-4",

  transactionItemContainer:
    "flex items-center justify-between p-3 -mx-2 hover:bg-amber-50/70 rounded-2xl " +
    "transition-all duration-300 border border-slate-100/80 cursor-pointer mb-3 group " +
    "hover:shadow-[0_2px_12px_rgba(249,115,22,0.10)] hover:-translate-y-0.5",

  transactionAmount: "font-bold text-sm",

  transactionIcon:
    "lg:p-3 md:p-3 p-1.5 rounded-xl " +
    "shadow-[0_2px_6px_rgba(15,23,42,0.08)]",
};


// ╔══════════════════════════════════════════════════════════╗
//  PROFILE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const profileStyles = {

  // ── Container ─────────────────────────────────────────────
  container: "max-w-4xl mx-auto py-8 px-4",

  mainContainer:
    "bg-white/80 backdrop-blur-xl -mx-7 rounded-3xl " +
    "shadow-[0_8px_32px_rgba(15,23,42,0.09),0_2px_8px_rgba(15,23,42,0.05)] " +
    "border border-slate-200/60 overflow-hidden",

  // ── Header ────────────────────────────────────────────────
  header:
    "relative bg-gradient-to-br from-teal-500 via-teal-500 to-emerald-600 p-8 text-center overflow-hidden " +
    "before:absolute before:inset-0 " +
    "before:bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)] " +
    "before:pointer-events-none",

  avatar:
    "w-24 h-24 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 " +
    "shadow-[0_8px_24px_rgba(0,0,0,0.20)] border-2 border-white/30",

  userName: "text-2xl font-bold text-white tracking-tight",
  userEmail: "text-teal-100 mt-2 text-sm font-medium",

  // ── Content ───────────────────────────────────────────────
  content: "p-8 -mx-6",
  grid: "grid grid-cols-1 md:grid-cols-2 gap-8",

  // ── Card ──────────────────────────────────────────────────
  card:
    "bg-slate-50/80 rounded-2xl p-6 border border-slate-200/60 " +
    "shadow-[0_2px_8px_rgba(15,23,42,0.04)]",

  cardTitle:
    "text-xl font-bold pb-3 text-slate-800 flex items-center tracking-tight",

  icon: "w-5 h-5 mr-2 text-teal-600",
  avatarIcon: "w-12 h-12 text-white",
  sectionHeader: "flex justify-between items-center mb-6",
  formStack: "space-y-4",
  actionsRow: "flex gap-3 pt-4",
  infoValue: "font-medium text-slate-800",
  securityStack: "space-y-4",
  logoutButton:
    "mt-6 w-full hover:opacity-90 transition-opacity shadow-[0_4px_14px_rgba(20,184,166,0.36)]",

  // ── Form ──────────────────────────────────────────────────
  label: "text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1.5",

  input:
    "w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "shadow-[0_1px_3px_rgba(15,23,42,0.04)]",

  inputWithError:
    "w-full px-4 py-2.5 bg-slate-50 border rounded-xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm",

  // ── Buttons ───────────────────────────────────────────────
  buttonPrimary:
    "flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-2.5 rounded-2xl font-semibold " +
    "shadow-[0_4px_14px_rgba(20,184,166,0.36)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.46)] " +
    "transition-all duration-200 hover:-translate-y-0.5 tracking-wide text-sm",

  buttonSecondary:
    "flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-2xl font-semibold " +
    "hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 text-sm " +
    "shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  editButton:
    "text-teal-600 hover:text-teal-700 font-semibold text-sm transition-colors duration-200",

  changeButton:
    "text-teal-600 hover:text-teal-700 font-semibold lg:text-sm transition-colors duration-200",

  forgotPasswordButton:
    "mt-4 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors duration-200",

  // ── Security Item ─────────────────────────────────────────
  securityItem:
    "flex items-center justify-between p-4 bg-white rounded-2xl " +
    "border border-slate-200/60 shadow-[0_1px_4px_rgba(15,23,42,0.05)] " +
    "hover:shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition-all duration-200",

  securityText: "font-medium lg:text-sm text-slate-400",

  // ── Modal ─────────────────────────────────────────────────
  modalContent:
    "bg-white/95 backdrop-blur-xl rounded-3xl p-6 lg:px-28 w-full max-w-md " +
    "shadow-[0_20px_60px_rgba(15,23,42,0.15),0_4px_16px_rgba(15,23,42,0.08)] " +
    "border border-white/80",

  modalHeader:
    "flex justify-between lg:whitespace-nowrap lg:space-x-20 mb-6",

  modalTitle:
    "text-xl font-bold lg:pl-10 text-slate-800 tracking-tight",
  modalShell: "fixed inset-0 flex items-center justify-center p-4 outline-none",
  modalOverlay: "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
  modalCloseButton:
    "text-slate-500 hover:text-slate-800 disabled:opacity-50 transition-colors",
  modalForm: "space-y-4 lg:-mx-20",
  modalActions: "flex gap-3 pt-4",

  // ── Password ──────────────────────────────────────────────
  passwordLabel: "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5",

  passwordContainer: "relative",

  passwordToggle:
    "absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors",

  // ── Error ─────────────────────────────────────────────────
  errorText: "mt-1 text-xs text-red-500 font-medium",
};


// ╔══════════════════════════════════════════════════════════╗
//  FORGOT PASSWORD STYLES
// ╚══════════════════════════════════════════════════════════╝
export const forgotPasswordStyles = {

  overlay:
    "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md",

  modalShell:
    "fixed inset-0 flex items-center justify-center p-4 outline-none",

  modalContent:
    "w-full max-w-lg rounded-3xl bg-white/95 backdrop-blur-xl p-6 md:p-7 " +
    "shadow-[0_20px_60px_rgba(15,23,42,0.15),0_4px_16px_rgba(15,23,42,0.08)] " +
    "border border-white/80",

  modalHeader: "flex items-start justify-between gap-4 mb-5",

  title: "text-2xl font-bold text-slate-900 tracking-tight",
  subtitle: "mt-1 text-sm text-slate-500 font-medium",

  closeButton:
    "rounded-2xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all duration-200",

  stepper: "grid grid-cols-3 gap-2 mb-5",

  stepItem: (active) =>
    `rounded-2xl px-3 py-2 text-center text-xs font-bold transition-all duration-200 tracking-wide ${
      active
        ? "bg-teal-50 text-teal-700 border border-teal-200/60 shadow-[0_2px_8px_rgba(20,184,166,0.14)]"
        : "bg-slate-50 text-slate-400 border border-slate-200/60"
    }`,

  errorBox:
    "mb-4 rounded-2xl bg-red-50 border border-red-200/60 px-4 py-3 text-sm text-red-600 font-medium",

  successBox:
    "mb-4 rounded-2xl bg-emerald-50 border border-emerald-200/60 px-4 py-3 text-sm text-emerald-700 font-medium",

  label:
    "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2",

  inputContainer: "relative",

  inputIcon:
    "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",

  input:
    "w-full pl-10 pr-4 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "placeholder:text-slate-400",

  passwordInput:
    "w-full pl-10 pr-11 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "placeholder:text-slate-400",

  passwordToggle:
    "absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors",

  primaryButton:
    "w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-2xl " +
    "font-semibold shadow-[0_4px_14px_rgba(20,184,166,0.36)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.46)] " +
    "transition-all duration-200 hover:-translate-y-0.5 " +
    "disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none " +
    "tracking-wide text-sm",

  secondaryButton:
    "w-full py-3 rounded-2xl border border-slate-200 text-slate-700 font-semibold " +
    "hover:bg-slate-50 transition-all duration-200 text-sm " +
    "disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  secondaryActions: "grid grid-cols-1 sm:grid-cols-2 gap-3",
};


// ╔══════════════════════════════════════════════════════════╗
//  MODAL STYLES
// ╚══════════════════════════════════════════════════════════╝
export const modalStyles = {

  // ── Modal Container ───────────────────────────────────────
  overlay:
    "fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50",

  modalContainer:
    "bg-white/95 backdrop-blur-xl rounded-3xl p-6 max-w-md w-full " +
    "shadow-[0_20px_60px_rgba(15,23,42,0.15),0_4px_16px_rgba(15,23,42,0.08)] " +
    "border border-white/80",

  // ── Header ────────────────────────────────────────────────
  modalHeader: "flex justify-between items-center mb-5",

  modalTitle: "text-xl font-bold text-slate-800 tracking-tight",

  closeButton:
    "text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-xl transition-all duration-200",

  // ── Form ──────────────────────────────────────────────────
  form: "space-y-4",

  label:
    "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5",

  input: (ringColor) =>
    `w-full border border-slate-200 rounded-xl px-4 py-2.5 ` +
    `focus:outline-none focus:ring-2 ${ringColor} ` +
    `bg-slate-50/80 text-slate-800 font-medium transition-all duration-200 text-sm ` +
    `placeholder:text-slate-400`,

  // ── Type Buttons ──────────────────────────────────────────
  typeButtonContainer: "flex gap-3",

  typeButton: (isSelected, color) =>
    `flex-1 py-2.5 rounded-2xl font-semibold text-sm tracking-wide transition-all duration-200 ${
      isSelected
        ? `${color} text-white shadow-[0_4px_14px_rgba(15,23,42,0.20)] scale-[1.02]`
        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
    }`,

  // ── Submit Button ─────────────────────────────────────────
  submitButton: (color) =>
    `w-full text-white py-3 rounded-2xl font-semibold mt-4 ` +
    `shadow-[0_4px_14px_rgba(15,23,42,0.18)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.24)] ` +
    `transition-all duration-200 hover:-translate-y-0.5 tracking-wide text-sm ${color}`,

  // ── Color Classes ─────────────────────────────────────────
  colorClasses: {
    teal: {
      button:
        "bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500",
      ring: "focus:ring-teal-400/50 focus:border-teal-400",
      typeButtonSelected: "bg-gradient-to-r from-teal-500 to-teal-600",
    },
    orange: {
      button:
        "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400",
      ring: "focus:ring-orange-400/50 focus:border-orange-400",
      typeButtonSelected: "bg-gradient-to-r from-orange-500 to-amber-500",
    },
  },
};


// ╔══════════════════════════════════════════════════════════╗
//  LOGIN STYLES
// ╚══════════════════════════════════════════════════════════╝
export const loginStyles = {

  // ── Page Container ────────────────────────────────────────
  pageContainer:
    "min-h-screen flex items-center justify-center p-4 " +
    "bg-gradient-to-br from-slate-50 via-teal-50/40 to-emerald-50/60 " +
    "relative overflow-hidden " +
    "before:absolute before:top-1/4 before:left-1/4 before:w-96 before:h-96 " +
    "before:bg-teal-200/20 before:rounded-full before:blur-3xl before:pointer-events-none " +
    "after:absolute after:bottom-1/4 after:right-1/4 after:w-80 after:h-80 " +
    "after:bg-cyan-200/20 after:rounded-full after:blur-3xl after:pointer-events-none",

  // ── Card Container ────────────────────────────────────────
  cardContainer:
    "w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl " +
    "shadow-[0_16px_48px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.06)] " +
    "border border-white/80 overflow-hidden relative z-10",

  // ── Header ────────────────────────────────────────────────
  header:
    "relative bg-gradient-to-br from-teal-500 via-teal-500 to-emerald-600 p-6 text-center overflow-hidden " +
    "before:absolute before:inset-0 " +
    "before:bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent_65%)] " +
    "before:pointer-events-none",

  avatar:
    "w-20 h-20 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 " +
    "shadow-[0_8px_24px_rgba(0,0,0,0.18)] border-2 border-white/30",

  headerTitle: "text-2xl font-bold text-white tracking-tight",
  headerSubtitle: "text-teal-100 mt-2 text-sm font-medium",

  // ── Form Container ────────────────────────────────────────
  formContainer: "p-8",

  // ── Error ─────────────────────────────────────────────────
  errorContainer:
    "mb-6 p-3.5 bg-red-50 border border-red-200/60 text-red-600 rounded-2xl flex items-center " +
    "shadow-[0_2px_8px_rgba(239,68,68,0.08)]",

  errorIcon:
    "w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mr-3 flex-shrink-0",

  errorText: "break-words text-sm font-medium",

  // ── Form Elements ─────────────────────────────────────────
  label:
    "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2",

  inputContainer: "relative",

  inputIcon:
    "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",

  input:
    "w-full pl-10 pr-4 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "placeholder:text-slate-400",

  passwordInput:
    "w-full pl-10 pr-10 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "placeholder:text-slate-400",

  passwordToggle:
    "absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors",

  // ── Checkbox ──────────────────────────────────────────────
  checkboxContainer: "mb-6 flex items-center",

  checkbox:
    "w-4 h-4 text-teal-600 border-slate-300 rounded-md focus:ring-teal-400/50",

  checkboxLabel: "ml-2.5 block text-sm text-slate-700 font-medium",

  // ── Button ────────────────────────────────────────────────
  button:
    "w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-2xl " +
    "font-semibold shadow-[0_4px_14px_rgba(20,184,166,0.40)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.50)] " +
    "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 " +
    "flex items-center justify-center tracking-wide text-sm",

  buttonDisabled: "opacity-70 cursor-not-allowed translate-y-0 shadow-none",

  forgotPasswordButton:
    "text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline transition-colors",

  // ── Sign Up ───────────────────────────────────────────────
  signUpContainer: "mt-8 text-center",
  signUpText: "text-slate-600 text-sm",
  signUpLink: "font-bold text-teal-600 hover:underline",

  // ── Spinner ───────────────────────────────────────────────
  spinner: "animate-spin -ml-1 mr-3 h-5 w-5 text-white",
};


// ╔══════════════════════════════════════════════════════════╗
//  NAVBAR STYLES
// ╚══════════════════════════════════════════════════════════╝
export const navbarStyles = {

  // ── Layout ────────────────────────────────────────────────
  header:
    "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 " +
    "shadow-[0_1px_12px_rgba(15,23,42,0.06)]",

  container:
    "flex items-center justify-between px-4 py-3 md:px-8 max-w-7xl mx-auto",

  // ── Logo ──────────────────────────────────────────────────
  logoContainer: "flex items-center gap-0 cursor-pointer",
  logoImage: "w-12 h-12 rounded-xl overflow-hidden",

  logoText:
    "lg:text-3xl md:text-3xl text-2xl text-slate-800 font-bold tracking-tight " +
    "bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent",

  // ── User Profile ──────────────────────────────────────────
  userContainer: "relative",

  userButton:
    "flex items-center gap-2 px-3 py-2 rounded-2xl hover:bg-slate-100/80 transition-all duration-200",

  userAvatar:
    "w-9 h-9 flex items-center justify-center rounded-xl " +
    "bg-gradient-to-br from-teal-500 to-cyan-500 text-white font-bold text-lg " +
    "shadow-[0_2px_8px_rgba(20,184,166,0.30)]",

  statusIndicator:
    "absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white " +
    "shadow-[0_0_6px_rgba(52,211,153,0.50)]",

  userTextContainer: "text-left hidden md:block",
  userName: "text-sm font-semibold text-slate-800 truncate max-w-[120px]",
  userEmail: "text-xs text-slate-500 truncate max-w-[120px] font-medium",
  userRow: "relative flex items-center gap-3",

  chevronIcon: (isOpen) =>
    `w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`,

  // ── Dropdown ──────────────────────────────────────────────
  dropdownMenu:
    "absolute top-14 right-0 w-60 bg-white/95 backdrop-blur-xl rounded-2xl " +
    "shadow-[0_12px_36px_rgba(15,23,42,0.12),0_3px_10px_rgba(15,23,42,0.06)] " +
    "border border-slate-200/60 z-50 overflow-hidden",

  dropdownHeader:
    "px-4 py-3.5 border-b border-slate-100 bg-gradient-to-r from-teal-50/50 to-transparent",

  dropdownAvatar:
    "w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 " +
    "flex items-center justify-center text-white font-bold text-lg " +
    "shadow-[0_2px_8px_rgba(20,184,166,0.30)]",

  dropdownName: "text-sm font-semibold text-slate-800",
  dropdownEmail: "text-xs text-slate-500 font-medium",
  dropdownUserRow: "flex items-center gap-3",

  // ── Menu Items ────────────────────────────────────────────
  menuItemContainer: "p-1.5",

  menuItem:
    "w-full px-4 py-2.5 text-left hover:bg-slate-100/80 text-sm text-slate-700 font-medium " +
    "flex items-center gap-3 rounded-xl transition-all duration-150",

  menuItemBorder: "p-1.5 border-t border-slate-100",

  logoutButton:
    "flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium " +
    "hover:bg-red-50 text-red-500 rounded-xl transition-all duration-150",
  menuIcon: "w-4 h-4",
  logoutIcon: "w-4 h-4",
};


// ╔══════════════════════════════════════════════════════════╗
//  SIGNUP STYLES
// ╚══════════════════════════════════════════════════════════╝
export const signupStyles = {

  pageContainer:
    "min-h-screen flex items-center justify-center p-4 " +
    "bg-gradient-to-br from-slate-50 via-teal-50/40 to-emerald-50/60 " +
    "relative overflow-hidden " +
    "before:absolute before:top-1/3 before:left-1/5 before:w-80 before:h-80 " +
    "before:bg-teal-200/20 before:rounded-full before:blur-3xl before:pointer-events-none " +
    "after:absolute after:bottom-1/5 after:right-1/5 after:w-72 after:h-72 " +
    "after:bg-emerald-200/20 after:rounded-full after:blur-3xl after:pointer-events-none",

  cardContainer:
    "w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl " +
    "shadow-[0_16px_48px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.06)] " +
    "border border-white/80 overflow-hidden relative z-10",

  header:
    "relative bg-gradient-to-br from-teal-500 via-teal-500 to-emerald-600 p-6 text-center overflow-hidden " +
    "before:absolute before:inset-0 " +
    "before:bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent_65%)] " +
    "before:pointer-events-none",

  avatar:
    "w-20 h-20 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 " +
    "shadow-[0_8px_24px_rgba(0,0,0,0.18)] border-2 border-white/30",

  headerTitle: "text-2xl font-bold text-white tracking-tight",
  headerSubtitle: "text-teal-100 mt-2 text-sm font-medium",

  backButton:
    "absolute top-4 left-4 p-2 text-white rounded-xl hover:bg-white/15 transition-all duration-200",

  formContainer: "p-8",

  apiError: "mb-4 text-center text-sm text-red-500 font-medium bg-red-50 p-3 rounded-xl border border-red-200/60",
  fieldError: "mt-1 text-xs text-red-500 font-medium",

  label:
    "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2",

  inputContainer: "relative",

  inputIcon:
    "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",

  input:
    "w-full pl-10 pr-4 py-3 bg-slate-50/80 border rounded-2xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "placeholder:text-slate-400",

  passwordInput:
    "w-full pl-10 pr-10 py-3 bg-slate-50/80 border rounded-2xl " +
    "focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 " +
    "text-slate-800 font-medium transition-all duration-200 text-sm " +
    "placeholder:text-slate-400",

  passwordToggle:
    "absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors",

  checkboxContainer: "mb-6 flex items-center",

  checkbox:
    "w-4 h-4 text-teal-600 border-slate-300 rounded-md focus:ring-teal-400/50",

  checkboxLabel: "ml-2.5 block text-sm text-slate-700 font-medium",

  button:
    "w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-2xl " +
    "font-semibold shadow-[0_4px_14px_rgba(20,184,166,0.40)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.50)] " +
    "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 " +
    "flex items-center justify-center tracking-wide text-sm",

  buttonDisabled: "opacity-70 cursor-not-allowed translate-y-0 shadow-none",

  signInContainer: "mt-8 text-center",
  signInText: "text-slate-600 text-sm",
  signInLink: "font-bold text-teal-600 hover:underline",

  spinner: "animate-spin -ml-1 mr-3 h-5 w-5 text-white",
};


// ╔══════════════════════════════════════════════════════════╗
//  TRANSACTION ITEM STYLES
// ╚══════════════════════════════════════════════════════════╝
export const transactionItemStyles = {

  // ── Container ─────────────────────────────────────────────
  container: (isEditing, classes) =>
    `flex flex-col md:flex-row items-stretch justify-between gap-3 p-4 rounded-2xl ` +
    `border border-slate-100/80 mb-3 last:mb-0 transition-all duration-200 ` +
    `${isEditing
      ? classes.bg + " shadow-[0_4px_16px_rgba(15,23,42,0.10)]"
      : "hover:bg-slate-50/80 hover:shadow-[0_2px_10px_rgba(15,23,42,0.08)] hover:-translate-y-0.5"
    }`,

  // ── Layout ────────────────────────────────────────────────
  mainContainer: "flex items-center gap-3 flex-1 min-w-0",
  actionsContainer: "flex items-center justify-between gap-3 mt-2 md:mt-0",
  amountContainer: "min-w-[100px] flex-shrink-0 flex justify-end",
  buttonsContainer: "flex gap-1.5 flex-shrink-0",

  // ── Icon ──────────────────────────────────────────────────
  iconContainer: (iconClass, classes) =>
    `${iconClass} ${classes.iconBg} shadow-[0_2px_6px_rgba(15,23,42,0.08)]`,

  // ── Content ───────────────────────────────────────────────
  contentContainer: "min-w-0 flex-1",
  description: "font-semibold text-slate-800 truncate text-sm tracking-tight",
  details: "text-xs text-slate-500 mt-0.5 truncate font-medium",

  // ── Inputs ────────────────────────────────────────────────
  input: (hasError, classes) =>
    `w-full bg-white/90 rounded-xl px-3 py-2 text-sm font-medium ` +
    `focus:outline-none focus:ring-2 shadow-[0_1px_3px_rgba(15,23,42,0.06)] ` +
    `${hasError ? "border border-red-400 ring-red-400/50" : `${classes.border} ${classes.ring}`}`,

  amountInput: (hasError, classes) =>
    `w-full max-w-[120px] bg-white/90 rounded-xl px-3 py-2 text-sm font-medium ` +
    `focus:outline-none focus:ring-2 shadow-[0_1px_3px_rgba(15,23,42,0.06)] ` +
    `${hasError ? "border border-red-400 ring-red-400/50" : `${classes.border} ${classes.ring}`}`,

  // ── Error ─────────────────────────────────────────────────
  errorText: "text-xs text-red-500 mt-1 font-medium",

  // ── Amount ────────────────────────────────────────────────
  amountText: (amountClass, classes) =>
    `${amountClass} ${classes.text} font-bold text-sm`,

  // ── Buttons ───────────────────────────────────────────────
  saveButton: (classes) =>
    `p-2 ${classes.button} rounded-xl transition-all duration-200 hover:scale-105 active:scale-100 shadow-sm`,

  cancelButton:
    "p-2 bg-slate-200 text-slate-600 rounded-xl hover:bg-slate-300 transition-all duration-200 hover:scale-105 active:scale-100",

  editButton: (classes) =>
    `p-2 ${classes.text} rounded-xl ${classes.hoverBg || ""} transition-all duration-200 hover:scale-105`,

  deleteButton: (classes) =>
    `p-2 ${classes.text} rounded-xl ${classes.hoverBg || ""} transition-all duration-200 hover:scale-105`,
};


// ╔══════════════════════════════════════════════════════════╗
//  SIDEBAR STYLES
// ╚══════════════════════════════════════════════════════════╝
export const sidebarStyles = {

  // ── Layout ────────────────────────────────────────────────
  sidebarContainer: {
    base: "hidden lg:flex flex-col pt-3 fixed top-16 bottom-0 z-30",
  },

  sidebarInner: {
    base:
      "bg-white/90 backdrop-blur-xl border-r border-slate-200/60 " +
      "shadow-[4px_0_24px_rgba(15,23,42,0.06)] h-full flex flex-col",
  },

  // ── User Profile ──────────────────────────────────────────
  userProfileContainer: {
    base: "p-4 border-b pt-20 md:pt-5 lg:pt-5 xl:pt-5 border-slate-100",
    collapsed: "px-3",
    expanded: "px-6",
  },

  userInitials: {
    base:
      "w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 " +
      "flex items-center justify-center text-white font-bold text-xl " +
      "shadow-[0_4px_12px_rgba(20,184,166,0.36)]",
  },
  userProfileRow: "flex items-center",
  userMeta: "ml-3 overflow-hidden",
  userMetaName: "text-sm font-bold text-slate-800 truncate",
  userMetaEmail: "text-xs text-slate-500 truncate",

  // ── Menu ──────────────────────────────────────────────────
  menuList: { base: "space-y-1 px-2" },

  menuItem: {
    base:
      "relative flex items-center gap-3 py-3 rounded-2xl font-medium transition-all duration-200",
    active: "text-teal-600 bg-teal-50 shadow-[0_2px_8px_rgba(20,184,166,0.12)]",
    inactive: "text-slate-600 hover:text-teal-700 hover:bg-slate-100/80",
    collapsed: "justify-center px-0 mx-2",
    expanded: "px-4",
  },

  menuIcon: {
    active: "text-teal-600",
    inactive: "text-slate-400",
  },

  activeIndicator:
    "absolute right-4 w-2 h-2 bg-teal-400 rounded-full " +
    "shadow-[0_0_6px_rgba(20,184,166,0.60)] animate-pulse",

  // ── Toggle Button ─────────────────────────────────────────
  toggleButton: {
    base:
      "absolute -right-3 top-12 z-20 w-6 h-6 bg-white border border-slate-200 rounded-full " +
      "flex items-center justify-center text-slate-400 " +
      "hover:text-teal-600 hover:border-teal-400 hover:bg-teal-50 " +
      "transition-all duration-200 shadow-[0_2px_8px_rgba(15,23,42,0.10)]",
  },

  // ── Footer ────────────────────────────────────────────────
  footerContainer: {
    base: "border-t border-slate-100 p-4",
    collapsed: "px-3",
    expanded: "px-6",
  },

  footerLink: {
    base:
      "flex items-center gap-3 py-2 rounded-2xl font-medium text-slate-600 " +
      "hover:text-teal-700 hover:bg-slate-100/80 transition-all duration-200",
    collapsed: "justify-center",
  },

  logoutButton: {
    base:
      "flex items-center gap-3 py-2 rounded-2xl font-medium text-slate-600 " +
      "hover:text-red-500 hover:bg-red-50 w-full mt-1 transition-all duration-200",
    collapsed: "justify-center",
  },

  // ── Mobile ────────────────────────────────────────────────
  mobileOverlay: "fixed inset-0 z-40 lg:hidden",
  mobileBackdrop:
    "absolute inset-0 bg-slate-900/30 backdrop-blur-md",

  mobileSidebar: {
    base:
      "absolute left-0 top-0 bottom-0 w-4/5 max-w-sm " +
      "bg-white/95 backdrop-blur-xl shadow-[8px_0_40px_rgba(15,23,42,0.14)] " +
      "rounded-r-3xl overflow-hidden border-r border-slate-200/60",
  },

  mobileHeader:
    "p-6 flex justify-between items-center border-b border-slate-100",

  mobileUserContainer: "flex pt-28 items-center gap-3",
  mobileUserMeta: "space-y-0.5",
  mobileUserName: "text-lg font-bold text-slate-800",
  mobileUserEmail: "text-sm text-slate-500",

  mobileCloseButton:
    "p-2 rounded-xl hover:bg-slate-100 transition-all duration-200",
  scrollArea: "flex-1 overflow-y-auto py-4 custom-scrollbar",
  footerIcon: "text-slate-400",
  mobileHeaderShell: "relative px-4 pt-4 pb-2 border-b border-slate-100",
  mobileCloseFloating:
    "absolute top-4 right-4 p-3 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all z-50",
  mobileCloseIcon: "text-slate-600",

  mobileMenuList: "space-y-1",

  mobileMenuItem: {
    base: "flex items-center gap-4 px-6 py-4 font-medium transition-all duration-150",
    active: "text-teal-600 bg-teal-50",
    inactive: "text-slate-600 hover:bg-slate-50",
  },

  mobileFooter: "border-t border-slate-100 p-6",

  mobileFooterLink:
    "flex items-center gap-4 py-2 font-medium text-slate-600 hover:text-teal-700 transition-colors",

  mobileLogoutButton:
    "flex items-center gap-4 py-2 font-medium text-slate-600 hover:text-red-500 w-full transition-colors",

  mobileMenuButton:
    "lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 " +
    "bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-2xl " +
    "flex items-center justify-center " +
    "shadow-[0_8px_24px_rgba(20,184,166,0.44)] hover:shadow-[0_10px_28px_rgba(20,184,166,0.54)] " +
    "transition-all duration-200 hover:-translate-y-0.5",
};


// ╔══════════════════════════════════════════════════════════╗
//  UTILITIES
// ╚══════════════════════════════════════════════════════════╝

/** Merge Tailwind class strings safely */
export const cn = (...classes) => classes.filter(Boolean).join(" ");


// ╔══════════════════════════════════════════════════════════╗
//  MAIN LAYOUT / ROOT STYLES
// ╚══════════════════════════════════════════════════════════╝
export const styles = {

  // ── Layout ────────────────────────────────────────────────
  layout: {
    root:
      "min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/20 to-cyan-50/20",

    mainContainer: (sidebarCollapsed) =>
      `p-4 pt-6 transition-all duration-300 ${
        sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
      }`,
  },

  // ── Header ────────────────────────────────────────────────
  header: {
    container:
      "flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4",
    title: "text-2xl font-bold text-slate-800 tracking-tight",
    subtitle: "text-slate-500 font-medium text-sm",
  },

  // ── Stat Cards ────────────────────────────────────────────
  statCards: {
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6",

    card:
      "bg-white/80 backdrop-blur-xl p-5 rounded-3xl " +
      "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
      "border border-slate-200/60 hover:shadow-[0_8px_32px_rgba(15,23,42,0.10)] " +
      "transition-all duration-300 hover:-translate-y-0.5",

    cardHeader: "flex justify-between items-start",
    cardTitle: "text-xs font-semibold uppercase tracking-wider text-slate-500",
    cardValue: "text-2xl font-bold text-slate-800 mt-1 tracking-tight",

    iconContainer: (color) =>
      `${statToneClasses[color]?.bg || statToneClasses.teal.bg} p-2.5 rounded-2xl shadow-[0_2px_6px_rgba(15,23,42,0.08)]`,

    icon: (color) =>
      `w-5 h-5 ${statToneClasses[color]?.text || statToneClasses.teal.text}`,

    cardFooter: "text-xs text-slate-400 mt-3 font-medium",
  },

  // ── Grid ──────────────────────────────────────────────────
  grid: {
    main: "grid grid-cols-1 lg:grid-cols-3 gap-6",
    leftColumn: "lg:col-span-2 space-y-6",
    rightColumn: "lg:col-span-1 lg:-mx-3 space-y-6",
  },

  // ── Cards ─────────────────────────────────────────────────
  cards: {
    base:
      "bg-white/80 backdrop-blur-xl rounded-3xl p-6 " +
      "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
      "border border-slate-200/60",

    header: "flex justify-between items-center mb-6",

    title:
      "text-xl font-bold text-slate-800 flex items-center gap-3 tracking-tight",

    titleIcon: "w-6 h-6",
  },

  // ── Recent Transactions Card ──────────────────────────────
  transactions: {
    cardHeader: "flex justify-between items-center mb-4",

    cardTitle:
      "text-md md:text-xl lg:text-xl xl:text-xl font-bold text-slate-800 flex items-center gap-3 tracking-tight",

    refreshButton:
      "p-2 rounded-xl hover:bg-slate-100 transition-all duration-200 hover:rotate-180",

    refreshIcon: (loading) =>
      `w-5 h-5 text-slate-500 transition-transform duration-500 ${loading ? "animate-spin" : ""}`,

    dataStackingInfo:
      "flex items-center gap-2 text-xs text-slate-500 mb-4 " +
      "bg-blue-50 border border-blue-100/60 p-2.5 rounded-2xl font-medium",

    dataStackingIcon: "w-4 h-4 text-blue-500",
    titleIcon: "w-5 h-5 text-purple-500",
    itemLead: "flex items-center gap-1 md:gap-4 lg:gap-3",
    metaCategory: "ml-2 capitalize",
    toggleIcon: "w-5 h-5",

    listContainer:
      "space-y-4 max-h-[500px] -mx-5 overflow-y-auto pr-2 " +
      "scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent",

    transactionItem:
      "flex items-center lg:flex-col xl:flex-row md:flex-row justify-between p-1 -mx-0 lg:p-4 md:p-4 " +
      "hover:bg-slate-50/80 rounded-2xl transition-all duration-200 border border-slate-100/80 " +
      "hover:shadow-[0_2px_8px_rgba(15,23,42,0.06)] hover:-translate-y-0.5",

    iconWrapper: (type) =>
      type === "income"
        ? "bg-teal-100 text-teal-600 p-2.5 rounded-xl shadow-[0_2px_6px_rgba(20,184,166,0.18)]"
        : "bg-orange-100 text-orange-600 p-2.5 rounded-xl shadow-[0_2px_6px_rgba(249,115,22,0.18)]",

    icon: "w-4 h-4",

    details: "min-w-0",

    description:
      "font-semibold text-slate-800 truncate max-w-[120px] text-sm tracking-tight",

    meta: "text-xs text-slate-400 mt-0.5 font-medium",

    amount: (type) =>
      `font-bold text-sm ${type === "income" ? "text-teal-600" : "text-orange-600"}`,

    emptyState: "text-center py-10",

    emptyIconContainer:
      "w-16 h-16 mx-auto mb-4 rounded-2xl " +
      "bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-100/60 " +
      "flex items-center justify-center shadow-[0_4px_16px_rgba(139,92,246,0.12)]",

    emptyIcon: "w-8 h-8 text-purple-400",
    emptyText: "text-slate-600 font-semibold text-sm",

    viewAllContainer: "pt-4 border-t border-slate-100",

    viewAllButton:
      "w-full flex items-center justify-center gap-2 py-3 text-teal-600 font-semibold text-sm " +
      "hover:bg-teal-50 rounded-2xl transition-all duration-200 tracking-wide " +
      "hover:shadow-[0_2px_8px_rgba(20,184,166,0.14)]",
  },

  // ── Spending by Category ──────────────────────────────────
  categories: {
    title:
      "text-lg md:text-xl lg:text-xl xl:text-xl font-bold text-slate-800 mb-6 flex items-center gap-3 tracking-tight",

    titleIcon: "w-6 h-6 text-cyan-500",
    rowLead: "flex items-center gap-3",

    list: "space-y-4",

    categoryItem:
      "flex items-center md:text-lg lg:text-sm xl:text-lg justify-between " +
      "p-2 rounded-xl hover:bg-slate-50/80 transition-all duration-150",

    categoryIconContainer:
      "bg-slate-100 p-2.5 rounded-xl shadow-[0_1px_4px_rgba(15,23,42,0.06)]",

    categoryIcon: "w-4 h-4 text-slate-600",
    categoryName: "font-semibold text-slate-700 text-sm",
    categoryAmount: "font-bold text-slate-800 text-sm",

    summaryContainer: "mt-6 pt-6 border-t border-slate-100",
    summaryGrid: "grid grid-cols-2 gap-4",

    summaryIncomeCard:
      "bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-4 " +
      "border border-teal-100/60 shadow-[0_2px_8px_rgba(20,184,166,0.10)]",

    summaryExpenseCard:
      "bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-4 " +
      "border border-orange-100/60 shadow-[0_2px_8px_rgba(249,115,22,0.10)]",

    summaryTitle: "text-xs font-semibold uppercase tracking-wider text-slate-500",
    summaryValue: "text-sm font-bold text-slate-800 mt-0.5",
  },

  // ── Color Helpers ─────────────────────────────────────────
  colors: {
    transaction: {
      text: (type) => type === "income" ? "text-teal-600 font-bold" : "text-orange-600 font-bold",
      bg: (type) =>
        type === "income"
          ? "bg-teal-100 text-teal-600"
          : "bg-orange-100 text-orange-600",
    },
    expenseChange: (change) =>
      change > 0 ? "text-orange-500 font-semibold" : "text-emerald-500 font-semibold",
  },
};


// ============================================================
//  dummyStyles.js  —  NEXT PART (Premium Continuation)
//  Paste this after the existing second file content
//  Design Language: "Liquid Glass" — soft depth, warm neutrals,
//  luminous teal accents, refined micro-contrast, living surfaces
// ============================================================


// ╔══════════════════════════════════════════════════════════╗
//  FINANCIAL CARD STYLES
//  Used by FinancialCard / SummaryCard components across
//  Dashboard, Income, Expense pages
// ╚══════════════════════════════════════════════════════════╝
export const financialCardStyles = {

  // ── Base Card ─────────────────────────────────────────────
  card:
    "relative bg-white/80 backdrop-blur-xl rounded-3xl p-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 overflow-hidden " +
    "hover:shadow-[0_10px_36px_rgba(15,23,42,0.11),0_2px_8px_rgba(15,23,42,0.06)] " +
    "hover:-translate-y-0.5 transition-all duration-300 group",

  // ── Decorative Glow Orb (pseudo-element via inline class combos) ──
  cardGlow: (color) =>
    `absolute -top-6 -right-6 w-32 h-32 rounded-full blur-2xl opacity-30 pointer-events-none ` +
    `bg-${color}-300`,

  // ── Card Header ───────────────────────────────────────────
  cardHeader: "flex items-start justify-between mb-4",

  cardTitleGroup: "flex flex-col gap-0.5",

  cardLabel:
    "text-xs font-semibold uppercase tracking-widest text-slate-400",

  cardValue:
    "text-2xl font-bold text-slate-800 tracking-tight mt-1",

  cardSubValue:
    "text-sm text-slate-500 font-medium mt-0.5",

  // ── Icon Wrapper ──────────────────────────────────────────
  iconWrapper: (gradientFrom, gradientTo, shadow) =>
    `p-3 rounded-2xl bg-gradient-to-br ${gradientFrom} ${gradientTo} ` +
    `shadow-[${shadow}] group-hover:scale-110 transition-transform duration-300`,

  // Preset icon variants
  iconTeal:
    "p-3 rounded-2xl bg-gradient-to-br from-teal-100 to-cyan-100 " +
    "shadow-[0_4px_12px_rgba(20,184,166,0.22)] group-hover:scale-110 transition-transform duration-300",

  iconEmerald:
    "p-3 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 " +
    "shadow-[0_4px_12px_rgba(16,185,129,0.22)] group-hover:scale-110 transition-transform duration-300",

  iconOrange:
    "p-3 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 " +
    "shadow-[0_4px_12px_rgba(249,115,22,0.22)] group-hover:scale-110 transition-transform duration-300",

  iconBlue:
    "p-3 rounded-2xl bg-gradient-to-br from-blue-100 to-sky-100 " +
    "shadow-[0_4px_12px_rgba(59,130,246,0.22)] group-hover:scale-110 transition-transform duration-300",

  iconPurple:
    "p-3 rounded-2xl bg-gradient-to-br from-purple-100 to-violet-100 " +
    "shadow-[0_4px_12px_rgba(139,92,246,0.22)] group-hover:scale-110 transition-transform duration-300",

  // ── Trend Badge ───────────────────────────────────────────
  trendBadge: (isPositive) =>
    `inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold tracking-wide ` +
    `${isPositive
      ? "bg-emerald-50 text-emerald-600 border border-emerald-200/60"
      : "bg-red-50 text-red-500 border border-red-200/60"
    }`,

  trendIcon: (isPositive) =>
    `w-3 h-3 ${isPositive ? "rotate-0" : "rotate-180"}`,

  // ── Card Footer ───────────────────────────────────────────
  cardFooter:
    "mt-4 pt-3 border-t border-slate-100 flex items-center justify-between",

  cardFooterText:
    "text-xs text-slate-400 font-medium",

  // ── Border Left Accent ────────────────────────────────────
  borderAccentTeal: "border-l-[3px] border-teal-400 pl-4",
  borderAccentEmerald: "border-l-[3px] border-emerald-400 pl-4",
  borderAccentOrange: "border-l-[3px] border-orange-400 pl-4",
  borderAccentBlue: "border-l-[3px] border-blue-400 pl-4",
  borderAccentPurple: "border-l-[3px] border-purple-400 pl-4",

  // ── Progress Bar (for budget/savings cards) ───────────────
  progressTrack:
    "w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-3",

  progressFill: (color) =>
    `h-full rounded-full bg-gradient-to-r ${color} transition-all duration-500`,

  progressFillTeal:
    "h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 " +
    "shadow-[0_0_8px_rgba(20,184,166,0.40)] transition-all duration-700",

  progressFillOrange:
    "h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400 " +
    "shadow-[0_0_8px_rgba(249,115,22,0.40)] transition-all duration-700",

  progressFillEmerald:
    "h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 " +
    "shadow-[0_0_8px_rgba(16,185,129,0.40)] transition-all duration-700",
};


// ╔══════════════════════════════════════════════════════════╗
//  GAUGE / RADIAL PROGRESS STYLES
//  Used by GaugeCard / BudgetGauge components on Dashboard
// ╚══════════════════════════════════════════════════════════╝
export const gaugeCardStyles = {

  // ── Outer Card ────────────────────────────────────────────
  card:
    "relative bg-white/80 backdrop-blur-xl rounded-3xl p-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 overflow-hidden " +
    "hover:shadow-[0_10px_36px_rgba(15,23,42,0.11)] hover:-translate-y-0.5 " +
    "transition-all duration-300",

  // ── Gauge SVG Container ───────────────────────────────────
  gaugeWrapper: "flex items-center justify-center my-3",

  // ── Center Label inside gauge ─────────────────────────────
  gaugeCenterContainer: "absolute inset-0 flex flex-col items-center justify-center",
  gaugeCenterValue: "text-2xl font-bold text-slate-800 tracking-tight",
  gaugeCenterLabel: "text-xs text-slate-400 font-medium mt-0.5",

  // ── Card Title ────────────────────────────────────────────
  gaugeTitle: "text-sm font-bold text-slate-700 text-center mb-1 tracking-tight",
  gaugeSubtitle: "text-xs text-slate-400 text-center font-medium",

  // ── Gauge Footer Stats ────────────────────────────────────
  gaugeFooter: "flex justify-between items-center mt-3 pt-3 border-t border-slate-100",
  gaugeStatLabel: "text-xs text-slate-400 font-medium",
  gaugeStatValue: "text-sm font-bold text-slate-700",

  // ── Color Variants for SVG stroke ────────────────────────
  strokeTeal: "#14b8a6",
  strokeEmerald: "#10b981",
  strokeOrange: "#f97316",
  strokeBlue: "#3b82f6",
  strokePurple: "#8b5cf6",
  strokeTrack: "#e2e8f0",
};


// ╔══════════════════════════════════════════════════════════╗
//  SAVINGS PAGE STYLES
//  (Mirrors income/expense structure with savings palette)
// ╚══════════════════════════════════════════════════════════╝
export const savingsStyles = {

  // ── Layout ──────────────────────────────────────────────
  wrapper:
    "space-y-4 md:space-y-6 px-3 pb-3 pt-0 md:px-4 md:pb-4 md:pt-0 max-w-7xl mx-auto",

  headerContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-4 -mx-7 lg:-mx-7 overflow-x-hidden md:p-6 mb-6 md:mb-8 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden " +
    "before:absolute before:top-0 before:right-0 before:w-52 before:h-52 " +
    "before:bg-gradient-to-bl before:from-cyan-100/50 before:to-transparent " +
    "before:rounded-full before:translate-x-16 before:-translate-y-16 before:pointer-events-none",

  header:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-10",

  headerTitle:
    "text-xl md:text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight",

  headerSubtitle:
    "text-slate-500 mt-1 text-sm md:text-base font-medium",

  addButton:
    "flex items-center gap-2 " +
    "bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 " +
    "text-white px-3 py-2 md:px-5 md:py-3 rounded-2xl transition-all duration-300 " +
    "shadow-[0_4px_14px_rgba(6,182,212,0.38)] hover:shadow-[0_6px_20px_rgba(6,182,212,0.48)] " +
    "font-semibold text-sm md:text-base tracking-wide " +
    "hover:-translate-y-0.5 active:translate-y-0",

  // ── Summary Cards ────────────────────────────────────────
  summaryGrid:
    "grid grid-cols-1 -mx-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5",

  // ── Chart Container ───────────────────────────────────────
  chartContainer:
    "hidden md:block -mx-7 bg-white/80 backdrop-blur-xl rounded-3xl p-6 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  chartTitle:
    "text-lg md:text-xl font-bold text-slate-800 mb-4 md:mb-5 flex items-center gap-2 md:gap-3 tracking-tight",

  chartHeaderContainer:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",

  chartHeight: "h-64 md:h-80",

  // ── Goal Cards Grid ───────────────────────────────────────
  goalGrid:
    "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-6",

  goalCard:
    "relative bg-white/80 backdrop-blur-xl rounded-3xl p-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 overflow-hidden " +
    "hover:shadow-[0_8px_32px_rgba(15,23,42,0.10)] hover:-translate-y-0.5 " +
    "transition-all duration-300",

  goalCardTitle:
    "text-sm font-bold text-slate-800 truncate tracking-tight",

  goalCardTarget:
    "text-xs text-slate-400 font-medium mt-0.5",

  goalCardAmount:
    "text-xl font-bold text-slate-800 mt-2 tracking-tight",

  goalProgressTrack:
    "w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mt-3",

  goalProgressFill:
    "h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-500 " +
    "shadow-[0_0_8px_rgba(6,182,212,0.40)] transition-all duration-700",

  goalProgressLabel:
    "flex justify-between items-center mt-2",

  goalProgressPercent:
    "text-xs font-bold text-teal-600",

  goalProgressRemaining:
    "text-xs text-slate-400 font-medium",

  // ── Transaction List ─────────────────────────────────────
  listContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl -mx-7 md:rounded-3xl p-4 md:p-6 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden",

  sectionTitle:
    "text-lg md:text-xl font-bold text-slate-800 mb-4 md:mb-5 flex items-center gap-2 md:gap-3 tracking-tight",

  transactionList: "space-y-3 -mx-3 lg:-mx-0 md:-mx-0",

  viewAllButton:
    "mt-4 w-full text-center py-3 text-cyan-600 font-semibold text-sm " +
    "hover:bg-cyan-50 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 " +
    "hover:shadow-[0_2px_8px_rgba(6,182,212,0.14)] tracking-wide",

  // ── Empty State ───────────────────────────────────────────
  emptyStateContainer: "text-center py-6 md:py-10",

  emptyStateIcon:
    "w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 rounded-2xl " +
    "bg-gradient-to-br from-cyan-50 to-teal-50 border border-cyan-100/60 " +
    "flex items-center justify-center shadow-[0_4px_16px_rgba(6,182,212,0.12)]",

  emptyStateText: "text-slate-600 font-semibold text-sm md:text-base",
  emptyStateSubtext: "text-xs md:text-sm text-slate-400 mt-1 md:mt-2 font-medium",

  emptyStateButton:
    "mt-3 md:mt-4 flex items-center gap-2 " +
    "bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 " +
    "text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl md:rounded-2xl transition-all " +
    "shadow-[0_4px_14px_rgba(6,182,212,0.38)] hover:shadow-[0_6px_20px_rgba(6,182,212,0.48)] " +
    "mx-auto text-sm md:text-base font-semibold hover:-translate-y-0.5",

  // ── Icon Colors ───────────────────────────────────────────
  iconCyan:
    "p-2.5 bg-gradient-to-br from-cyan-100 to-teal-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(6,182,212,0.20)]",

  iconTeal:
    "p-2.5 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(20,184,166,0.20)]",

  iconSky:
    "p-2.5 bg-gradient-to-br from-sky-100 to-blue-100 rounded-xl " +
    "shadow-[0_2px_6px_rgba(56,189,248,0.20)]",

  textCyan: "text-cyan-600 font-semibold",
  textTeal: "text-teal-600 font-semibold",
  textSky: "text-sky-600 font-semibold",

  borderCyan: "border-l-4 border-cyan-400",
  borderTeal: "border-l-4 border-teal-400",
  borderSky: "border-l-4 border-sky-400",

  // ── Tooltip ───────────────────────────────────────────────
  tooltipContent: {
    backgroundColor: "rgba(255,255,255,0.97)",
    border: "1px solid rgba(203,213,225,0.60)",
    borderRadius: "1rem",
    boxShadow: "0 8px 24px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.06)",
    padding: "12px 16px",
    backdropFilter: "blur(12px)",
  },

  // ── Filter / Export ───────────────────────────────────────
  filterContainer: "flex flex-col sm:flex-row gap-2 md:gap-3 w-full sm:w-auto",

  filterSelect:
    "appearance-none bg-white/90 border border-slate-200/70 rounded-xl pl-3 pr-8 py-2 text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 " +
    "text-slate-700 font-medium transition-all duration-200 w-full " +
    "shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  exportButton:
    "flex items-center justify-center gap-1.5 bg-white/90 border border-slate-200/70 " +
    "hover:bg-slate-50 text-slate-600 px-3 py-2 rounded-xl transition-all text-sm " +
    "hover:shadow-[0_2px_8px_rgba(15,23,42,0.10)] w-full sm:w-auto font-medium",

  filterIcon:
    "absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 text-slate-400 pointer-events-none",

  timeFrameContainer:
    "flex px-10 -mx-14 justify-center lg:-mx-0 md:-mx-0 lg:justify-end md:justify-end mt-4",
};


// ╔══════════════════════════════════════════════════════════╗
//  BUDGET PAGE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const budgetStyles = {

  // ── Layout ───────────────────────────────────────────────
  wrapper:
    "space-y-4 md:space-y-6 px-3 pb-3 pt-0 md:px-4 md:pb-4 md:pt-0 max-w-7xl mx-auto",

  // ── Header ───────────────────────────────────────────────
  headerContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-4 -mx-7 lg:-mx-7 overflow-x-hidden md:p-6 mb-6 md:mb-8 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden " +
    "before:absolute before:top-0 before:right-0 before:w-52 before:h-52 " +
    "before:bg-gradient-to-bl before:from-violet-100/40 before:to-transparent " +
    "before:rounded-full before:translate-x-16 before:-translate-y-16 before:pointer-events-none",

  header:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-10",

  headerTitle:
    "text-xl md:text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight",

  headerSubtitle:
    "text-slate-500 mt-1 text-sm md:text-base font-medium",

  addButton:
    "flex items-center gap-2 " +
    "bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-400 hover:to-purple-400 " +
    "text-white px-3 py-2 md:px-5 md:py-3 rounded-2xl transition-all duration-300 " +
    "shadow-[0_4px_14px_rgba(139,92,246,0.38)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.48)] " +
    "font-semibold text-sm md:text-base tracking-wide " +
    "hover:-translate-y-0.5 active:translate-y-0",

  // ── Budget Category Cards ─────────────────────────────────
  budgetGrid:
    "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-6",

  budgetCard:
    "relative bg-white/80 backdrop-blur-xl rounded-3xl p-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 overflow-hidden " +
    "hover:shadow-[0_8px_32px_rgba(15,23,42,0.10)] hover:-translate-y-0.5 " +
    "transition-all duration-300 group",

  budgetCardHeader:
    "flex items-start justify-between mb-3",

  budgetCardIcon:
    "p-2.5 rounded-2xl transition-transform duration-300 group-hover:scale-110",

  budgetCardTitle:
    "text-sm font-bold text-slate-800 tracking-tight",

  budgetCardCategory:
    "text-xs text-slate-400 font-medium mt-0.5",

  budgetAmounts:
    "flex items-baseline gap-1.5 mt-3",

  budgetSpent:
    "text-xl font-bold text-slate-800 tracking-tight",

  budgetOf:
    "text-sm text-slate-400 font-medium",

  budgetTotal:
    "text-sm font-bold text-slate-600",

  // ── Progress ──────────────────────────────────────────────
  budgetProgressTrack:
    "w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mt-3",

  budgetProgressSafe:
    "h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 " +
    "shadow-[0_0_8px_rgba(16,185,129,0.40)] transition-all duration-700",

  budgetProgressWarning:
    "h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 " +
    "shadow-[0_0_8px_rgba(251,191,36,0.40)] transition-all duration-700",

  budgetProgressDanger:
    "h-full rounded-full bg-gradient-to-r from-orange-500 to-red-500 " +
    "shadow-[0_0_8px_rgba(239,68,68,0.40)] transition-all duration-700",

  budgetProgressFooter:
    "flex justify-between items-center mt-2",

  budgetRemaining: (pct) =>
    `text-xs font-bold ${
      pct < 10 ? "text-red-500" : pct < 30 ? "text-amber-500" : "text-emerald-600"
    }`,

  budgetPct: (pct) =>
    `text-xs font-semibold ${
      pct > 90 ? "text-red-500" : pct > 70 ? "text-amber-500" : "text-slate-400"
    }`,

  // ── Overview Card ─────────────────────────────────────────
  overviewCard:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-5 -mx-7 lg:-mx-0 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 mb-6",

  overviewTitle:
    "text-lg md:text-xl font-bold text-slate-800 mb-4 flex items-center gap-2 tracking-tight",

  overviewGrid:
    "grid grid-cols-3 gap-4",

  overviewStat:
    "text-center p-3 rounded-2xl bg-slate-50/80 border border-slate-100",

  overviewStatValue:
    "text-lg font-bold text-slate-800 tracking-tight",

  overviewStatLabel:
    "text-xs text-slate-400 font-medium mt-0.5",

  // ── Empty State ───────────────────────────────────────────
  emptyStateContainer: "text-center py-10",

  emptyStateIcon:
    "w-16 h-16 mx-auto mb-4 rounded-2xl " +
    "bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-100/60 " +
    "flex items-center justify-center shadow-[0_4px_16px_rgba(139,92,246,0.12)]",

  emptyStateText: "text-slate-600 font-semibold",
  emptyStateSubtext: "text-sm text-slate-400 mt-2 font-medium",
};


// ╔══════════════════════════════════════════════════════════╗
//  REPORTS / ANALYTICS PAGE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const reportsStyles = {

  // ── Layout ───────────────────────────────────────────────
  wrapper:
    "space-y-5 px-3 pb-3 pt-0 md:px-4 md:pb-4 md:pt-0 max-w-7xl mx-auto",

  // ── Header ───────────────────────────────────────────────
  headerContainer:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-4 -mx-7 lg:-mx-7 overflow-x-hidden md:p-6 mb-6 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 relative overflow-hidden " +
    "before:absolute before:top-0 before:right-0 before:w-56 before:h-56 " +
    "before:bg-gradient-to-bl before:from-blue-100/40 before:to-transparent " +
    "before:rounded-full before:translate-x-16 before:-translate-y-16 before:pointer-events-none",

  header:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10",

  headerTitle:
    "text-xl md:text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight",

  headerSubtitle: "text-slate-500 mt-1 text-sm font-medium",

  exportButton:
    "flex items-center gap-2 bg-white/90 border border-slate-200/70 " +
    "hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-2xl transition-all text-sm " +
    "hover:shadow-[0_2px_10px_rgba(15,23,42,0.10)] font-semibold",

  // ── Date Range Picker Row ─────────────────────────────────
  dateRangeRow:
    "flex flex-wrap gap-3 items-center mt-4",

  dateRangeLabel:
    "text-xs font-semibold uppercase tracking-widest text-slate-400",

  dateRangeInput:
    "bg-white/90 border border-slate-200/70 rounded-xl px-3 py-2 text-sm font-medium " +
    "text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400 " +
    "transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  dateRangeSeparator:
    "text-slate-300 font-medium",

  applyButton:
    "bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-4 py-2 rounded-xl " +
    "text-sm font-semibold shadow-[0_4px_12px_rgba(20,184,166,0.30)] " +
    "hover:shadow-[0_6px_18px_rgba(20,184,166,0.40)] hover:-translate-y-0.5 " +
    "transition-all duration-200",

  // ── Chart Cards ───────────────────────────────────────────
  chartGrid:
    "grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6",

  chartCard:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  chartCardHeader:
    "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5",

  chartCardTitle:
    "text-base md:text-lg font-bold text-slate-800 flex items-center gap-2 tracking-tight",

  chartCardSubtitle:
    "text-xs text-slate-400 font-medium",

  chartHeight: "h-64 md:h-72",

  // ── Full-width Chart ──────────────────────────────────────
  fullChartCard:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-5 mb-6 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  fullChartHeight: "h-72 md:h-96",

  // ── Stats Summary Row ─────────────────────────────────────
  statsRow:
    "grid grid-cols-2 md:grid-cols-4 gap-4 mb-6",

  statBox:
    "bg-white/80 backdrop-blur-xl rounded-2xl p-4 " +
    "shadow-[0_2px_12px_rgba(15,23,42,0.06),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 hover:shadow-[0_4px_20px_rgba(15,23,42,0.09)] " +
    "transition-all duration-200",

  statBoxLabel:
    "text-xs font-semibold uppercase tracking-widest text-slate-400",

  statBoxValue:
    "text-xl md:text-2xl font-bold text-slate-800 mt-1 tracking-tight",

  statBoxChange: (isPositive) =>
    `text-xs font-bold mt-1 flex items-center gap-0.5 ` +
    `${isPositive ? "text-emerald-500" : "text-red-500"}`,

  // ── Category Breakdown Table ──────────────────────────────
  breakdownCard:
    "bg-white/80 backdrop-blur-xl rounded-3xl p-5 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60",

  breakdownTitle:
    "text-base md:text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 tracking-tight",

  breakdownTable:
    "w-full",

  breakdownThead:
    "border-b border-slate-100",

  breakdownTh:
    "pb-2 text-xs font-semibold uppercase tracking-widest text-slate-400 text-left",

  breakdownThRight:
    "pb-2 text-xs font-semibold uppercase tracking-widest text-slate-400 text-right",

  breakdownRow:
    "border-b border-slate-50 hover:bg-slate-50/60 transition-colors duration-150",

  breakdownTd:
    "py-3 text-sm font-medium text-slate-700",

  breakdownTdRight:
    "py-3 text-sm font-semibold text-slate-800 text-right",

  breakdownAmount: (type) =>
    `py-3 text-sm font-bold text-right ${
      type === "income" ? "text-emerald-600" : "text-orange-600"
    }`,

  // ── Tooltip ───────────────────────────────────────────────
  tooltipContent: {
    backgroundColor: "rgba(255,255,255,0.97)",
    border: "1px solid rgba(203,213,225,0.60)",
    borderRadius: "1rem",
    boxShadow: "0 8px 24px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.06)",
    padding: "12px 16px",
    backdropFilter: "blur(12px)",
  },
};


// ╔══════════════════════════════════════════════════════════╗
//  NOTIFICATION / TOAST STYLES
// ╚══════════════════════════════════════════════════════════╝
export const toastStyles = {

  // ── Toast Container ───────────────────────────────────────
  container:
    "fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none",

  // ── Base Toast ────────────────────────────────────────────
  toast:
    "flex items-start gap-3 pointer-events-auto " +
    "bg-white/95 backdrop-blur-xl rounded-2xl p-4 " +
    "shadow-[0_8px_28px_rgba(15,23,42,0.14),0_2px_8px_rgba(15,23,42,0.08)] " +
    "border border-slate-200/60 min-w-[280px] max-w-sm " +
    "animate-[slideInRight_0.3s_ease-out]",

  // ── Variant Toasts ────────────────────────────────────────
  toastSuccess:
    "flex items-start gap-3 pointer-events-auto " +
    "bg-white/95 backdrop-blur-xl rounded-2xl p-4 " +
    "shadow-[0_8px_28px_rgba(16,185,129,0.14),0_2px_8px_rgba(16,185,129,0.08)] " +
    "border border-emerald-200/60 min-w-[280px] max-w-sm border-l-4 border-l-emerald-400",

  toastError:
    "flex items-start gap-3 pointer-events-auto " +
    "bg-white/95 backdrop-blur-xl rounded-2xl p-4 " +
    "shadow-[0_8px_28px_rgba(239,68,68,0.14),0_2px_8px_rgba(239,68,68,0.08)] " +
    "border border-red-200/60 min-w-[280px] max-w-sm border-l-4 border-l-red-400",

  toastWarning:
    "flex items-start gap-3 pointer-events-auto " +
    "bg-white/95 backdrop-blur-xl rounded-2xl p-4 " +
    "shadow-[0_8px_28px_rgba(245,158,11,0.14),0_2px_8px_rgba(245,158,11,0.08)] " +
    "border border-amber-200/60 min-w-[280px] max-w-sm border-l-4 border-l-amber-400",

  toastInfo:
    "flex items-start gap-3 pointer-events-auto " +
    "bg-white/95 backdrop-blur-xl rounded-2xl p-4 " +
    "shadow-[0_8px_28px_rgba(59,130,246,0.14),0_2px_8px_rgba(59,130,246,0.08)] " +
    "border border-blue-200/60 min-w-[280px] max-w-sm border-l-4 border-l-blue-400",

  // ── Icon Containers ───────────────────────────────────────
  iconSuccess:
    "w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0 " +
    "shadow-[0_2px_6px_rgba(16,185,129,0.20)]",

  iconError:
    "w-8 h-8 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0 " +
    "shadow-[0_2px_6px_rgba(239,68,68,0.20)]",

  iconWarning:
    "w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0 " +
    "shadow-[0_2px_6px_rgba(245,158,11,0.20)]",

  iconInfo:
    "w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 " +
    "shadow-[0_2px_6px_rgba(59,130,246,0.20)]",

  // ── Content ───────────────────────────────────────────────
  toastTitle:
    "text-sm font-bold text-slate-800 tracking-tight",

  toastMessage:
    "text-xs text-slate-500 font-medium mt-0.5 leading-relaxed",

  // ── Close Button ──────────────────────────────────────────
  closeButton:
    "ml-auto flex-shrink-0 w-6 h-6 rounded-lg hover:bg-slate-100 " +
    "flex items-center justify-center text-slate-400 hover:text-slate-600 " +
    "transition-all duration-150",
};


// ╔══════════════════════════════════════════════════════════╗
//  CONFIRM / ALERT DIALOG STYLES
// ╚══════════════════════════════════════════════════════════╝
export const dialogStyles = {

  // ── Overlay ───────────────────────────────────────────────
  overlay:
    "fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-md " +
    "flex items-center justify-center p-4",

  // ── Dialog Container ──────────────────────────────────────
  dialog:
    "bg-white/95 backdrop-blur-xl rounded-3xl p-6 max-w-sm w-full " +
    "shadow-[0_20px_60px_rgba(15,23,42,0.15),0_4px_16px_rgba(15,23,42,0.08)] " +
    "border border-white/80",

  // ── Icon Area ─────────────────────────────────────────────
  iconArea: "flex justify-center mb-4",

  iconDanger:
    "w-14 h-14 rounded-2xl bg-gradient-to-br from-red-100 to-orange-100 " +
    "flex items-center justify-center " +
    "shadow-[0_4px_16px_rgba(239,68,68,0.20)]",

  iconWarning:
    "w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-100 " +
    "flex items-center justify-center " +
    "shadow-[0_4px_16px_rgba(245,158,11,0.20)]",

  iconSuccess:
    "w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 " +
    "flex items-center justify-center " +
    "shadow-[0_4px_16px_rgba(16,185,129,0.20)]",

  // ── Text ──────────────────────────────────────────────────
  dialogTitle:
    "text-lg font-bold text-slate-800 text-center tracking-tight",

  dialogMessage:
    "text-sm text-slate-500 text-center font-medium mt-2 leading-relaxed",

  // ── Actions ───────────────────────────────────────────────
  actionsRow: "flex gap-3 mt-6",

  cancelButton:
    "flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-2xl font-semibold text-sm " +
    "hover:bg-slate-50 transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  confirmDanger:
    "flex-1 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl " +
    "font-semibold text-sm shadow-[0_4px_14px_rgba(239,68,68,0.36)] " +
    "hover:shadow-[0_6px_20px_rgba(239,68,68,0.46)] hover:-translate-y-0.5 " +
    "transition-all duration-200",

  confirmPrimary:
    "flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-2xl " +
    "font-semibold text-sm shadow-[0_4px_14px_rgba(20,184,166,0.36)] " +
    "hover:shadow-[0_6px_20px_rgba(20,184,166,0.46)] hover:-translate-y-0.5 " +
    "transition-all duration-200",
};


// ╔══════════════════════════════════════════════════════════╗
//  SEARCH BAR / COMMAND PALETTE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const searchStyles = {

  // ── Search Wrapper ────────────────────────────────────────
  searchWrapper: "relative",

  searchInput:
    "w-full pl-10 pr-4 py-2.5 bg-slate-100/80 border border-slate-200/60 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400 " +
    "focus:bg-white text-slate-800 font-medium text-sm placeholder:text-slate-400 " +
    "transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.04)]",

  searchIcon:
    "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",

  clearButton:
    "absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 " +
    "hover:text-slate-600 transition-colors",

  // ── Search Results Dropdown ───────────────────────────────
  resultsDropdown:
    "absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-xl rounded-2xl " +
    "shadow-[0_12px_36px_rgba(15,23,42,0.12),0_3px_10px_rgba(15,23,42,0.06)] " +
    "border border-slate-200/60 z-50 overflow-hidden max-h-[380px] overflow-y-auto",

  resultsGroup: "p-2",

  resultsGroupLabel:
    "px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-400",

  resultItem:
    "flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100/80 " +
    "cursor-pointer transition-all duration-150 group",

  resultItemActive:
    "flex items-center gap-3 px-3 py-2.5 rounded-xl bg-teal-50 " +
    "cursor-pointer transition-all duration-150 group",

  resultIcon:
    "w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 " +
    "group-hover:bg-teal-100 transition-colors",

  resultTitle:
    "text-sm font-semibold text-slate-800 truncate",

  resultSubtitle:
    "text-xs text-slate-400 font-medium truncate mt-0.5",

  resultAmount: (type) =>
    `text-sm font-bold ml-auto flex-shrink-0 ${
      type === "income" ? "text-emerald-600" : "text-orange-600"
    }`,

  noResults:
    "px-4 py-8 text-center text-sm text-slate-400 font-medium",
};


// ╔══════════════════════════════════════════════════════════╗
//  PAGINATION STYLES
// ╚══════════════════════════════════════════════════════════╝
export const paginationStyles = {

  // ── Container ─────────────────────────────────────────────
  wrapper:
    "flex items-center justify-between pt-4 border-t border-slate-100 mt-4",

  infoText:
    "text-xs text-slate-400 font-medium",

  // ── Buttons Row ───────────────────────────────────────────
  buttonsRow: "flex items-center gap-1.5",

  pageButton: (isActive) =>
    `w-8 h-8 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center ` +
    `${isActive
      ? "bg-teal-500 text-white shadow-[0_2px_8px_rgba(20,184,166,0.36)]"
      : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
    }`,

  navButton:
    "w-8 h-8 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center " +
    "text-slate-500 hover:bg-slate-100 hover:text-slate-700 " +
    "disabled:opacity-40 disabled:cursor-not-allowed",

  ellipsis:
    "w-8 h-8 flex items-center justify-center text-xs text-slate-400 font-medium",
};


// ╔══════════════════════════════════════════════════════════╗
//  SKELETON LOADER STYLES
//  Use for loading states across all pages
// ╚══════════════════════════════════════════════════════════╝
export const skeletonStyles = {

  // ── Base Skeleton ─────────────────────────────────────────
  base:
    "bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 " +
    "bg-[length:400%_100%] animate-[shimmer_1.5s_ease-in-out_infinite] " +
    "rounded-xl",

  // ── Preset Sizes ─────────────────────────────────────────
  line:
    "h-3 bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 " +
    "bg-[length:400%_100%] animate-[shimmer_1.5s_ease-in-out_infinite] rounded-full",

  lineShort:
    "h-3 w-1/2 bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 " +
    "bg-[length:400%_100%] animate-[shimmer_1.5s_ease-in-out_infinite] rounded-full",

  circle:
    "rounded-full bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 " +
    "bg-[length:400%_100%] animate-[shimmer_1.5s_ease-in-out_infinite]",

  card:
    "bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 " +
    "bg-[length:400%_100%] animate-[shimmer_1.5s_ease-in-out_infinite] " +
    "rounded-3xl",

  // ── Skeleton Card Layout ──────────────────────────────────
  skeletonCard:
    "bg-white/80 rounded-3xl p-5 border border-slate-200/60 " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.05)]",

  skeletonRow: "flex items-center gap-3 mb-4",

  skeletonText: "flex-1 space-y-2",
};


// ╔══════════════════════════════════════════════════════════╗
//  BADGE / CHIP / TAG STYLES
// ╚══════════════════════════════════════════════════════════╝
export const badgeStyles = {

  // ── Base ──────────────────────────────────────────────────
  base:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold tracking-wide",

  // ── Semantic Variants ─────────────────────────────────────
  success:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-emerald-50 text-emerald-700 border border-emerald-200/60",

  danger:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-red-50 text-red-600 border border-red-200/60",

  warning:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-amber-50 text-amber-700 border border-amber-200/60",

  info:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-blue-50 text-blue-600 border border-blue-200/60",

  teal:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-teal-50 text-teal-700 border border-teal-200/60",

  slate:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-slate-100 text-slate-600 border border-slate-200/60",

  orange:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-orange-50 text-orange-600 border border-orange-200/60",

  purple:
    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-xs font-bold " +
    "bg-violet-50 text-violet-600 border border-violet-200/60",

  // ── Category Chip (clickable filter) ─────────────────────
  categoryChip: (isActive) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-bold cursor-pointer ` +
    `transition-all duration-200 ` +
    `${isActive
      ? "bg-teal-500 text-white shadow-[0_2px_8px_rgba(20,184,166,0.34)] scale-105"
      : "bg-white/80 text-slate-600 border border-slate-200/60 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200"
    }`,
};


// ╔══════════════════════════════════════════════════════════╗
//  FORM FIELD STYLES (shared inputs, selects, textareas)
// ╚══════════════════════════════════════════════════════════╝
export const formStyles = {

  // ── Field Wrapper ─────────────────────────────────────────
  fieldGroup: "space-y-1.5",

  label:
    "block text-xs font-bold uppercase tracking-widest text-slate-500",

  labelRequired:
    "block text-xs font-bold uppercase tracking-widest text-slate-500 after:content-['*'] after:text-red-400 after:ml-1",

  // ── Text Input ────────────────────────────────────────────
  input:
    "w-full px-4 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 focus:bg-white " +
    "text-slate-800 font-medium text-sm placeholder:text-slate-400 " +
    "transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.05)]",

  inputError:
    "w-full px-4 py-3 bg-red-50/60 border border-red-300 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-red-300/60 focus:border-red-400 " +
    "text-slate-800 font-medium text-sm placeholder:text-red-300 " +
    "transition-all duration-200",

  inputSuccess:
    "w-full px-4 py-3 bg-emerald-50/40 border border-emerald-300 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-300/60 focus:border-emerald-400 focus:bg-white " +
    "text-slate-800 font-medium text-sm " +
    "transition-all duration-200",

  // ── With Left Icon ────────────────────────────────────────
  inputWithIcon:
    "w-full pl-11 pr-4 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 focus:bg-white " +
    "text-slate-800 font-medium text-sm placeholder:text-slate-400 " +
    "transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.05)]",

  inputIconLeft:
    "absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400",

  inputIconRight:
    "absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors",

  // ── Select ────────────────────────────────────────────────
  select:
    "w-full px-4 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 focus:bg-white " +
    "text-slate-800 font-medium text-sm appearance-none " +
    "transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.05)] cursor-pointer",

  selectWrapper: "relative",

  selectChevron:
    "absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400",

  // ── Textarea ──────────────────────────────────────────────
  textarea:
    "w-full px-4 py-3 bg-slate-50/80 border border-slate-200 rounded-2xl " +
    "focus:outline-none focus:ring-2 focus:ring-teal-300/60 focus:border-teal-400 focus:bg-white " +
    "text-slate-800 font-medium text-sm placeholder:text-slate-400 resize-none " +
    "transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.05)]",

  // ── Helper / Error Text ───────────────────────────────────
  helperText:
    "text-xs text-slate-400 font-medium mt-1",

  errorText:
    "text-xs text-red-500 font-semibold mt-1 flex items-center gap-1",

  successText:
    "text-xs text-emerald-500 font-semibold mt-1 flex items-center gap-1",

  // ── Toggle / Checkbox Row ─────────────────────────────────
  toggleRow:
    "flex items-center justify-between py-3 border-b border-slate-100 last:border-0",

  toggleLabel:
    "text-sm font-semibold text-slate-700",

  toggleSub:
    "text-xs text-slate-400 font-medium mt-0.5",

  // ── Radio Group ───────────────────────────────────────────
  radioGroup: "flex flex-col gap-2",

  radioItem:
    "flex items-center gap-3 p-3 rounded-2xl border border-slate-200/60 cursor-pointer " +
    "hover:border-teal-300 hover:bg-teal-50/50 transition-all duration-200 group",

  radioItemSelected:
    "flex items-center gap-3 p-3 rounded-2xl border-2 border-teal-400 bg-teal-50/60 cursor-pointer " +
    "shadow-[0_2px_8px_rgba(20,184,166,0.14)] transition-all duration-200",

  radioLabel:
    "text-sm font-semibold text-slate-700 group-hover:text-teal-700 transition-colors",

  radioLabelSelected:
    "text-sm font-bold text-teal-700",

  // ── Submit Area ───────────────────────────────────────────
  submitRow: "flex gap-3 mt-6",

  primaryButton:
    "flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-2xl " +
    "font-semibold text-sm tracking-wide " +
    "shadow-[0_4px_14px_rgba(20,184,166,0.38)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.48)] " +
    "hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 " +
    "disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none",

  secondaryButton:
    "flex-1 border border-slate-200 text-slate-700 py-3 rounded-2xl " +
    "font-semibold text-sm tracking-wide " +
    "hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 " +
    "shadow-[0_1px_3px_rgba(15,23,42,0.06)]",

  dangerButton:
    "flex-1 bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-2xl " +
    "font-semibold text-sm tracking-wide " +
    "shadow-[0_4px_14px_rgba(239,68,68,0.36)] hover:shadow-[0_6px_20px_rgba(239,68,68,0.46)] " +
    "hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200",
};


// ╔══════════════════════════════════════════════════════════╗
//  ONBOARDING / WELCOME SCREEN STYLES
// ╚══════════════════════════════════════════════════════════╝
export const onboardingStyles = {

  // ── Page ─────────────────────────────────────────────────
  page:
    "min-h-screen flex flex-col items-center justify-center p-6 " +
    "bg-gradient-to-br from-slate-50 via-teal-50/30 to-emerald-50/40 " +
    "relative overflow-hidden " +
    "before:absolute before:top-0 before:left-0 before:w-72 before:h-72 " +
    "before:bg-teal-200/20 before:rounded-full before:blur-3xl before:pointer-events-none " +
    "after:absolute after:bottom-0 after:right-0 after:w-80 after:h-80 " +
    "after:bg-cyan-200/15 after:rounded-full after:blur-3xl after:pointer-events-none",

  // ── Card ─────────────────────────────────────────────────
  card:
    "w-full max-w-lg bg-white/80 backdrop-blur-xl rounded-3xl " +
    "shadow-[0_16px_48px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.06)] " +
    "border border-white/80 overflow-hidden relative z-10 p-8",

  // ── Step Indicator ────────────────────────────────────────
  stepsRow: "flex items-center gap-2 mb-8 justify-center",

  stepDot: (isActive, isDone) =>
    `transition-all duration-300 rounded-full flex items-center justify-center ` +
    `${isActive
      ? "w-8 h-3 bg-teal-500 shadow-[0_2px_8px_rgba(20,184,166,0.40)]"
      : isDone
        ? "w-3 h-3 bg-teal-300"
        : "w-3 h-3 bg-slate-200"
    }`,

  // ── Hero Illustration Placeholder ────────────────────────
  illustrationWrapper:
    "w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center " +
    "bg-gradient-to-br from-teal-100 to-cyan-100 " +
    "shadow-[0_8px_24px_rgba(20,184,166,0.24)]",

  // ── Text ──────────────────────────────────────────────────
  stepTitle:
    "text-2xl font-bold text-slate-800 text-center tracking-tight mb-2",

  stepSubtitle:
    "text-sm text-slate-500 text-center font-medium leading-relaxed",

  // ── Option Cards (currency, theme, etc.) ─────────────────
  optionsGrid: "grid grid-cols-2 gap-3 my-6",

  optionCard: (isSelected) =>
    `p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ` +
    `${isSelected
      ? "border-teal-400 bg-teal-50/60 shadow-[0_2px_12px_rgba(20,184,166,0.18)] scale-[1.02]"
      : "border-slate-200/70 hover:border-teal-300 hover:bg-teal-50/30"
    }`,

  optionLabel:
    "text-sm font-bold text-slate-800 mt-2 tracking-tight",

  optionSub:
    "text-xs text-slate-400 font-medium mt-0.5",

  // ── Navigation ────────────────────────────────────────────
  navRow: "flex gap-3 mt-8",

  backButton:
    "px-5 py-3 border border-slate-200 text-slate-600 rounded-2xl font-semibold text-sm " +
    "hover:bg-slate-50 transition-all duration-200",

  nextButton:
    "flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-2xl " +
    "font-semibold text-sm tracking-wide " +
    "shadow-[0_4px_14px_rgba(20,184,166,0.38)] hover:shadow-[0_6px_20px_rgba(20,184,166,0.48)] " +
    "hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2",
};


// ╔══════════════════════════════════════════════════════════╗
//  SETTINGS PAGE STYLES
// ╚══════════════════════════════════════════════════════════╝
export const settingsStyles = {

  // ── Layout ───────────────────────────────────────────────
  wrapper: "max-w-3xl mx-auto py-6 px-3 md:px-4 space-y-5",

  // ── Section Card ─────────────────────────────────────────
  sectionCard:
    "bg-white/80 backdrop-blur-xl rounded-3xl " +
    "shadow-[0_4px_24px_rgba(15,23,42,0.07),0_1px_3px_rgba(15,23,42,0.04)] " +
    "border border-slate-200/60 overflow-hidden",

  sectionHeader:
    "px-6 py-4 border-b border-slate-100 flex items-center gap-3",

  sectionIconWrapper:
    "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",

  sectionTitle:
    "text-base font-bold text-slate-800 tracking-tight",

  sectionSubtitle:
    "text-xs text-slate-400 font-medium",

  // ── Setting Row ───────────────────────────────────────────
  settingRow:
    "flex items-center justify-between px-6 py-4 border-b border-slate-50 " +
    "last:border-0 hover:bg-slate-50/50 transition-colors duration-150",

  settingLabel:
    "text-sm font-semibold text-slate-700",

  settingDescription:
    "text-xs text-slate-400 font-medium mt-0.5",

  settingAction:
    "ml-4 flex-shrink-0",

  // ── Toggle Switch ─────────────────────────────────────────
  toggleTrack: (isOn) =>
    `relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer ` +
    `transition-colors duration-200 ` +
    `${isOn
      ? "bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.40)]"
      : "bg-slate-200"
    }`,

  toggleThumb: (isOn) =>
    `absolute h-4 w-4 rounded-full bg-white transition-transform duration-200 ` +
    `shadow-[0_1px_4px_rgba(15,23,42,0.18)] ` +
    `${isOn ? "translate-x-6" : "translate-x-1"}`,

  // ── Danger Zone ───────────────────────────────────────────
  dangerZone:
    "bg-red-50/60 backdrop-blur-xl rounded-3xl p-6 " +
    "border border-red-200/60",

  dangerTitle:
    "text-base font-bold text-red-600 mb-1 flex items-center gap-2",

  dangerDescription:
    "text-sm text-red-400 font-medium mb-4",

  dangerButton:
    "bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-2xl font-semibold text-sm " +
    "shadow-[0_4px_12px_rgba(239,68,68,0.30)] hover:shadow-[0_6px_18px_rgba(239,68,68,0.40)] " +
    "transition-all duration-200 hover:-translate-y-0.5",
};


// ╔══════════════════════════════════════════════════════════╗
//  UTILITIES / HELPERS (extended)
// ╚══════════════════════════════════════════════════════════╝

/**
 * Returns premium shadow tokens by semantic name.
 * Use in inline style props when Tailwind custom values aren't available.
 */
export const shadows = {
  sm:    "0 2px 8px rgba(15,23,42,0.06), 0 1px 2px rgba(15,23,42,0.04)",
  md:    "0 4px 16px rgba(15,23,42,0.08), 0 1px 4px rgba(15,23,42,0.05)",
  lg:    "0 8px 28px rgba(15,23,42,0.10), 0 2px 8px rgba(15,23,42,0.06)",
  xl:    "0 16px 48px rgba(15,23,42,0.12), 0 4px 16px rgba(15,23,42,0.06)",
  "2xl": "0 24px 64px rgba(15,23,42,0.14), 0 6px 20px rgba(15,23,42,0.08)",
  teal:  "0 4px 14px rgba(20,184,166,0.38)",
  tealLg:"0 6px 20px rgba(20,184,166,0.50)",
  emerald:"0 4px 14px rgba(16,185,129,0.38)",
  orange: "0 4px 14px rgba(249,115,22,0.38)",
  red:    "0 4px 14px rgba(239,68,68,0.36)",
  violet: "0 4px 14px rgba(139,92,246,0.38)",
};

/**
 * Returns a Tailwind-compatible gradient string for icon containers.
 * @param {'teal'|'emerald'|'orange'|'blue'|'purple'|'cyan'|'amber'|'red'} color
 */
export const iconGradient = (color) => {
  const map = {
    teal:    "bg-gradient-to-br from-teal-100 to-cyan-100",
    emerald: "bg-gradient-to-br from-emerald-100 to-teal-100",
    orange:  "bg-gradient-to-br from-orange-100 to-amber-100",
    blue:    "bg-gradient-to-br from-blue-100 to-sky-100",
    purple:  "bg-gradient-to-br from-purple-100 to-violet-100",
    cyan:    "bg-gradient-to-br from-cyan-100 to-sky-100",
    amber:   "bg-gradient-to-br from-amber-100 to-yellow-100",
    red:     "bg-gradient-to-br from-red-100 to-orange-100",
    violet:  "bg-gradient-to-br from-violet-100 to-purple-100",
    pink:    "bg-gradient-to-br from-pink-100 to-rose-100",
  };
  return map[color] ?? map.teal;
};

/**
 * Returns text color class for transaction type.
 * @param {'income'|'expense'} type
 */
export const transactionColor = (type) =>
  type === "income" ? "text-emerald-600" : "text-orange-600";

/**
 * Returns bg+text color classes for transaction icon badge.
 * @param {'income'|'expense'} type
 */
export const transactionBadge = (type) =>
  type === "income"
    ? "bg-emerald-100 text-emerald-600"
    : "bg-orange-100 text-orange-600";

/**
 * Merge Tailwind class strings safely (alias for cn above).
 */
export const clsx = (...classes) => classes.filter(Boolean).join(" ");


// ╔══════════════════════════════════════════════════════════╗
//  DESIGN TOKEN EXPORT
//  Import { tokens } anywhere for JS-driven styling
// ╚══════════════════════════════════════════════════════════╝
export const tokens = {
  color: {
    primary:    "#14b8a6",   // teal-500
    primaryDk:  "#0d9488",   // teal-600
    accent:     "#22d3ee",   // cyan-400
    income:     "#10b981",   // emerald-500
    expense:    "#f97316",   // orange-500
    danger:     "#ef4444",   // red-500
    warning:    "#f59e0b",   // amber-500
    info:       "#3b82f6",   // blue-500
    textMain:   "#1e293b",   // slate-800
    textMuted:  "#64748b",   // slate-500
    textFaint:  "#94a3b8",   // slate-400
    border:     "rgba(203,213,225,0.60)",
    bgBase:     "#f8fafc",   // slate-50
    bgCard:     "rgba(255,255,255,0.80)",
  },
  radius: {
    sm: "0.75rem",   // rounded-xl
    md: "1rem",      // rounded-2xl
    lg: "1.5rem",    // rounded-3xl
  },
  blur: {
    card: "blur(20px)",
    overlay: "blur(12px)",
    heavy: "blur(24px)",
  },
  transition: {
    fast: "all 0.15s ease",
    base: "all 0.20s ease",
    slow: "all 0.30s ease",
  },
};
