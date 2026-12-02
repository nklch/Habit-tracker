import { Button } from "./Button";
import { Logo } from "./Logo";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "done", label: "Completed today" },
  { id: "notDone", label: "Not completed" },
];

export default function TopPanel({
  onShowAddFormHabit,
  showFormAddHabit,
  filter,
  onFilterChange,
}) {
  return (
    <div className="top">
      <Logo>Habit Tracker</Logo>

      <div className="filters">
        {FILTERS.map((f) => (
          <Button
            key={f.id}
            className={`ghost ${filter === f.id ? "on" : ""}`}
            onClick={() => onFilterChange(f.id)}
          >
            {f.label}
          </Button>
        ))}
        <Button onClick={onShowAddFormHabit}>
          {showFormAddHabit ? "Close" : "Add habit"}
        </Button>
      </div>
    </div>
  );
}
