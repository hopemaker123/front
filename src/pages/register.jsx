import { useState, useEffect } from "react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]); // store users from backend

  // Fetch users from backend on page load
  useEffect(() => {
    fetch("http://localhost:4000/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  // Add user
  const addUser = (e) => {
    e.preventDefault();

    fetch("http://localhost:4000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        setUsers(data.users); // update users list
        setName("");  // clear form
        setEmail("");
      })
      .catch(err => console.log(err));
  };

  return (
    <div>
      <h2>Register Form</h2>

      <form onSubmit={addUser}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Register</button>
      </form>

      <h3>Registered Users:</h3>
      <ul>
        {users.map((user, index) => (
          <li key={index}>{user.name} ({user.email})</li>
        ))}
      </ul>
    </div>
  );
}
