export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Дата в формате YYYY-MM-DD по ЛОКАЛЬНОМУ времени (toISOString даёт UTC)
export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getToday() {
  return toISODate(new Date());
}

// 7 дат текущей недели, Monday → Sunday
export function getWeekDates() {
  const now = new Date();
  const offset = (now.getDay() + 6) % 7; // getDay(): 0 = Sunday
  return days.map((name, i) => {
    const d = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - offset + i,
    );
    return { label: name.slice(0, 3), date: toISODate(d) };
  });
}

// Сколько дней подряд выполнено. Если сегодня ещё не отмечено, считаем со вчера
export function getStreak(completedDates) {
  const done = new Set(completedDates);
  const day = new Date();
  if (!done.has(toISODate(day))) day.setDate(day.getDate() - 1);

  let streak = 0;
  while (done.has(toISODate(day))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}
