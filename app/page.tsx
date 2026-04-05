import { APP_NAME, INSTALL_URL, SUPPORT_EMAIL, TAGLINE } from "@/lib/site";

export default function Home() {
  return (
    <div className="site-container">
      <section className="hero-shell">
        <span className="eyebrow">Islamic New Tab Extension</span>
        <h1 className="hero-title">A digital sanctuary for your daily browser rhythm.</h1>
        <p className="hero-subtitle">
          {TAGLINE} {APP_NAME} keeps salah awareness, reflection, and intentional focus in one calm interface.
        </p>
        <div className="hero-actions">
          <a className="install-btn" href={INSTALL_URL} target="_blank" rel="noreferrer noopener">
            Install {APP_NAME}
          </a>
          <a className="ghost-btn" href="#issue-help">
            Having an issue?
          </a>
        </div>
      </section>

      <section className="section-grid" aria-label="Core capabilities">
        <article className="glass-card span-4">
          <h3>Prayer-Aware Timeline</h3>
          <p>See next prayer at a glance with live countdown and daily completion tracking in one card.</p>
        </article>
        <article className="glass-card span-4">
          <h3>Reflection & Dhikr</h3>
          <p>Daily ayah, dhikr counters, and intention tools designed to keep your tab spiritually useful.</p>
        </article>
        <article className="glass-card span-4">
          <h3>Local-First Privacy</h3>
          <p>Your settings and routine data remain on-device. No ads, no profiling, and transparent permissions.</p>
        </article>
      </section>

      <section className="section-grid" aria-label="Product proof">
        <article className="glass-card span-6">
          <h3>Built for Real Daily Use</h3>
          <p>
            Lightweight widgets, location-based prayer times, qibla helper, and a distraction-free layout tuned for
            desktop flow.
          </p>
        </article>
        <article className="glass-card span-6">
          <h3>Install in Seconds</h3>
          <p>
            Add {APP_NAME} to Chrome, open a new tab, and start with a calm setup focused on what matters each day.
          </p>
          <div className="hero-actions" style={{ marginTop: "0.9rem" }}>
            <a className="install-btn" href={INSTALL_URL} target="_blank" rel="noreferrer noopener">
              Install Extension
            </a>
          </div>
        </article>
      </section>

      <section id="issue-help" className="glass-card" aria-label="Issue help" style={{ marginTop: "1.1rem" }}>
        <h3>Having an Issue?</h3>
        <p>
          Use the in-extension settings and permissions first. If a problem remains, email {SUPPORT_EMAIL} with the
          subject: {APP_NAME} - Issue Report.
        </p>
        <div className="issue-box">
          <h3>Helpful details to include</h3>
          <p>Browser version, extension version, and a short description of what you expected vs what happened.</p>
        </div>
      </section>
    </div>
  );
}
