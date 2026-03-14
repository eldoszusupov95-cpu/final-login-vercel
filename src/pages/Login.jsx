import { useState } from "react";

const API = "https://69a0082c3188b0b1d5378674.mockapi.io/eldos/eeee";

const TEST_ACCOUNTS = [
  { id: 1, email: "admin@example.com", password: "123456", name: "Админ Системы" },
  { id: 2, email: "user@example.com", password: "password", name: "Обычный пользователь" },
  { id: 3, email: "student@example.com", password: "student123", name: "Студент" },
];

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Бардык талааларды толтуруңуз!");
      return;
    }
    setError("");

    // 1. Адегенде тест аккаунттардан издейт
    const testUser = TEST_ACCOUNTS.find(
      (a) => a.email === email && a.password === password
    );
    if (testUser) {
      onLogin(testUser);
      return;
    }

    // 2. Табылбаса MockAPI дан издейт
    setLoading(true);
    try {
      const res = await fetch(API);
      const users = await res.json();
      const apiUser = users.find(
        (a) => a.email === email && a.password === password
      );
      if (apiUser) {
        onLogin(apiUser);
      } else {
        setError("Email же сырсөз туура эмес!");
      }
    } catch {
      setError("Тармак катасы. Кайра аракет кылыңыз.");
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #74b9ff 0%, #a29bfe 45%, #fd79a8 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      fontFamily: "'Segoe UI', sans-serif",
    }}>
      <div style={{
        background: "#fff",
        borderRadius: 20,
        padding: "40px 36px 32px",
        width: "100%",
        maxWidth: 400,
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
      }}>
        {/* Lock icon */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <div style={{
            width: 62, height: 62, borderRadius: "50%",
            background: "linear-gradient(135deg, #6c5ce7, #a29bfe)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
        </div>

        <h2 style={{ textAlign: "center", margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "#6c5ce7" }}>
          Авторизация
        </h2>
        <p style={{ textAlign: "center", margin: "0 0 28px", fontSize: 14, color: "#b2bec3" }}>
          Войдите в свой аккаунт
        </p>

        {/* Email */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          border: "1.5px solid #dfe6e9", borderRadius: 10,
          padding: "12px 14px", marginBottom: 14,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <input
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            style={{
              border: "none", outline: "none", fontSize: 14,
              color: "#2d3436", background: "transparent", width: "100%",
              fontFamily: "'Segoe UI', sans-serif",
            }}
          />
        </div>

        {/* Password */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          border: "1.5px solid #dfe6e9", borderRadius: 10,
          padding: "12px 14px", marginBottom: error ? 12 : 22,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type={showPass ? "text" : "password"}
            placeholder="Пароль"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            style={{
              border: "none", outline: "none", fontSize: 14,
              color: "#2d3436", background: "transparent", width: "100%",
              fontFamily: "'Segoe UI', sans-serif",
            }}
          />
          <button onClick={() => setShowPass(!showPass)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0, lineHeight: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2">
              {showPass ? (
                <>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </>
              ) : (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Error */}
        {error && (
          <p style={{ color: "#d63031", fontSize: 13, margin: "0 0 14px", textAlign: "center" }}>
            {error}
          </p>
        )}

        {/* Button */}
        <button onClick={handleLogin} disabled={loading} style={{
          width: "100%", padding: "14px",
          background: loading ? "#ccc" : "linear-gradient(135deg, #6c5ce7, #a29bfe)",
          color: "#fff", border: "none", borderRadius: 10,
          fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
          letterSpacing: 1, marginBottom: 24,
          fontFamily: "'Segoe UI', sans-serif",
        }}>
          {loading ? "Жүктөлүп жатат..." : "Войти"}
        </button>

        {/* Test accounts */}
        <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 16 }}>
          <p style={{ fontSize: 12, color: "#636e72", marginBottom: 8, fontWeight: 600 }}>
            Тестовые аккаунты:
          </p>
          {TEST_ACCOUNTS.map((acc) => (
            <button key={acc.email}
              onClick={() => { setEmail(acc.email); setPassword(acc.password); setError(""); }}
              style={{
                display: "block", background: "none", border: "none",
                cursor: "pointer", fontSize: 11.5, color: "#6c5ce7",
                padding: "2px 0", textAlign: "left", fontFamily: "monospace",
              }}>
              {acc.email} / {acc.password}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
