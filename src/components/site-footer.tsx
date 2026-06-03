import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link
            href="/"
            className="text-[20px] font-semibold text-[color:var(--primary)]"
          >
            Celeva
          </Link>
          <p className="mt-4 max-w-sm text-[13px] leading-6 text-(--muted)">
            A premium concierge platform for discovering and booking
            world-class talent for unforgettable events.
          </p>
        </div>
        {[
          ["Company", "About Us", "Careers", "Press"],
          ["Support", "Contact", "Booking Help", "FAQs"],
          ["Legal", "Privacy Policy", "Terms of Service", "Trust"],
        ].map(([title, ...links]) => (
          <div key={title}>
            <h3 className="text-[13px] font-semibold text-[color:var(--ink)]">
              {title}
            </h3>
            <ul className="mt-4 space-y-3">
              {links.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-[13px] text-[color:var(--muted)] transition hover:text-[color:var(--primary)]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[color:var(--border)] py-5 text-center text-[12px] text-[color:var(--muted)]">
        &copy; 2026 Celeva Premium. All rights reserved.
      </div>
    </footer>
  );
}
