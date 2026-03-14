import { useState } from "react";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

export default function App() {
  const [user, setUser] = useState(null);

  if (user) {
    return <Profile user={user} onLogout={() => setUser(null)} />;
  }
  return <Login onLogin={(u) => setUser(u)} />;
}
