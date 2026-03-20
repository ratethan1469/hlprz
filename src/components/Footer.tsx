import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-brand-200 bg-brand-800 text-brand-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-base font-semibold text-white">HLPRZ</h2>
            <p className="mt-1.5 text-sm text-brand-200">
              Free special needs planning for families. Vision, financial, legal,
              and communication — a complete plan for your loved one&apos;s lifetime.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-200">Planning</h3>
            <ul className="mt-2 space-y-1.5">
              <li><Link href="/questionnaire" className="text-sm text-brand-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800 rounded">Build Your Plan</Link></li>
              <li><Link href="/programs" className="text-sm text-brand-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800 rounded">Programs</Link></li>
              <li><Link href="/investments" className="text-sm text-brand-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800 rounded">ABLE & Trusts</Link></li>
              <li><Link href="/resources" className="text-sm text-brand-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800 rounded">Resources</Link></li>
              <li><Link href="/resources/organizations" className="text-sm text-brand-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800 rounded">Organizations</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-200">Accessibility</h3>
            <p className="mt-2 text-sm text-brand-200">
              Built for all families. No sign-up required. Works on any device.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-200">Disclaimer</h3>
            <p className="mt-2 text-sm text-brand-200">
              Reference only. Programs and rules change. Check official sources and consider a qualified advisor.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-brand-700 pt-4 text-center text-xs text-brand-300">
          © {new Date().getFullYear()} HLPRZ. Free to use. No paywall.
        </div>
      </div>
    </footer>
  );
}
