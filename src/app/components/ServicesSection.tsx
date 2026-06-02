import { GitBranch, Droplets, Waves, Truck, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import imgHDPE from "../../imports/WhatsApp_Image_2026-05-28_at_20.11.07.jpeg";
import imgDewatering from "../../imports/WhatsApp_Image_2026-05-28_at_20.03.26.jpeg";
import imgLumpur from "../../imports/WhatsApp_Image_2026-05-28_at_20.00.49.jpeg";
import imgTransport from "../../imports/WhatsApp_Image_2026-05-28_at_20.01.08.jpeg";

const WA_URL = `https://wa.me/6282165429971`;

const SERVICES = [
  {
    icon: GitBranch,
    title: "Penjualan & Penyewaan Pipa HDPE",
    desc: "Menyediakan pipa HDPE untuk kebutuhan proyek, pertambangan, konstruksi, saluran air, dan kebutuhan industri dengan berbagai ukuran dan spesifikasi.",
    image: imgHDPE,
    accent: "#D62828",
  },
  {
    icon: Droplets,
    title: "Rental Pompa Dewatering",
    desc: "Solusi pompa dewatering untuk pengeringan area kerja, tambang, proyek konstruksi, dan pengendalian air dengan unit terawat dan operator berpengalaman.",
    image: imgDewatering,
    accent: "#0D1B2A",
  },
  {
    icon: Waves,
    title: "Rental Pompa Lumpur",
    desc: "Menyediakan pompa lumpur untuk pemindahan lumpur, slurry, dan material cair berat di area proyek maupun tambang dengan performa optimal.",
    image: imgLumpur,
    accent: "#C9A84C",
  },
  {
    icon: Truck,
    title: "Transportasi Proyek",
    desc: "Mendukung mobilisasi barang, alat, dan material proyek dengan armada transportasi NNN Bersaudara yang aman, efisien, dan terpercaya.",
    image: imgTransport,
    accent: "#D62828",
  },
];

export function ServicesSection() {
  return (
    <section id="layanan" className="py-24 lg:py-32" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <div
              className="inline-flex items-center gap-2 mb-4 px-3 py-1.5"
              style={{ background: "rgba(214,40,40,0.08)", border: "1px solid rgba(214,40,40,0.2)", borderRadius: "2px" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#D62828" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.1em", color: "#D62828", textTransform: "uppercase" }}>
                Layanan Kami
              </span>
            </div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: "1.1", color: "#0D1B2A", letterSpacing: "-0.01em" }}>
              Solusi Lengkap untuk{" "}
              <span style={{ color: "#D62828" }}>Kebutuhan Industri</span>
            </h2>
            <div className="mt-3" style={{ width: "48px", height: "3px", background: "#D62828" }} />
          </motion.div>

          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-3 rounded transition-colors flex-shrink-0"
            style={{ border: "1.5px solid #0D1B2A", color: "#0D1B2A", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "13px", textDecoration: "none" }}
            onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "#0D1B2A"; el.style.color = "#fff"; }}
            onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "transparent"; el.style.color = "#0D1B2A"; }}
          >
            Konsultasi Kebutuhan <ArrowRight size={14} />
          </a>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true, amount: 0.2 }}
                className="group relative flex flex-col overflow-hidden rounded-sm"
                style={{ background: "#fff", border: "1px solid #E5E7EB", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", transition: "transform 0.25s, box-shadow 0.25s" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.12)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 4px 24px rgba(0,0,0,0.06)"; }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: "180px" }}>
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(13,27,42,0.7) 0%, rgba(13,27,42,0.1) 60%)" }} />
                  <div className="absolute bottom-3 left-4 w-10 h-10 rounded flex items-center justify-center" style={{ background: svc.accent }}>
                    <Icon size={18} color="#fff" />
                  </div>
                  <span className="absolute top-3 right-4" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "36px", color: "rgba(255,255,255,0.12)", lineHeight: 1 }}>
                    0{i + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col p-5">
                  <div className="mb-2" style={{ height: "2px", width: "28px", background: svc.accent }} />
                  <h3 className="mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "17px", lineHeight: "1.25", color: "#0D1B2A", letterSpacing: "0.01em" }}>
                    {svc.title}
                  </h3>
                  <p className="flex-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", lineHeight: "1.7", color: "#6B7280" }}>
                    {svc.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
