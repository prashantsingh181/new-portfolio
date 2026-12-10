import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { whatsappUrl } from "@/data/profile";

const EMAIL = "prashant.singh181@gmail.com";

const socials = [
  { label: "GitHub", href: "https://github.com/prashantsingh181" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/prashantsingh181/" },
  { label: "WhatsApp", href: whatsappUrl },
  { label: "Email", href: `mailto:${EMAIL}` },
];

export default function Contact() {
  return (
    <section id="contact" className="section relative z-10 border-t border-line">
      <div className="container-page">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-xl border border-line p-6 sm:p-10 md:p-16">
            {/* soft accent glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent-2-soft blur-3xl" />

            <div className="relative">
              <p className="eyebrow mb-4">Contact</p>
              <h2 className="max-w-lg text-h1 font-semibold text-fg">
                Let&apos;s build something worth shipping.
              </h2>
              <p className="mt-4 max-w-md text-body text-muted">
                I&apos;m open to senior frontend roles at product companies. Copy my
                email, message me on WhatsApp or grab my résumé below.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CopyEmail email={EMAIL} />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 px-6 py-3 text-sm font-medium text-fg transition-colors hover:bg-[#25D366]/20"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  Message on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-accent-bright"
                >
                  Download résumé
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 text-sm text-faint sm:flex-row">
          <p>© 2026 Prashant Singh</p>
          <ul className="flex items-center gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-fg"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
