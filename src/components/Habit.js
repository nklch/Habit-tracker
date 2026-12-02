import { getStreak } from "./utils";

export function Habit({ habit, onClick, selected }) {
  const streak = getStreak(habit.completedDates);

  return (
    <li className={`habit ${selected ? "sel" : ""}`} onClick={onClick}>
      <div className="ava">{habit.name[0]}</div>
      <div className="info">
        <h3>{habit.name}</h3>
        <p>
          Streak: {streak} {streak !== 1 ? "days" : "day"}
        </p>
      </div>
    </li>
  );
}
