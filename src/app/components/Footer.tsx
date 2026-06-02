import { MapPin, Mail, Phone } from "lucide-react";
import logoImg from "../../imports/logo_pt_nnn_only.jpg";

const WA_URL = `https://wa.me/6282165429971`;

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Client", href: "#client" },
  { label: "Kontak", href: "#kontak" },
];

const SERVICES = [
  "Penjualan Pipa HDPE",
  "Penyewaan Pipa HDPE",
  "Rental Pompa Dewatering",
  "Rental Pompa Lumpur",
  "Transportasi Proyek",
];

const scrollTo = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

export function Footer() {
  return (
    <footer style={{ background: "#0D1B2A", borderTop: "3px solid #D62828" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded overflow-hidden flex items-center justify-center" style={{ background: "#fff" }}>
                <img src={logoImg} alt="PT NNN Bersaudara Indonesia" className="w-full h-full object-contain" />
              </div>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "16px", color: "#fff", lineHeight: "1.1", letterSpacing: "0.04em" }}>
                  PT NNN BERSAUDARA
                </div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "11px", color: "#C9A84C", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  INDONESIA
                </div>
              </div>
            </div>
            <p className="mb-5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "13.5px", lineHeight: "1.8", color: "#64748B" }}>
              Penjualan & Penyewaan Pipa HDPE · Rental Pompa Dewatering · Rental Pompa Lumpur · Transportasi Proyek
            </p>
            <p className="mb-6" style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", lineHeight: "1.75", color: "#475569" }}>
              Mitra terpercaya untuk kebutuhan operasional industri, pertambangan, konstruksi, dan infrastruktur di Kalimantan Timur.
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded transition-colors"
              style={{ background: "#D62828", color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "13px", textDecoration: "none" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#B91C1C"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#D62828"; }}
            >
              <Phone size={13} />
              Hubungi via WhatsApp
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="mb-5"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "14px", color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", borderLeft: "2px solid #D62828", paddingLeft: "10px" }}
            >
              Navigasi
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-left transition-colors duration-200"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "13.5px", color: "#64748B", background: "none", border: "none", cursor: "pointer", padding: 0 }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C9A84C"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#64748B"; }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Contact */}
          <div>
            <h4
              className="mb-5"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "14px", color: "#fff", letterSpacing: "0.12em", textTransform: "uppercase", borderLeft: "2px solid #D62828", paddingLeft: "10px" }}
            >
              Layanan
            </h4>
            <ul className="flex flex-col gap-2.5">
              {SERVICES.map((svc) => (
                <li key={svc}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13.5px", color: "#64748B" }}>
                    {svc}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              {[
                { icon: MapPin, text: "Balikpapan, Kalimantan Timur 76124" },
                { icon: Mail, text: "Sales@ptnnnbersaudaraindonesia.com", href: "mailto:Sales@ptnnnbersaudaraindonesia.com" },
                { icon: Phone, text: "+62 821-6542-9971", href: WA_URL },
              ].map(({ icon: Icon, text, href }) => (
                <div key={text} className="flex items-start gap-2.5">
                  <Icon size={13} style={{ color: "#D62828", marginTop: "2px", flexShrink: 0 }} />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "12.5px", color: "#64748B", textDecoration: "none", lineHeight: "1.5" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C9A84C"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#64748B"; }}
                    >
                      {text}
                    </a>
                  ) : (
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12.5px", color: "#64748B", lineHeight: "1.5" }}>
                      {text}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#374151" }}>
            Copyright © 2026 PT NNN Bersaudara Indonesia. All Rights Reserved.
          </span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#374151" }}>
            Balikpapan, Kalimantan Timur, Indonesia
          </span>
        </div>
      </div>
    </footer>
  );
}
