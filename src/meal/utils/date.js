const WEEKDAYS_VI = [
  "Chủ nhật",
  "Thứ 2",
  "Thứ 3",
  "Thứ 4",
  "Thứ 5",
  "Thứ 6",
  "Thứ 7",
];

const WEEKDAYS_SHORT_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export function pad2(num) {
  return String(num).padStart(2, "0");
}

export function formatDateISO(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseDateISO(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function getTodayISO() {
  return formatDateISO(new Date());
}

export function addDaysISO(iso, days) {
  const date = parseDateISO(iso);
  date.setDate(date.getDate() + days);
  return formatDateISO(date);
}

export function diffDaysISO(targetIso, baseIso) {
  const a = parseDateISO(targetIso);
  const b = parseDateISO(baseIso);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86400000);
}

export function formatFullDateVi(iso) {
  const date = parseDateISO(iso);
  const weekday = WEEKDAYS_VI[date.getDay()];
  return `${weekday}, ${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
}

export function formatShortDateVi(iso) {
  const date = parseDateISO(iso);
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}`;
}

export function formatWeekdayShortVi(iso) {
  const date = parseDateISO(iso);
  return WEEKDAYS_SHORT_VI[date.getDay()];
}

export function getRelativeLabelVi(iso, todayIso) {
  const diff = diffDaysISO(iso, todayIso);
  if (diff === 0) return "Hôm nay";
  if (diff === 1) return "Ngày mai";
  if (diff === -1) return "Hôm qua";
  if (diff === 2) return "Ngày kia";
  if (diff > 2) return `${diff} ngày nữa`;
  return `${Math.abs(diff)} ngày trước`;
}

export function getMonthGrid(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  // Monday = 0, ..., Sunday = 6
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < startOffset; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      day,
      iso: `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`,
    });
  }
  return cells;
}

export function formatMonthTitleVi(year, monthIndex) {
  return `Tháng ${monthIndex + 1} / ${year}`;
}
