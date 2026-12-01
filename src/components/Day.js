export function Day({ children }) {
  return (
    <div className="day">
      <div className="cell done today">✔</div>
      <p>{children}</p>
    </div>
  );
}
