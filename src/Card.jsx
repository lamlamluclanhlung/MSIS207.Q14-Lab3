export default function Card({ title, children }) {
    return (
        <div className="card">
        <h3>{title}</h3>
        <hr />
        <div className="card-body">{children}</div>
        </div>
    );
}