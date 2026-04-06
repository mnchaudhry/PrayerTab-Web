import Image from "next/image";

export function PreviewSection() {
  return (
    <section className="section section-preview" id="preview">
      <div className="marketing-shell">
        <div className="section-title-wrap">
          <span className="section-tag">Dashboard Preview</span>
          <h2>What PrayerTab looks like in your browser</h2>
        </div>

        <div className="preview-grid">
          <article className="glass-card preview-main">
            <Image
              className="preview-main-image"
              alt="Calm turquoise ocean waves gently rolling onto a sandy beach"
              src="/bg2.png"
              fill
              sizes="(max-width: 1080px) 100vw, 66vw"
            />
            <div className="preview-main-content">
              <div className="preview-top">
                <div>
                  <p className="kicker">Current time</p>
                  <h3>04:32</h3>
                  <p className="subdued">Monday, October 21</p>
                </div>
                <div className="preview-location">
                  <span className="material-symbols-outlined">location_on</span>
                  <p>Istanbul, TR</p>
                </div>
              </div>

              <div className="prayer-grid">
                <div className="prayer-cell active">
                  <p>Fajr</p>
                  <strong>05:41</strong>
                </div>
                <div className="prayer-cell">
                  <p>Dhuhr</p>
                  <strong>12:54</strong>
                </div>
                <div className="prayer-cell">
                  <p>Asr</p>
                  <strong>15:58</strong>
                </div>
                <div className="prayer-cell">
                  <p>Maghrib</p>
                  <strong>18:12</strong>
                </div>
                <div className="prayer-cell">
                  <p>Isha</p>
                  <strong>19:35</strong>
                </div>
              </div>
            </div>
          </article>

          <article className="glass-card quote-card">
            <span className="material-symbols-outlined filled">format_quote</span>
            <h4>&quot;Indeed, prayer has been decreed upon the believers a decree of specified times.&quot;</h4>
            <p>Daily Ayah</p>
          </article>

          <article className="glass-card mini-card">
            <div className="icon-bubble">
              <span className="material-symbols-outlined">palette</span>
            </div>
            <div>
              <p className="mini-title">Custom widget layout</p>
              <p className="subdued">Move and resize widgets to fit your routine.</p>
            </div>
          </article>

          <article className="glass-card weather-card">
            <div className="weather-left">
              <span className="material-symbols-outlined">cloud</span>
              <div>
                <p className="weather-title">Partly Cloudy - 22C</p>
                <p className="subdued">Weather can help with daily planning.</p>
              </div>
            </div>
            <button className="weather-btn" type="button" aria-label="Open settings">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
