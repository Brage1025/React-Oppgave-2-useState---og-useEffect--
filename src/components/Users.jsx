import { useState } from "react";
import { mockData } from "../data/mockData";
import styles from "../components/Users.module.css";

export default function Users() {
  const [user, setUser] = useState(mockData);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (username && email) {
      console.log("den kjører");
      setUser([...user, { username, email }]);
      setUsername("");
      setEmail("");
    }
  };

  return (
    <>
      <section>
        <form onSubmit={handleAdd}>
          <h1>Our users</h1>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="Input-btn" class type="submit" onClick={handleAdd}>
            &gt;Add&lt;
          </button>
          <h2>------------------------ Our Users: ------------------------</h2>
        </form>
      </section>
      <section className={styles.mockData}>
        <ul className="member-list">
          {user.map((user) => (
            <li className={styles.Users} key={crypto.randomUUID()}>
              Username: {user.username}
              <br />
              Email: {user.email}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
