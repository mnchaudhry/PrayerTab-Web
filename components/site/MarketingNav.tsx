import Image from "next/image";
import Link from "next/link";
import { APP_NAME, INSTALL_URL } from "@/lib/site";

export function MarketingNav() {
  return (
    <nav className="marketing-nav">
      <div className="marketing-shell marketing-nav-inner">
        <div className="marketing-brand">
          <Image src="/logo.svg" alt={`${APP_NAME} logo`} width={32} height={32} className="brand-logo" />
          <span>{APP_NAME}</span>
        </div>
        <div className="marketing-links">
          <Link href="/#features">Features</Link>
          <Link href="/#preview">Preview</Link>
          <Link href="/#install">How to install</Link>
          <Link href="/#support">Support</Link>
          <a className="marketing-cta" href={INSTALL_URL} target="_blank" rel="noreferrer noopener">
            Add to Browser
          </a>
        </div>
      </div>
    </nav>
  );
}
