import { Button } from "./Button";
import { Logo } from "./Logo";

export default function TopPanel({ onShowAddForm, showFormAdd }) {
  return (
    <div className="top">
      <Logo>Habit Tracker</Logo>

      <div className="filters">
        <Button className="ghost">All</Button>
        <Button className="ghost">Completed today</Button>
        <Button className="ghost">Not completed</Button>
        <Button onClick={onShowAddForm}>
          {showFormAdd ? "Close" : "Add habit"}
        </Button>
      </div>
    </div>
  );
}
