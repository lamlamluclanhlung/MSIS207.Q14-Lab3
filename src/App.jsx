// src/App.jsx (final, single version)
import "./index.css";
import Card from "./Card.jsx";
import UserProfile from "./UserProfile.jsx";
import Counter from "./Counter.jsx";
import Login from "./Login.jsx";
import Accordion from "./Accordion.jsx";

const user1 = {
  name: "John Doe",
  email: "john.doe@example.com",
  avatarUrl: "https://i.imgur.com/yXOvdOSs.jpg",
  imageSize: 90,
};

const user2 = {
  name: "Alice Nguyen",
  email: "alice.nguyen@example.com",
  avatarUrl: "https://i.imgur.com/yXOvdOSs.jpg",
  imageSize: 90,
};

export default function App() {
  return (
    <div className="app">
      <h1>React Lab — Exercises 1–8</h1>

      <section>
        <h2>Components & Props</h2>
        <div className="grid">
          <Card title="Member 1">
            <UserProfile userData={user1} theme="light" />
          </Card>
          <Card title="Member 2">
            <UserProfile userData={user2} theme="dark" />
          </Card>
        </div>
      </section>

      <section>
        <h2>State & Events</h2>
        <Counter />
        <Login />
      </section>

      <section>
        <h2>Accordion (Lifted State)</h2>
        <Accordion />
      </section>
    </div>
  );
}
