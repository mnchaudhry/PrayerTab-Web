import type { Metadata } from "next";
import { APP_NAME, COMPANY_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${APP_NAME}`,
};

export default function PrivacyPage() {
  return (
    <div className="site-container">
      <article className="legal-shell">
        <h1>Privacy Policy</h1>
        <p>
          {APP_NAME} by {COMPANY_NAME} is built with a local-first mindset. This policy explains what is stored,
          what may be requested from third-party services, and what control you have.
        </p>

        <h2>1. Data Storage</h2>
        <p>
          Your settings, widget layout, prayer streak logs, and personalization preferences are stored in your browser
          extension storage on your device.
        </p>
        <ul>
          <li>We do not sell personal data.</li>
          <li>We do not run ad profiling based on your activity.</li>
          <li>We do not maintain a centralized user account database for extension usage.</li>
        </ul>

        <h2>2. Location and Prayer Times</h2>
        <p>
          Location is used only to calculate and display accurate prayer times and qibla direction. You can revoke
          location permission from browser settings at any time.
        </p>

        <h2>3. Network Requests</h2>
        <p>The extension may make limited external requests for product features, including:</p>
        <ul>
          <li>Prayer times providers based on your selected location and method.</li>
          <li>Geocoding and weather services when related widgets are enabled.</li>
          <li>Background image providers if background rotation is enabled.</li>
        </ul>

        <h2>4. Website Data</h2>
        <p>
          This website contains product and legal information pages. If analytics are introduced later, this policy
          will be updated before rollout.
        </p>

        <h2>5. Your Control</h2>
        <ul>
          <li>You can remove the extension at any time.</li>
          <li>You can reset permissions and clear extension storage through your browser.</li>
          <li>You can export and import local data where supported by the product.</li>
        </ul>

        <h2>6. Policy Updates</h2>
        <p>
          We may update this Privacy Policy as the product evolves. Material updates will be reflected on this page
          with a revised effective date.
        </p>

        <h2>7. Contact</h2>
        <p>
          For privacy-related concerns, email {SUPPORT_EMAIL} with subject: {APP_NAME} - Privacy Request.
        </p>
      </article>
    </div>
  );
}
