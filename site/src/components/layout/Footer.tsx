import Link from "next/link";
import { Mail } from "lucide-react";
import { navItems, siteConfig } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";

const caseLinks = [
  { label: "Geminis Beauty", href: "/casos/geminis" },
  { label: "N4 Sportwear", href: "/casos/n4" },
  { label: "Belle Ame", href: "/casos/belle-ame" },
  { label: "Edu Studio", href: "/casos/edu-studio" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-fg">
            <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-from via-accent-via to-accent-to text-xs font-bold text-white">
              FF
            </span>
            {siteConfig.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {siteConfig.tagline}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <SocialIcon href={siteConfig.socials.instagram} label="Instagram">
              <InstagramIcon className="size-4" />
            </SocialIcon>
            <SocialIcon href={siteConfig.socials.linkedin} label="LinkedIn">
              <LinkedinIcon className="size-4" />
            </SocialIcon>
            <SocialIcon href={`mailto:${siteConfig.email}`} label="Email">
              <Mail className="size-4" />
            </SocialIcon>
          </div>
        </div>

        <FooterColumn title="Navegación" links={navItems.map((n) => ({ label: n.label, href: n.href }))} />
        <FooterColumn title="Casos de éxito" links={caseLinks} />
        <FooterColumn
          title="Contacto"
          links={[
            { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
            { label: "Escribir por WhatsApp", href: siteConfig.whatsappUrl },
            { label: "Agenda una reunión", href: siteConfig.calendlyUrl },
          ]}
        />
      </Container>

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {year} {siteConfig.name}. Todos los derechos reservados.</p>
          <p>Hecho en Costa Rica 🇨🇷</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-medium text-fg">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
    >
      {children}
    </a>
  );
}
