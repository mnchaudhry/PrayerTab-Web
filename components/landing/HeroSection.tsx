import Image from "next/image";
import { APP_NAME, INSTALL_URL } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-image-wrap" aria-hidden="true">
        <Image
          className="hero-image"
          alt="Soft morning sunlight streaming through high arched windows of a quiet stone library"
          src="/bg.png"
          fill
          sizes="100vw"
        />
      </div>

      <div className="hero-content">
        <h1>Start every new tab with useful Islamic tools.</h1>
        <p>
          {APP_NAME} shows prayer times, next prayer countdown, Qibla direction, daily ayah,
          dhikr, weather, notes, and focus widgets in one clean dashboard.
        </p>
        <div className="hero-actions">
          <a className="marketing-cta big" href={INSTALL_URL} target="_blank" rel="noreferrer noopener">
            Add to Browser
          </a>
          <a className="hero-link" href="#preview">
            See preview
            <span className="material-symbols-outlined">arrow_downward</span>
          </a>
        </div>
      </div>
    </section>
  );
}
