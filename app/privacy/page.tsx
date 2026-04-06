import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { APP_NAME, COMPANY_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${APP_NAME}`,
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      label="Privacy"
      title="Privacy Policy"
      intro={`${APP_NAME} by ${COMPANY_NAME} is built with a local-first mindset. This policy explains what is stored, what may be requested from third-party services, and what control you have.`}
      updated="April 6, 2026"
      sections={[
        {
          title: "1. Data Storage",
          content: (
            <>
              <p>
                Your settings, widget layout, prayer streak logs, and personalization preferences are
                stored in your browser extension storage on your device.
              </p>
              <ul>
                <li>We do not sell personal data.</li>
                <li>We do not run ad profiling based on your activity.</li>
                <li>We do not maintain a centralized user account database for extension usage.</li>
              </ul>
            </>
          ),
        },
        {
          title: "2. Location and Prayer Times",
          content: (
            <p>
              Location is used only to calculate and display accurate prayer times and qibla direction.
              You can revoke location permission from browser settings at any time.
            </p>
          ),
        },
        {
          title: "3. Network Requests",
          content: (
            <>
              <p>The extension may make limited external requests for product features, including:</p>
              <ul>
                <li>Prayer time providers based on your selected location and method.</li>
                <li>Geocoding and weather services when related widgets are enabled.</li>
                <li>Background image providers if background rotation is enabled.</li>
              </ul>
            </>
          ),
        },
        {
          title: "4. Website Data",
          content: (
            <p>
              This website contains product and legal information pages. If analytics are introduced
              later, this policy will be updated before rollout.
            </p>
          ),
        },
        {
          title: "5. Your Control",
          content: (
            <ul>
              <li>You can remove the extension at any time.</li>
              <li>You can reset permissions and clear extension storage through your browser.</li>
              <li>You can export and import local data where supported by the product.</li>
            </ul>
          ),
        },
        {
          title: "6. Policy Updates",
          content: (
            <p>
              We may update this Privacy Policy as the product evolves. Material updates will be
              reflected on this page with a revised effective date.
            </p>
          ),
        },
        {
          title: "7. Contact",
          content: (
            <p>
              For privacy-related concerns, email {SUPPORT_EMAIL} with subject: {APP_NAME} - Privacy
              Request.
            </p>
          ),
        },
      ]}
    />
  );
}
