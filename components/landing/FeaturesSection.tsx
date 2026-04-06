export function FeaturesSection() {
  return (
    <section className="section section-features" id="features">
      <div className="marketing-shell feature-grid">
        <article className="feature-card">
          <span className="material-symbols-outlined">menu_book</span>
          <h3>Daily Ayah and Dhikr</h3>
          <p>
            Read a daily ayah and keep a dhikr counter on your new tab so remembrance stays part of
            your routine.
          </p>
        </article>

        <article className="feature-card">
          <span className="material-symbols-outlined">dashboard_customize</span>
          <h3>Widget Layout You Control</h3>
          <p>
            Add, remove, move, and resize widgets like prayer times, notes, weather, and focus tasks
            to match how you plan your day.
          </p>
        </article>

        <article className="feature-card">
          <span className="material-symbols-outlined">verified_user</span>
          <h3>Local-First and Private</h3>
          <p>
            Your settings and layout are stored locally in your browser. No ads, no tracking profile,
            and no account required.
          </p>
        </article>
      </div>
    </section>
  );
}
