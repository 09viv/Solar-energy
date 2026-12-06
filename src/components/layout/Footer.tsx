import { useState, type ReactNode } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CONTACT_PLACEHOLDERS,
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
  SOCIAL_CHANNELS,
} from '../../constants/navigation';
import { Logo } from '../common/Logo';

const socialIconMap: Record<(typeof SOCIAL_CHANNELS)[number]['name'], ReactNode> = {
  Instagram: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  Facebook: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  LinkedIn: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  YouTube: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  ),
};

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (channelName: string) => {
    setSocialNotice(
      `Placeholder link: Official Solar Source ${channelName} URL will be linked here prior to production launch.`
    );
  };

  return (
    <footer className="bg-brand-dark text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Solar Source delivers engineered rooftop solar solutions for Indian
              homeowners, housing societies, commercial facilities, and industrial
              enterprises—combining clean design with dependable lifecycle care.
            </p>

            {/* Social Media */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                {SOCIAL_CHANNELS.map((channel) => (
                  <button
                    key={channel.name}
                    type="button"
                    onClick={() => handleSocialClick(channel.name)}
                    aria-label={`Solar Source on ${channel.label} (placeholder)`}
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-brand-yellow hover:text-brand-dark text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
                  >
                    {socialIconMap[channel.name]}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p
                  role="status"
                  className="text-xs text-brand-yellow bg-white/5 border border-white/10 rounded-lg px-3 py-2"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>Address: {CONTACT_PLACEHOLDERS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>Phone: {CONTACT_PLACEHOLDERS.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>Email: {CONTACT_PLACEHOLDERS.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {currentYear} Solar Source. All rights reserved. (Phase 1 Frontend
            Demonstration)
          </p>
          <div className="flex items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
