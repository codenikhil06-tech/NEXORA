import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock, Moon, Sun, User } from "lucide-react";
import Button from "../ui/Button";
import { CONTACT, LOGO_MARK } from "../../data";

export default function Login({ username, password, setUsername, setPassword, error, loading, onSubmit, onBack, dark, onToggleDark }) {
  const [visible, setVisible] = useState(false);
  return (
    <section className="login soft">
      <div className="login-bar">
        <button type="button" className="button is-outline is-small" onClick={onBack}>
          <ArrowLeft aria-hidden="true" /> Back to website
        </button>
        <button type="button" className="icon-button" onClick={onToggleDark} aria-label="Dark mode" aria-pressed={dark}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </div>
      <div className="login-card plate is-glass">
        <div className="brand">
          <img src={LOGO_MARK} alt="" width="38" height="38" />
          <span>{CONTACT.brand}</span>
        </div>
        <h1>Admin Login</h1>
        <p>Sign in to view submitted enquiries.</p>
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="admin-user">Username</label>
            <div className="input-icon">
              <User aria-hidden="true" />
              <input
                id="admin-user"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="admin-pass">Password</label>
            <div className="input-icon">
              <Lock aria-hidden="true" />
              <input
                id="admin-pass"
                type={visible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? "Hide password" : "Show password"}
              >
                {visible ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>
          {error && (
            <p className="alert" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </section>
  );
}
