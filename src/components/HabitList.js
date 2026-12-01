import { Habit } from "./Habit";

export function HabitList({ habits, selectedHabit, onDetails }) {
  return (
    <ul className="list">
      {habits.map((habit) => (
        <Habit
          key={habit.id}
          habit={habit}
          selected={selectedHabit?.id === habit.id}
          onClick={() => onDetails(habit)}
        />
      ))}
    </ul>
  );
}
