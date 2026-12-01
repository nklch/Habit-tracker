export function Button({ className = "", onClick, children }) {
  return (
    <button className={`btn ${className}`.trim()} onClick={onClick}>
      {children}
    </button>
  );
}
