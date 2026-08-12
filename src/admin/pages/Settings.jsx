import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import SEO from "../../components/SEO";
import "../styles/admin.css";
import "../styles/settings.css";

function Settings() {
  return (
    <div className="admin-layout">
      <SEO title="Admin Settings | Blink Adventures India" robots="noindex, nofollow" />
      <Sidebar />

      <main className="admin-content">

        <Topbar
          title="⚙ Settings"
          subtitle="Manage your website information"
        />

        <div className="settings-grid">

          {/* Admin Profile */}

          <div className="settings-card">

            <h3>👤 Admin Profile</h3>

            <div className="setting-item">
              <span>Name</span>
              <strong>Blink Admin</strong>
            </div>

            <div className="setting-item">
              <span>Email</span>
              <strong>admin@blinkadventuresindia.com</strong>
            </div>

            <div className="setting-item">
              <span>Role</span>
              <strong>Administrator</strong>
            </div>

          </div>

          {/* Contact */}

          <div className="settings-card">

            <h3>📞 Contact Details</h3>

            <div className="setting-item">
              <span>Phone</span>
              <strong>8522055081</strong>
            </div>

            <div className="setting-item">
              <span>Email</span>
              <strong>blinkadventures@gmail.com</strong>
            </div>

            <div className="setting-item">
              <span>WhatsApp</span>
              <strong>8522055081</strong>
            </div>

          </div>

          {/* Social */}

          <div className="settings-card">

            <h3>🌐 Social Media</h3>

            <div className="setting-item">
              <span>Instagram</span>
              <strong>@blinkadventuresindia</strong>
            </div>

            <div className="setting-item">
              <span>Facebook</span>
              <strong>blinkadventuresindia</strong>
            </div>

            <div className="setting-item">
              <span>Website</span>
              <strong>www.blinkadventuresindia.com</strong>
            </div>

          </div>

          {/* Company */}

          <div className="settings-card">

            <h3>🏢 Company</h3>

            <div className="setting-item">
              <span>Company Name</span>
              <strong>Blink Adventures India</strong>
            </div>

            <div className="setting-item">
              <span>Location</span>
              <strong>Hyderabad, Telangana</strong>
            </div>

            <div className="setting-item">
              <span>Status</span>
              <strong className="active-status">
                Active
              </strong>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Settings;