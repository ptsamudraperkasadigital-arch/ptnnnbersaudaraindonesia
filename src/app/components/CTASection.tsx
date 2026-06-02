import { ArrowRight, PhoneCall } from "lucide-react";
import { motion } from "motion/react";
import imgCTA from "../../imports/WhatsApp_Image_2026-05-28_at_20.02.40.jpeg";

const WA_URL = `https://wa.me/6282165429971?text=Halo%20PT%20NNN%20Bersaudara%20Indonesia%2C%20saya%20ingin%20konsultasi%20kebutuhan%20proyek%20kami.`;

export function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background — pontoon pump real photo */}
      <div
        className="absolute inset-0 z-0"
        style={{ backgroundImage: `url(${imgCTA})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{ background: "linear-gradient(135deg, rgba(13,27,42,0.96) 0%, rgba(13,27,42,0.88) 100%)" }}
      />
      <div className="absolute top-0 left-0 right-0 z-20" style={{ height: "3px", background: "#D62828" }} />
      <div className="absolute right-0 top-0 bottom-0 z-10 w-1/3 opacity-10" style={{ background: "linear-gradient(135deg, transparent, #D62828)" }} />

      <div className="relative z-20 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2"
            style={{ background: "rgba(214,40,40,0.15)", border: "1px solid rgba(214,40,40,0.4)", borderRadius: "2px" }}
          >
            <PhoneCall size={13} style={{ color: "#FDA4A4" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.12em", color: "#FDA4A4", textTransform: "uppercase" }}>
              Siap Membantu Anda
            </span>
          </div>

          <h2
            className="mb-6"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: "1.1", color: "#fff", letterSpacing: "-0.01em" }}
          >
            Butuh Pipa HDPE, Pompa Dewatering,{" "}
            <span style={{ color: "#D62828" }}>Pompa Lumpur,</span> atau{" "}
            Transportasi untuk Proyek Anda?
          </h2>

          <div className="mx-auto mb-7" style={{ width: "48px", height: "3px", background: "#D62828" }} />

          <p
            className="mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: "1.8", color: "#94A3B8" }}
          >
            Hubungi PT NNN Bersaudara Indonesia untuk konsultasi kebutuhan proyek,
            penyewaan unit, dan penawaran terbaik. Tim kami siap merespons dengan cepat.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded transition-all duration-200"
              style={{ background: "#D62828", color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "15px", textDecoration: "none", boxShadow: "0 8px 32px rgba(214,40,40,0.5)" }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#B91C1C"; el.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#D62828"; el.style.transform = "translateY(0)"; }}
            >
              Hubungi Sales Kami <ArrowRight size={16} />
            </a>
            <a
              href="tel:+6282165429971"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded transition-all duration-200"
              style={{ background: "transparent", color: "#fff", border: "1.5px solid rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "15px", textDecoration: "none" }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#fff"; el.style.background = "rgba(255,255,255,0.07)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.3)"; el.style.background = "transparent"; }}
            >
              <PhoneCall size={15} />
              +62 821-6542-9971
            </a>
          </div>

          <p className="mt-8" style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#475569" }}>
            Respons cepat · Profesional · Terpercaya sejak awal berdiri
          </p>
        </motion.div>
      </div>
    </section>
  );
}
