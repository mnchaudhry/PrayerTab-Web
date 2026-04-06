export function TrustSection() {
  return (
    <section className="section section-trust">
      <div className="marketing-shell trust-card">
        <div className="trust-watermark" aria-hidden="true">
          <span className="material-symbols-outlined">verified_user</span>
        </div>

        <div className="trust-content">
          <h2>Built to keep your data private</h2>
          <div className="trust-grid">
            <article>
              <span className="material-symbols-outlined">database</span>
              <div>
                <h4>Local storage by default</h4>
                <p>
                  Your layout, settings, and daily states are saved in browser extension storage on
                  your device.
                </p>
              </div>
            </article>

            <article>
              <span className="material-symbols-outlined">block</span>
              <div>
                <h4>No ads or tracking profile</h4>
                <p>
                  PrayerTab does not run ad profiling and does not sell personal data from your
                  extension usage.
                </p>
              </div>
            </article>
          </div>

          <p className="trust-quote">
            Some features use third-party services, such as geocoding, weather, and optional
            background images, only when those widgets are enabled.
          </p>
        </div>
      </div>
    </section>
  );
}
