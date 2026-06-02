import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import imgHero from "../../imports/WhatsApp_Image_2026-05-28_at_19.59.37__1_.jpeg";

const WA_URL = `https://wa.me/6282165429971`;

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: 4, suffix: "+", label: "Sektor Layanan" },
  { value: 4, suffix: "+", label: "Client Perusahaan Besar" },
  { value: 100, suffix: "%", label: "Komitmen Profesional" },
  { value: 24, suffix: "/7", label: "Responsif & Siap" },
];

function CountUp({ end, suffix, started }: { end: number; suffix: string; started: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const total = 60;
    const timer = setInterval(() => {
      frame++;
      setCount(Math.min(Math.round((frame / total) * end), end));
      if (frame >= total) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, end]);

  return <>{count}{suffix}</>;
}

export function HeroSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsStarted, setStatsStarted] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsStarted(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToServices = () =>
    document.querySelector("#layanan")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative flex flex-col justify-center" style={{ minHeight: "100vh" }}>
      {/* Background — real company photo */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${imgHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center 35%",
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,27,42,0.97) 0%, rgba(13,27,42,0.88) 50%, rgba(13,27,42,0.72) 100%)",
        }}
      />
      {/* Red accent top */}
      <div className="absolute top-0 left-0 right-0 z-20" style={{ height: "3px", background: "#D62828" }} />

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-sm"
            style={{
              background: "rgba(214,40,40,0.15)",
              border: "1px solid rgba(214,40,40,0.4)",
            }}
          >
            <span className="w-2 h-2 rounded-full" style={{ background: "#D62828" }} />
            <span style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "11px",
              letterSpacing: "0.12em", color: "#FDA4A4", textTransform: "uppercase",
            }}>
              Balikpapan, Kalimantan Timur
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
              lineHeight: "1.08",
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
            }}
          >
            Solusi Pipa HDPE,{" "}
            <span style={{ color: "#D62828" }}>Pompa Dewatering,</span>{" "}
            Pompa Lumpur &{" "}
            <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.4)", color: "transparent" }}>
              Transportasi
            </span>{" "}
            untuk Kebutuhan Industri Anda
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ width: "60px", height: "3px", background: "#D62828", originX: 0, marginBottom: "28px" }}
          />

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mb-10 max-w-2xl"
            style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 400,
              fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)", lineHeight: "1.75", color: "#94A3B8",
            }}
          >
            PT NNN Bersaudara Indonesia hadir sebagai mitra terpercaya untuk kebutuhan
            penjualan dan penyewaan pipa HDPE, rental pompa dewatering, pompa lumpur,
            serta transportasi proyek di sektor tambang, konstruksi, dan industri.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded transition-all duration-200"
              style={{
                background: "#D62828", color: "#fff",
                fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "15px",
                textDecoration: "none", boxShadow: "0 8px 32px rgba(214,40,40,0.45)",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#B91C1C"; el.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#D62828"; el.style.transform = "translateY(0)"; }}
            >
              Hubungi Sales Kami <ArrowRight size={16} />
            </a>
            <button
              onClick={scrollToServices}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded transition-all duration-200"
              style={{
                background: "transparent", color: "#fff",
                border: "1.5px solid rgba(255,255,255,0.35)",
                fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "15px", cursor: "pointer",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#fff"; el.style.background = "rgba(255,255,255,0.08)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.35)"; el.style.background = "transparent"; }}
            >
              Lihat Layanan
            </button>
          </motion.div>

          {/* Trust indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center gap-3"
          >
            <ShieldCheck size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#64748B", fontWeight: 500 }}>
              Dipercaya oleh perusahaan tambang, logistik, dan industri.
            </span>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center px-4 py-5"
              style={{ background: "rgba(13,27,42,0.6)" }}
            >
              <span style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "#D62828", lineHeight: 1,
              }}>
                <CountUp end={stat.value} suffix={stat.suffix} started={statsStarted} />
              </span>
              <span className="mt-1 text-center" style={{
                fontFamily: "'Inter', sans-serif", fontSize: "11px",
                color: "#94A3B8", letterSpacing: "0.06em", textTransform: "uppercase",
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1">
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <ChevronDown size={16} className="animate-bounce" style={{ color: "rgba(255,255,255,0.3)" }} />
      </div>
    </section>
  );
}
