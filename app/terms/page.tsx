import type { Metadata } from "next";
import { APP_NAME, COMPANY_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${APP_NAME}`,
};

export default function TermsPage() {
  return (
    <div className="site-container">
      <article className="legal-shell">
        <h1>Terms of Use</h1>
        <p>
          These Terms of Use govern your use of {APP_NAME}, provided by {COMPANY_NAME}. By using the extension and
          this website, you agree to these terms.
        </p>

        <h2>1. Use of the Product</h2>
        <p>
          {APP_NAME} is provided for personal productivity and spiritual routine support. You agree not to misuse,
          reverse-engineer for abuse, or interfere with normal operation of the extension or website.
        </p>

        <h2>2. No Guaranteed Availability</h2>
        <p>
          We aim for reliability, but uninterrupted access is not guaranteed. Features may change, be improved, or be
          removed over time.
        </p>

        <h2>3. Third-Party Services</h2>
        <p>
          Certain features rely on third-party APIs (for example, prayer times, geolocation, weather, or imagery).
          Their availability and accuracy may vary and are outside our direct control.
        </p>

        <h2>4. User Responsibility</h2>
        <ul>
          <li>You are responsible for verifying critical times and information when necessary.</li>
          <li>You are responsible for browser permission choices and local data management.</li>
          <li>You should keep your browser and extension updated for best security and stability.</li>
        </ul>

        <h2>5. Intellectual Property</h2>
        <p>
          Product branding, UI assets, and website content are owned by {COMPANY_NAME} unless otherwise noted.
          Open-source components remain under their respective licenses.
        </p>

        <h2>6. Disclaimer and Limitation of Liability</h2>
        <p>
          The product is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind. To the
          maximum extent allowed by law, {COMPANY_NAME} is not liable for indirect, incidental, or consequential
          damages arising from use of the product.
        </p>

        <h2>7. Changes to Terms</h2>
        <p>
          We may revise these Terms from time to time. Continued use after updates means you accept the revised Terms.
        </p>

        <h2>8. Contact</h2>
        <p>
          For legal questions, email {SUPPORT_EMAIL} with subject: {APP_NAME} - Terms Inquiry.
        </p>
      </article>
    </div>
  );
}
