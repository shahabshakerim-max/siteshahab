const monthNames: Record<string, number> = {
  january: 1, jan: 1, ژانویه: 1,
  february: 2, feb: 2, فوریه: 2,
  march: 3, mar: 3, مارس: 3,
  april: 4, apr: 4, آوریل: 4,
  may: 5, مه: 5,
  june: 6, jun: 6, ژوئن: 6,
  july: 7, jul: 7, ژوئیه: 7,
  august: 8, aug: 8, اوت: 8,
  september: 9, sep: 9, سپتامبر: 9,
  october: 10, oct: 10, اکتبر: 10,
  november: 11, nov: 11, نوامبر: 11,
  december: 12, dec: 12, دسامبر: 12,
};

type DateParts = { year: number; month: number; day: number; precision: number };

function parsePublicationDate(value: string): DateParts | null {
  const normalized = value.replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit).toString()).trim();
  const full = normalized.match(/^(\d{1,2})\s+([^\s]+)\s+(\d{4})$/);
  if (full) {
    const month = monthNames[full[2].toLowerCase()];
    if (month) return { year: Number(full[3]), month, day: Number(full[1]), precision: 2 };
  }
  const monthYear = normalized.match(/^([^\s]+)\s+(\d{4})$/);
  if (monthYear) {
    const month = monthNames[monthYear[1].toLowerCase()];
    if (month) return { year: Number(monthYear[2]), month, day: 0, precision: 1 };
  }
  const yearOnly = normalized.match(/^(20\d{2})$/);
  if (yearOnly) return { year: Number(yearOnly[1]), month: 0, day: 0, precision: 0 };
  return null;
}

/** Sort known publication dates descending; keep undated items stable at the end. */
export function sortByPublicationDate<T extends { date: string }>(items: readonly T[]): T[] {
  return items.map((item, index) => ({ item, index, date: parsePublicationDate(item.date) }))
    .sort((a, b) => {
      if (!a.date && !b.date) return a.index - b.index;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return b.date.year - a.date.year
        || b.date.month - a.date.month
        || b.date.precision - a.date.precision
        || b.date.day - a.date.day
        || a.index - b.index;
    })
    .map(({ item }) => item);
}
