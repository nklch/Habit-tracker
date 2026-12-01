import { useState } from "react";
import { HabitList } from "./HabitList";
import { HabitDetails } from "./HabitDetails";
import { FormAddHabit } from "./FormAddHabit";
import TopPanel from "./TopPanel";

const initialHabits = [
  { id: 1, name: "Read book", streak: 12 },
  { id: 2, name: "Exercises", streak: 5 },
  { id: 3, name: "English", streak: 0 },
  { id: 4, name: "Water 2.liter", streak: 3 },
];

export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function App() {
  const [habits, setHabits] = useState(initialHabits);
  const [showFormAdd, setShowFormAdd] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState(null);

  function handleShowDetails(habit) {
    const alreadySelected = selectedHabit?.id === habit.id;

    setSelectedHabit(alreadySelected ? null : habit);
    setShowFormAdd(false);
    setShowDetails(!alreadySelected);
  }

  function handleAddHabit(habit) {
    setHabits((habits) => [...habits, habit]);
    setShowFormAdd(false);
  }

  function handleShowAdd() {
    setShowFormAdd((show) => !show);
  }

  return (
    <div className="app">
      <TopPanel onShowAddForm={handleShowAdd} showFormAdd={showFormAdd} />
      {showFormAdd && <FormAddHabit onAddHabit={handleAddHabit} />}
      <div className="grid">
        <HabitList
          habits={habits}
          selectedHabit={selectedHabit}
          onDetails={handleShowDetails}
        />
        {showDetails && <HabitDetails selectedHabit={selectedHabit} />}
      </div>
    </div>
  );
}
