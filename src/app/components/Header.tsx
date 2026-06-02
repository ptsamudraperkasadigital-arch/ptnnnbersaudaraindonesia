import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import logoImg from "../../imports/logo_pt_nnn_only.jpg";

const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Tentang Kami", href: "#tentang", id: "tentang" },
  { label: "Layanan", href: "#layanan", id: "layanan" },
  { label: "Galeri", href: "#galeri", id: "galeri" },
  { label: "Client", href: "#client", id: "client" },
  { label: "Kontak", href: "#kontak", id: "kontak" },
];

const WA_URL = `https://wa.me/6282165429971`;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(13,27,42,0.97)" : "rgba(13,27,42,0.88)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(214,40,40,0.25)" : "none",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between" style={{ height: "72px" }}>
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded overflow-hidden flex items-center justify-center" style={{ background: "#fff" }}>
                <img src={logoImg} alt="PT NNN Bersaudara Indonesia" className="w-full h-full object-contain" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ background: "#D62828" }} />
            </div>
            <div className="hidden sm:block">
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "15px", letterSpacing: "0.05em", color: "#fff", lineHeight: "1.1" }}>
                PT NNN BERSAUDARA
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.12em", color: "#C9A84C", textTransform: "uppercase" }}>
                INDONESIA
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                  className="relative py-1 text-sm font-medium tracking-wide transition-colors duration-200"
                  style={{
                    color: isActive ? "#fff" : "#94A3B8",
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: "0.03em",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className="absolute -bottom-1 left-0 right-0 transition-all duration-300"
                    style={{
                      height: "2px",
                      background: "#D62828",
                      transform: isActive ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left",
                    }}
                  />
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded transition-all duration-200"
              style={{ background: "#D62828", color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.04em", textDecoration: "none" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#B91C1C"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#D62828"; }}
            >
              <Phone size={14} />
              Hubungi Kami
            </a>
            <button
              className="lg:hidden p-2 rounded"
              style={{ color: "#fff", background: "none", border: "none", cursor: "pointer" }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t" style={{ background: "#0D1B2A", borderColor: "rgba(214,40,40,0.2)" }}>
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                  className="py-2.5 text-sm font-medium border-b transition-colors"
                  style={{
                    color: isActive ? "#D62828" : "#CBD5E0",
                    fontFamily: "'Inter', sans-serif",
                    borderColor: "rgba(255,255,255,0.05)",
                    textDecoration: "none",
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 py-3 rounded"
              style={{ background: "#D62828", color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "14px", textDecoration: "none" }}
            >
              <Phone size={15} />
              Hubungi Kami via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
