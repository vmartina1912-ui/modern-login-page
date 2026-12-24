import { useNavigate } from "react-router-dom";

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <span className="brand-badge small">WF</span>
          <span>WRKflow</span>
        </div>
        <div className="nav-user">
          <span>
            {user.name} <small>({user.role})</small>
          </span>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <section className="welcome-banner">
          <h1>Welcome back, {user.name}!</h1>
          <p>Signed in as {user.email}. Here is your workspace overview.</p>
        </section>

        <section className="stats-grid" aria-label="Workspace summary">
          <article className="stat-card">
            <h3>Active Projects</h3>
            <p className="stat-number">12</p>
            <span className="stat-note">3 updated today</span>
          </article>
          <article className="stat-card">
            <h3>Tasks Completed</h3>
            <p className="stat-number">48</p>
            <span className="stat-note">92% on schedule</span>
          </article>
          <article className="stat-card">
            <h3>API Status</h3>
            <p className="stat-number status-ok">Online</p>
            <span className="stat-note">Connected to Express server</span>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;