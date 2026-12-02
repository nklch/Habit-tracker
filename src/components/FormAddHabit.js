import { useState } from "react";
import { Button } from "./Button";

export function FormAddHabit({ onAddHabit }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return;

    const newHabit = {
      id: crypto.randomUUID(),
      name: name.trim(),
      completedDates: [],
    };
    onAddHabit(newHabit);
    setName("");
  }

  return (
    <form className="form-add" onSubmit={handleSubmit}>
      <label>Name habit:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
}
