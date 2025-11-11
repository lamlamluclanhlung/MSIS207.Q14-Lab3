import { useState } from "react";

export default function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted:", formData);
  }

  return (
    <form className="login" onSubmit={handleSubmit}>
      <label>
        Username
        <input
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          placeholder="Enter username"
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter password"
        />
      </label>

      <button type="submit">Log in</button>

      <p>Preview: {formData.username ? `Hello, ${formData.username}` : "—"}</p>
    </form>
  );
}
