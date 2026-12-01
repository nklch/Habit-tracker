import { Button } from "./Button";
import { DayCell } from "./DayCell";

export function HabitDetails({ selectedHabit }) {
  if (!selectedHabit) return null;

  return (
    <div className="panel">
      <h2>{selectedHabit.name}</h2>
      <p>Last 7 days</p>
      <p className="streak">{selectedHabit.streak} days</p>
      <p>current streak</p>
      <DayCell />
      <Button className="ghost">Delete habit</Button>
    </div>
  );
}
