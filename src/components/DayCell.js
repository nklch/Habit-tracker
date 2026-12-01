import { days } from "./App";
import { Day } from "./Day";

export function DayCell() {
  return (
    <div className="days">
      {days.map((day) => (
        <Day key={day}>{day.slice(0, 3)}</Day>
      ))}
    </div>
  );
}
