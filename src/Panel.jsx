export default function Panel({ title, isActive, onShow, children }) {
  if (!isActive) {
    return (
      <div className="panel">
        <h4>{title}</h4>
        <button type="button" onClick={onShow}>Show</button>
      </div>
    );
  }
  return (
    <div className="panel">
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  );
}
