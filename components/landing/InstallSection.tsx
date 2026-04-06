import { APP_NAME, INSTALL_URL, SUPPORT_EMAIL } from "@/lib/site";
import styles from "./InstallSection.module.css";
import { SupportForm } from "./SupportForm";

const INSTALL_STEPS = [
  "Click the Add to Browser button.",
  `Pin ${APP_NAME} and allow it to open as your New Tab page.`,
  "Set your city and prayer calculation method during onboarding.",
];

export function InstallSection() {
  return (
    <section className="section section-install" id="install">
      <div className={`marketing-shell ${styles.installGrid}`}>
        <div>
          <h2 className={styles.heading}>Set up PrayerTab in under a minute</h2>
          <div className={styles.installSteps}>
            {INSTALL_STEPS.map((step, index) => (
              <div key={step} className={styles.installStep}>
                <div className={styles.stepIndex}>{index + 1}</div>
                <p className={styles.stepText}>{step}</p>
              </div>
            ))}
          </div>

          <a
            className={`marketing-cta big ${styles.installMainCta}`}
            href={INSTALL_URL}
            target="_blank"
            rel="noreferrer noopener"
          >
            Install on Chrome/Edge
          </a>
        </div>

        <aside className={styles.supportPanel} id="support">
          <h3 className={styles.supportTitle}>Need help?</h3>
          <p className={styles.supportText}>Email us for setup help, widget questions, or bug reports.</p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.supportLink}>
            {SUPPORT_EMAIL}
          </a>
          <SupportForm />
        </aside>
      </div>
    </section>
  );
}
