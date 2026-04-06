import Image from "next/image";
import Link from "next/link";
import { APP_NAME, COMPANY_NAME } from "@/lib/site";

export function MarketingFooter() {
  return (
    <footer className="marketing-footer">
      <div className="marketing-shell marketing-footer-grid">
        <div>
          <div className="marketing-brand-sm">
            <Image src="/logo.svg" alt={`${APP_NAME} logo`} width={28} height={28} className="brand-logo" />
            <span>{APP_NAME}</span>
          </div>
          <p className="marketing-muted">
            A simple new tab page for Muslims with prayer times, Qibla, and daily focus tools.
          </p>
        </div>

        <div>
          <h5>Explore</h5>
          <ul>
            <li>
              <Link href="/#features">Features</Link>
            </li>
            <li>
              <Link href="/#preview">Preview</Link>
            </li>
            <li>
              <Link href="/#install">How to install</Link>
            </li>
          </ul>
        </div>

        <div>
          <h5>Resources</h5>
          <ul>
            <li>
              <Link href="/#support">Support</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
          </ul>
        </div>

        <div>
          <h5>Legal</h5>
          <ul>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="marketing-shell marketing-footer-bottom">
        <p>© 2026 {COMPANY_NAME}. All rights reserved.</p>
        <div className="marketing-footer-icons" aria-hidden="true">
          <span className="material-symbols-outlined">public</span>
          <span className="material-symbols-outlined">mail</span>
        </div>
      </div>
    </footer>
  );
}
