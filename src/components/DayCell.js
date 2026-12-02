import { Day } from "./Day";
import { getToday, getWeekDates } from "./utils";

export function DayCell({ completedDates, onToggle }) {
  const today = getToday();

  return (
    <div className="days">
      {getWeekDates().map(({ label, date }) => (
        <Day
          key={date}
          label={label}
          isDone={completedDates.includes(date)}
          isToday={date === today}
          isFuture={date > today} // строки YYYY-MM-DD сравниваются как даты
          onToggle={() => onToggle(date)}
        />
      ))}
    </div>
  );
}
