export default function Profile({ user, onLogout }) {
  const cards = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      label: "Профиль",
      value: `ID: ${user.id}`,
      sub: "Личные данные пользователя",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      label: "Статистика",
      value: "Активен",
      sub: "Последний вход: сейчас",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
      label: "Настройки",
      value: "Доступно",
      sub: "Управление аккаунтом",
    },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f9fafb",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "0 0 40px",
    }}>
      {/* Welcome bar */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #f3f4f6",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "#ede9fe",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c5ce7" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>
              Добро пожаловать, {user.name}!
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>{user.email}</div>
          </div>
        </div>

        <button onClick={onLogout} style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "8px 16px",
          background: "#ef4444", color: "#fff",
          border: "none", borderRadius: 8,
          fontSize: 13, fontWeight: 600, cursor: "pointer",
          fontFamily: "'Segoe UI', sans-serif",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Выйти
        </button>
      </div>

      {/* Cards */}
      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        {cards.map((card, i) => (
          <div key={i} style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            padding: "16px 20px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: "#f9fafb",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {card.icon}
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 2 }}>{card.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>{card.value}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af", paddingLeft: 48 }}>{card.sub}</div>
          </div>
        ))}

        {/* Session info */}
        <div style={{ marginTop: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12 }}>
            Информация о сессии
          </h3>
          <div style={{
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: 10,
            padding: "14px 16px",
          }}>
            <p style={{ fontSize: 13, color: "#1e40af", marginBottom: 10, lineHeight: 1.5 }}>
              <strong>Важно для студента:</strong> В этой демонстрации состояние хранится в React state. В реальном проекте замените комментированный код на реальные вызовы localStorage:
            </p>
            <pre style={{
              fontSize: 12, color: "#1e3a8a",
              background: "#dbeafe", borderRadius: 6,
              padding: "8px 12px", margin: 0,
              fontFamily: "monospace", lineHeight: 1.7,
            }}>
{`localStorage.setItem('userId', user.id.toString())
localStorage.getItem('userId')
localStorage.removeItem('userId')`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
