import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const TESTIMONIALS = [
  {
    quote:
      "PT NNN Bersaudara Indonesia sangat responsif dalam mendukung kebutuhan pompa dewatering proyek kami. Unit tiba tepat waktu dan kondisinya prima. Tim mereka juga siap membantu di lapangan.",
    name: "Procurement Manager",
    company: "PT Hilcon Jaya Sakti",
    sector: "Konstruksi & Infrastruktur",
    initial: "HJS",
  },
  {
    quote:
      "Kami mengandalkan PT NNN Bersaudara untuk kebutuhan pipa HDPE dan rental pompa lumpur di site tambang kami. Pelayanan mereka profesional, harga kompetitif, dan pengiriman selalu tepat jadwal.",
    name: "Site Operation Manager",
    company: "PT Thriveni Indo Mining",
    sector: "Pertambangan",
    initial: "TIM",
  },
  {
    quote:
      "Layanan transportasi proyek dari NNN Bersaudara sangat membantu mobilisasi alat berat kami. Armada mereka terawat dan tim driver mereka berpengalaman dalam pengiriman muatan proyek.",
    name: "Logistik & Supply Chain",
    company: "PT Trans Kaltim Logistik",
    sector: "Logistik & Transportasi",
    initial: "TKL",
  },
  {
    quote:
      "Kebutuhan pompa dewatering untuk site kami selalu bisa dipenuhi oleh PT NNN Bersaudara Indonesia dengan cepat. Mereka benar-benar mengerti kebutuhan industri dan siap beroperasi 24 jam.",
    name: "Project Engineer",
    company: "PT Arta Daya Taruna",
    sector: "Industri & Energi",
    initial: "ADT",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => go(1), 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const restart = (dir: 1 | -1) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    go(dir);
    intervalRef.current = setInterval(() => go(1), 5000);
  };

  const t = TESTIMONIALS[current];

  return (
    <section className="py-24 lg:py-32 overflow-hidden" style={{ background: "#0D1B2A" }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
        >
          <div
            className="inline-flex items-center gap-2 mb-4 px-3 py-1.5"
            style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)", borderRadius: "2px" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#C9A84C" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.1em", color: "#C9A84C", textTransform: "uppercase" }}>
              Apa Kata Client Kami
            </span>
          </div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: "1.1", color: "#fff", letterSpacing: "-0.01em" }}>
            Kepercayaan yang{" "}
            <span style={{ color: "#D62828" }}>Kami Jaga</span>
          </h2>
          <div className="mx-auto mt-3" style={{ width: "48px", height: "3px", background: "#D62828" }} />
        </motion.div>

        {/* Testimonial card */}
        <div className="relative" style={{ minHeight: "280px" }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div
                className="h-full flex flex-col justify-between p-8 md:p-12 rounded-sm"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {/* Quote icon */}
                <Quote size={40} style={{ color: "rgba(214,40,40,0.25)", marginBottom: "16px" }} />

                {/* Quote text */}
                <p
                  className="flex-1 mb-8"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(15px, 1.8vw, 18px)", lineHeight: "1.8", color: "#CBD5E0", fontStyle: "italic" }}
                >
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded flex items-center justify-center flex-shrink-0" style={{ background: "#D62828" }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "13px", color: "#fff", letterSpacing: "0.05em" }}>
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "14px", color: "#fff" }}>
                      {t.name}
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#C9A84C", fontWeight: 500 }}>
                      {t.company}
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B", marginTop: "1px" }}>
                      {t.sector}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  background: i === current ? "#D62828" : "rgba(255,255,255,0.2)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => restart(-1)}
              className="w-10 h-10 rounded flex items-center justify-center transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(214,40,40,0.2)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(214,40,40,0.4)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
            >
              <ChevronLeft size={18} color="#94A3B8" />
            </button>
            <button
              onClick={() => restart(1)}
              className="w-10 h-10 rounded flex items-center justify-center transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(214,40,40,0.2)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(214,40,40,0.4)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
            >
              <ChevronRight size={18} color="#94A3B8" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
