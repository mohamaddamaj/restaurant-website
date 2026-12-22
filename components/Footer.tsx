import Link from "next/link";
import SocialIcon from "@/components/SocialIcon";
import { RESTAURANT, whatsappUrl } from "@/data/restaurant";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our Menu" },
  { href: "/reservation", label: "Reserve a Table" },
  { href: "/order", label: "Order Online" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-cta-band">
        <div className="container footer-cta-inner">
          <div>
            <div className="footer-cta-title">Ready for an Unforgettable Evening?</div>
            <p className="footer-cta-sub">Reserve your table now — we&apos;d love to welcome you.</p>
          </div>
          <div className="footer-cta-buttons">
            <Link href="/reservation" className="btn btn-outline btn-lg" id="footer-reserve-btn">
              Reserve a Table
            </Link>
            <Link href="/order" className="btn btn-lg footer-order-btn">
              Order Online
            </Link>
          </div>
        </div>
      </div>

      <div className="container footer-main">
        <div>
          <div className="footer-brand">
            <div className="footer-logo-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8 2 5 5 5 9c0 3.5 2.5 7 7 11 4.5-4 7-7.5 7-11 0-4-3-7-7-7z" fill="white" opacity="0.9" />
              </svg>
            </div>
            <div>
              <div className="footer-brand-name">{RESTAURANT.name}</div>
              <div className="footer-brand-tag">{RESTAURANT.tagline}</div>
            </div>
          </div>
          <p className="footer-desc">
            An elegant dining experience where Mediterranean flavours meet modern culinary artistry.
          </p>
          <div className="footer-social">
            {[
              { href: RESTAURANT.social.instagram, label: "Instagram", icon: "instagram" },
              { href: RESTAURANT.social.facebook, label: "Facebook", icon: "facebook" },
              { href: RESTAURANT.social.twitter, label: "Twitter", icon: "twitter" },
            ].map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="footer-social-link"
              >
                <SocialIcon name={s.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-col-title">Quick Links</h3>
          <ul className="footer-links">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="footer-link">
                  <span className="footer-link-arrow">›</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Opening Hours</h3>
          <div className="footer-hours">
            {RESTAURANT.hours.map((h) => (
              <div key={h.day} className="footer-hours-row">
                <span>{h.day}</span>
                <span className="footer-hours-time">{h.hours}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-col-title">Contact Us</h3>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <span>📍</span>
              <span>{RESTAURANT.address.full}</span>
            </div>
            <div className="footer-contact-item">
              <span>📞</span>
              <a href={`tel:${RESTAURANT.phoneRaw}`}>{RESTAURANT.phone}</a>
            </div>
            <div className="footer-contact-item">
              <span>✉️</span>
              <a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a>
            </div>
          </div>
          <a
            href={whatsappUrl(RESTAURANT.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            id="footer-whatsapp-btn"
            className="footer-whatsapp-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} {RESTAURANT.name}. Demo website for a fictional restaurant.</p>
          <div className="footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
