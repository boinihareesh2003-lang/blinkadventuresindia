function Topbar({
  title = "Dashboard",
  subtitle = "",
  handleLogout,
}) {
  return (
    <div className="dashboard-header">
      <div>
        <h1>{title}</h1>

        {subtitle && <p>{subtitle}</p>}
      </div>

      {handleLogout && (
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      )}
    </div>
  );
}

export default Topbar;