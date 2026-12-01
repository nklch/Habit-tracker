export function Habit({ habit, onClick, selected }) {
  return (
    <li className={`habit ${selected ? "sel" : ""}`} onClick={onClick}>
      <div className="ava">{habit.name[0]}</div>
      <div className="info">
        <h3>{habit.name}</h3>
        <p>
          Streak: {habit.streak} {habit.streak !== 1 ? "days" : "day"}
        </p>
      </div>
    </li>
  );
}
