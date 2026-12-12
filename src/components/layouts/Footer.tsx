
import Link from "next/link";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ozioma-marylinda/",
  },
  {
    label: "X",
    href: "https://x.com/OziomaMarylinda",
  },
  {
    label: "Email",
    href: "mailto:oziomamarylinda@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0D14] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Personal introduction */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight"
            >
              Ozioma Marylinda<span className="text-blue-500"></span>
            </Link>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Frontend developer building clean, responsive, and
              user-friendly digital experiences that solve
              real-world problems.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-5 flex flex-col items-start gap-3"
            >
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 transition-colors hover:text-blue-400"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h2>

            <div className="mt-5 flex flex-col items-start gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={
                    link.label === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="text-sm text-gray-400 transition-colors hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Ozioma Marylinda. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/privacy-policy"
              className="text-sm text-gray-400 transition-colors hover:text-blue-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-of-use"
              className="text-sm text-gray-400 transition-colors hover:text-blue-400"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
