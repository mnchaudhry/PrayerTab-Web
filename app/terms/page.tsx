import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { APP_NAME, COMPANY_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${APP_NAME}`,
};

export default function TermsPage() {
  return (
    <LegalPageShell
      label="Terms"
      title="Terms of Use"
      intro={`These Terms of Use govern your use of ${APP_NAME}, provided by ${COMPANY_NAME}. By using the extension and this website, you agree to these terms.`}
      updated="April 6, 2026"
      sections={[
        {
          title: "1. Use of the Product",
          content: (
            <p>
              {APP_NAME} is provided for personal productivity and spiritual routine support. You agree
              not to misuse, reverse-engineer for abuse, or interfere with normal operation of the
              extension or website.
            </p>
          ),
        },
        {
          title: "2. No Guaranteed Availability",
          content: (
            <p>
              We aim for reliability, but uninterrupted access is not guaranteed. Features may change,
              be improved, or be removed over time.
            </p>
          ),
        },
        {
          title: "3. Third-Party Services",
          content: (
            <p>
              Certain features rely on third-party APIs, for example prayer times, geolocation,
              weather, or imagery. Their availability and accuracy may vary and are outside our direct
              control.
            </p>
          ),
        },
        {
          title: "4. User Responsibility",
          content: (
            <ul>
              <li>You are responsible for verifying critical times and information when necessary.</li>
              <li>You are responsible for browser permission choices and local data management.</li>
              <li>You should keep your browser and extension updated for best security and stability.</li>
            </ul>
          ),
        },
        {
          title: "5. Intellectual Property",
          content: (
            <p>
              Product branding, UI assets, and website content are owned by {COMPANY_NAME} unless
              otherwise noted. Open-source components remain under their respective licenses.
            </p>
          ),
        },
        {
          title: "6. Disclaimer and Limitation of Liability",
          content: (
            <p>
              The product is provided on an &quot;as is&quot; and &quot;as available&quot; basis without
              warranties of any kind. To the maximum extent allowed by law, {COMPANY_NAME} is not
              liable for indirect, incidental, or consequential damages arising from use of the
              product.
            </p>
          ),
        },
        {
          title: "7. Changes to Terms",
          content: (
            <p>
              We may revise these Terms from time to time. Continued use after updates means you accept
              the revised Terms.
            </p>
          ),
        },
        {
          title: "8. Contact",
          content: (
            <p>
              For legal questions, email {SUPPORT_EMAIL} with subject: {APP_NAME} - Terms Inquiry.
            </p>
          ),
        },
      ]}
    />
  );
}
