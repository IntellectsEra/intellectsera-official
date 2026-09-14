import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.asset.json";

const company = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "Clients", to: "/clients" },
  { label: "Contact Us", to: "/contact" },
] as const;

const products = [
  "SmartHours",
  "ERP",
  "CRM",
  "LMS",
  "E-Commerce",
  "Tamil Origin",
  "Intellects Choice",
  "FitShort",
];

const services = [
  "Branding",
  "Websites",
  "Mobile Apps",
  "Web Apps",
  "B2B & B2C Lead Generation",
  "Ad Shoot",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-5 pb-10 pt-20 md:px-8">
      <div className="glass-panel mx-auto max-w-6xl rounded-3xl p-8 md:p-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img
              src={logo.url}
              alt="Intellectsera Technologies"
              width={200}
              height={50}
              loading="lazy"
              className="h-11 w-auto rounded-md"
            />
            <p className="eyebrow mt-6">Technology. Branding. Growth.</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              We build brands, software solutions, digital products and growth systems
              designed to help businesses move forward.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.22em] text-teal">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {company.map((c) => (
                <li key={c.label}>
                  <Link to={c.to} className="transition-colors hover:text-foreground">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.22em] text-teal">
              Products
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {products.map((p) => (
                <li key={p}>
                  <Link to="/products" className="transition-colors hover:text-foreground">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.22em] text-teal">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="transition-colors hover:text-foreground">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-glass-border pt-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Let's Talk</p>
            <p className="mt-2 font-display text-xl">Intellectsera Technologies</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex rounded-full bg-teal px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-shadow hover:teal-glow"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Intellectsera Technologies. All rights reserved.
      </p>
    </footer>
  );
}
