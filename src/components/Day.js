export function Day({ label, isDone, isToday, isFuture, onToggle }) {
  return (
    <div className="day">
      <button
        className={`cell ${isDone ? "done" : ""} ${isToday ? "today" : ""}`}
        disabled={isFuture}
        onClick={onToggle}
        aria-label={`${label}: ${isDone ? "done" : "not done"}`}
      >
        {isDone && "✔"}
      </button>
      <p>{label}</p>
    </div>
  );
}
