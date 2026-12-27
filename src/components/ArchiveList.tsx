"use client";

import { Children, useMemo, useState } from "react";
import type { ReactNode } from "react";

type ArchiveEntry = { year: string; month: string; category: string };
type Props = {
  entries: ArchiveEntry[];
  children: ReactNode;
  className?: string;
  initialPageSize?: number;
  showDateFilters?: boolean;
};

export default function ArchiveList({ entries, children, className = "", initialPageSize = 6, showDateFilters = true }: Props) {
  const nodes = Children.toArray(children);
  const [year, setYear] = useState("همه سال‌ها");
  const [month, setMonth] = useState("همه ماه‌ها");
  const [category, setCategory] = useState("همه دسته‌ها");
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [page, setPage] = useState(1);

  const years = useMemo(() => ["همه سال‌ها", ...Array.from(new Set(entries.map(x => x.year).filter(x => x !== "نامشخص")))], [entries]);
  const months = useMemo(() => ["همه ماه‌ها", ...Array.from(new Set(entries.map(x => x.month).filter(x => x !== "نامشخص")))], [entries]);
  const categories = useMemo(() => ["همه دسته‌ها", ...Array.from(new Set(entries.map(x => x.category)))], [entries]);
  const filtered = entries.map((entry, index) => ({ entry, index })).filter(({ entry }) =>
    (year === "همه سال‌ها" || entry.year === year) &&
    (month === "همه ماه‌ها" || entry.month === month) &&
    (category === "همه دسته‌ها" || entry.category === category)
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function resetPage(action: () => void) { action(); setPage(1); }

  return <div className="archive-wrap">
    <div className="archive-toolbar" aria-label="فیلتر و آرشیو مطالب">
      {showDateFilters ? <>
        <label>سال انتشار<select value={year} onChange={e => resetPage(() => setYear(e.target.value))}>{years.map(x => <option key={x}>{x}</option>)}</select></label>
        <label>ماه انتشار<select value={month} onChange={e => resetPage(() => setMonth(e.target.value))}>{months.map(x => <option key={x}>{x}</option>)}</select></label>
      </> : null}
      <label>دسته‌بندی<select value={category} onChange={e => resetPage(() => setCategory(e.target.value))}>{categories.map(x => <option key={x}>{x}</option>)}</select></label>
      <label>تعداد در هر صفحه<select value={pageSize} onChange={e => resetPage(() => setPageSize(Number(e.target.value)))}>{[6,10,20,50].map(x => <option key={x} value={x}>{x} مطلب</option>)}</select></label>
    </div>
    <div className="archive-summary"><span>نمایش {filtered.length ? (safePage - 1) * pageSize + 1 : 0} تا {Math.min(safePage * pageSize, filtered.length)} از {filtered.length} مطلب</span><button type="button" onClick={() => { setYear("همه سال‌ها"); setMonth("همه ماه‌ها"); setCategory("همه دسته‌ها"); setPage(1); }}>پاک‌کردن فیلترها</button></div>
    <div className={className}>{visible.map(({ index }) => <div className="archive-entry" key={index}>{nodes[index]}</div>)}</div>
    {filtered.length === 0 ? <p className="archive-empty">مطلبی با این فیلترها پیدا نشد. فیلترها را تغییر دهید.</p> : null}
    {totalPages > 1 ? <nav className="archive-pagination" aria-label="صفحه‌بندی آرشیو">
      <button type="button" disabled={safePage === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>صفحه قبل</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => <button type="button" key={n} className={n === safePage ? "active" : ""} aria-current={n === safePage ? "page" : undefined} onClick={() => setPage(n)}>{n}</button>)}
      <button type="button" disabled={safePage === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>صفحه بعد</button>
    </nav> : null}
  </div>;
}
