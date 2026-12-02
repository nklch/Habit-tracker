import { Button } from "./Button";
import { DayCell } from "./DayCell";
import { getStreak } from "./utils";

export function HabitDetails({ selectedHabit, onToggleDay, onDelete }) {
  const streak = getStreak(selectedHabit.completedDates);

  function handleDelete(selected) {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the activity "${selected.name}"`,
    );

    if (!confirmDelete) return;

    onDelete(selected.id); //selectedHabit.id
  }

  return (
    <div className="panel">
      <h2>{selectedHabit.name}</h2>
      <p>This week</p>
      <p className="streak">
        {streak} {streak !== 1 ? "days" : "day"}
      </p>
      <p>current streak</p>
      <DayCell
        completedDates={selectedHabit.completedDates}
        onToggle={(date) => onToggleDay(selectedHabit.id, date)}
      />
      <Button className="ghost" onClick={() => handleDelete(selectedHabit)}>
        Delete habit
      </Button>
    </div>
  );
}
