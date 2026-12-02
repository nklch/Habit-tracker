import { useState } from "react";
import { HabitList } from "./HabitList";
import { HabitDetails } from "./HabitDetails";
import { FormAddHabit } from "./FormAddHabit";
import TopPanel from "./TopPanel";
import { getToday } from "./utils";

const initialHabits = [
  { id: 1, name: "Read book", completedDates: ["2026-12-02"] },
  {
    id: 2,
    name: "Exercises",
    completedDates: ["2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02"],
  },
  { id: 3, name: "English", completedDates: [] },
  {
    id: 4,
    name: "Water 2.liter",
    completedDates: ["2026-11-30", "2026-12-01", "2026-12-02"],
  },
];

export default function App() {
  const [habits, setHabits] = useState(initialHabits);
  const [showFormAddHabit, setShowFormAddHabit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState("all"); // "all" | "done" | "notDone"

  // derived state: считаем на каждом рендере, в state не храним
  const selectedHabit = habits.find((h) => h.id === selectedId);

  const today = getToday();
  const visibleHabits = habits.filter((h) => {
    if (filter === "done") return h.completedDates.includes(today);
    if (filter === "notDone") return !h.completedDates.includes(today);
    return true;
  });

  function handleShowDetails(habit) {
    setSelectedId((id) => (id === habit.id ? null : habit.id));
    setShowFormAddHabit(false);
  }

  function handleAddHabit(habit) {
    setHabits((habits) => [...habits, habit]);
    setShowFormAddHabit(false);
  }

  function handleShowFormAddHabit() {
    setShowFormAddHabit((show) => !show);
  }

  // Отметить день / снять отметку. Массив не мутируем: map + spread + filter
  function handleToggleDay(habitId, date) {
    setHabits((habits) =>
      habits.map((habit) => {
        if (habit.id !== habitId) return habit;

        const isDone = habit.completedDates.includes(date);
        return {
          ...habit,
          completedDates: isDone
            ? habit.completedDates.filter((d) => d !== date)
            : [...habit.completedDates, date],
        };
      }),
    );
  }

  function handleDeleteHabit(habitId) {
    setHabits((habits) => habits.filter((h) => h.id !== habitId));
    setSelectedId(null);
  }

  return (
    <div className="app">
      <TopPanel
        onShowAddFormHabit={handleShowFormAddHabit}
        showFormAddHabit={showFormAddHabit}
        filter={filter}
        onFilterChange={setFilter}
      />
      {showFormAddHabit && <FormAddHabit onAddHabit={handleAddHabit} />}
      <div className="grid">
        <HabitList
          habits={visibleHabits}
          selectedHabit={selectedHabit}
          onDetails={handleShowDetails}
        />
        {selectedHabit && (
          <HabitDetails
            selectedHabit={selectedHabit}
            onToggleDay={handleToggleDay}
            onDelete={handleDeleteHabit}
          />
        )}
      </div>
    </div>
  );
}
