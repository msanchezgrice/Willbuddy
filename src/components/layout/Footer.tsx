import Link from "next/link";
import { getSupportEmail } from "@/lib/resend";

const linkClass =
  "inline-flex min-h-9 items-center text-[#E7E3DA] underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  const supportEmail = getSupportEmail();

  return (
    <footer className="bg-pine px-5 py-14 text-[#C9D2C8] sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-2xl font-bold text-white">WillBuddy</p>
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed">
              Texas estate planning, one question at a time.
            </p>
          </div>
          <nav
            aria-label="Footer"
            data-agent-nav="footer"
            data-testid="nav-footer"
            className="grid grid-cols-2 gap-x-6 gap-y-8 text-[15px] sm:grid-cols-3"
          >
            <div>
              <h2 className="font-semibold text-white">Plan</h2>
              <ul className="mt-2">
                <li><Link className={linkClass} href="/onboarding">Start a plan</Link></li>
                <li><Link className={linkClass} href="/sign-in">Sign in</Link></li>
                <li><Link className={linkClass} href="/#pricing">Pricing</Link></li>
                <li><Link className={linkClass} href="/tools">Free tools</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold text-white">Learn</h2>
              <ul className="mt-2">
                <li><Link className={linkClass} href="/texas-estate-planning">Texas planning guide</Link></li>
                <li><Link className={linkClass} href="/guides">Living trust guides</Link></li>
                <li><Link className={linkClass} href="/blog">Articles</Link></li>
                <li><Link className={linkClass} href="/research">Research</Link></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-semibold text-white">Help and policies</h2>
              <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:block">
                <li><Link className={linkClass} href="/contact">Contact</Link></li>
                <li><Link className={linkClass} href="/privacy">Privacy</Link></li>
                <li><Link className={linkClass} href="/terms">Terms</Link></li>
                <li><Link className={linkClass} href="/refunds">Refunds</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="mt-12 border-t border-white/20 pt-6 text-sm leading-relaxed">
          <p className="max-w-[76ch]">
            WillBuddy is not a law firm and does not provide legal advice. The
            documents it generates are drafts for review by a licensed attorney.
            Using this service does not create an attorney-client relationship.
            WillBuddy is designed for Texas residents.
          </p>
          <p className="mt-4 flex flex-col gap-1 sm:flex-row sm:gap-6">
            <a className={linkClass} href={`mailto:${supportEmail}`}>{supportEmail}</a>
            <span className="inline-flex min-h-9 items-center">
              &copy; {new Date().getFullYear()} WillBuddy
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
