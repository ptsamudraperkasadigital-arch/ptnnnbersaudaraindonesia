import { CheckCircle2, MapPin, Zap, Users, Award } from "lucide-react";
import { motion } from "motion/react";
import imgAbout from "../../imports/WhatsApp_Image_2026-05-28_at_20.10.33.jpeg";

const highlights = [
  { icon: MapPin, text: "Berbasis di Balikpapan, Kalimantan Timur" },
  { icon: Zap, text: "Mendukung sektor tambang & industri" },
  { icon: CheckCircle2, text: "Layanan cepat dan responsif" },
  { icon: Award, text: "Profesional dan terpercaya" },
];

export function AboutSection() {
  return (
    <section id="tentang" className="py-24 lg:py-32" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div
              className="relative rounded overflow-hidden"
              style={{ boxShadow: "0 24px 80px rgba(13,27,42,0.18)" }}
            >
              <img
                src={imgAbout}
                alt="Unit pompa CAT PT NNN Bersaudara Indonesia"
                className="w-full object-cover"
                style={{ height: "420px" }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{ background: "linear-gradient(0deg, rgba(13,27,42,0.92) 0%, transparent 100%)" }}
              >
                <div className="flex items-center gap-2">
                  <Users size={15} style={{ color: "#C9A84C" }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#E2E8F0", fontWeight: 500 }}>
                    Unit pompa industri siap operasi di lapangan
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -top-3 -left-3 w-12 h-12" style={{ borderTop: "3px solid #D62828", borderLeft: "3px solid #D62828" }} />
            <div className="absolute -bottom-3 -right-3 w-12 h-12" style={{ borderBottom: "3px solid #C9A84C", borderRight: "3px solid #C9A84C" }} />
          </motion.div>

          {/* Text */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div
              className="inline-flex items-center gap-2 mb-4 px-3 py-1.5"
              style={{ background: "rgba(214,40,40,0.08)", border: "1px solid rgba(214,40,40,0.2)", borderRadius: "2px" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#D62828" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.1em", color: "#D62828", textTransform: "uppercase" }}>
                Tentang Kami
              </span>
            </div>

            <h2
              className="mb-3"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: "1.1", color: "#0D1B2A", letterSpacing: "-0.01em" }}
            >
              Mitra Terpercaya untuk
              <br />
              <span style={{ color: "#D62828" }}>Operasional Industri</span>
            </h2>

            <div className="mb-6" style={{ width: "48px", height: "3px", background: "#D62828" }} />

            <p
              className="mb-8"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "15px", lineHeight: "1.85", color: "#4B5563" }}
            >
              PT NNN Bersaudara Indonesia adalah perusahaan berbasis di Balikpapan,
              Kalimantan Timur, yang bergerak di bidang penjualan dan penyewaan pipa HDPE,
              rental pompa dewatering, pompa lumpur, serta layanan transportasi. Kami
              mendukung kebutuhan operasional industri, pertambangan, konstruksi, dan
              infrastruktur dengan layanan yang responsif, profesional, dan terpercaya.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-3.5 rounded"
                  style={{ background: "#fff", border: "1px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
                >
                  <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0" style={{ background: "rgba(214,40,40,0.08)" }}>
                    <Icon size={15} style={{ color: "#D62828" }} />
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 500, color: "#1E293B", lineHeight: "1.4" }}>
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
