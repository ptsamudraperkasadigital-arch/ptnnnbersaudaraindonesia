import { Package, HeartHandshake, HardHat, MapPin, Users2, Star } from "lucide-react";
import { motion } from "motion/react";

const ADVANTAGES = [
  { icon: Package, title: "Unit & Produk Siap", desc: "Unit dan produk siap mendukung kebutuhan proyek Anda tanpa waktu tunggu yang panjang." },
  { icon: HeartHandshake, title: "Layanan Profesional & Responsif", desc: "Tim kami berkomitmen memberikan respons cepat dan solusi tepat untuk setiap kebutuhan klien." },
  { icon: HardHat, title: "Cocok untuk Tambang & Konstruksi", desc: "Peralatan dan layanan kami dirancang khusus untuk memenuhi standar industri tambang dan konstruksi." },
  { icon: MapPin, title: "Lokasi Strategis Balikpapan", desc: "Berlokasi di Balikpapan — pusat logistik Kalimantan Timur, kami dapat melayani proyek di seluruh wilayah." },
  { icon: Users2, title: "Dipercaya Client Perusahaan Besar", desc: "Telah dipercaya oleh berbagai perusahaan besar di sektor tambang, logistik, dan industri Kalimantan." },
  { icon: Star, title: "Kualitas, Kecepatan & Kepercayaan", desc: "Tiga pilar utama kami: kualitas produk, kecepatan respons, dan kepercayaan jangka panjang." },
];

export function AdvantagesSection() {
  return (
    <section className="py-24 lg:py-32" style={{ background: "#0D1B2A" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
        >
          <div
            className="inline-flex items-center gap-2 mb-4 px-3 py-1.5"
            style={{ background: "rgba(214,40,40,0.12)", border: "1px solid rgba(214,40,40,0.3)", borderRadius: "2px" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#D62828" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.1em", color: "#FDA4A4", textTransform: "uppercase" }}>
              Keunggulan Kami
            </span>
          </div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: "1.1", color: "#fff", letterSpacing: "-0.01em" }}>
            Mengapa Memilih{" "}
            <span style={{ color: "#D62828" }}>PT NNN Bersaudara?</span>
          </h2>
          <div className="mx-auto mt-4" style={{ width: "48px", height: "3px", background: "#D62828" }} />
          <p className="mt-5 max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: "1.7", color: "#64748B" }}>
            Kami hadir dengan komitmen penuh untuk mendukung operasional proyek Anda — dari peralatan berkualitas hingga layanan purna jual.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.06)" }}>
          {ADVANTAGES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="p-8 group transition-colors duration-200"
              style={{ background: "#0D1B2A" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(214,40,40,0.06)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0D1B2A"; }}
            >
              <div className="w-12 h-12 mb-5 flex items-center justify-center rounded-sm" style={{ background: "rgba(214,40,40,0.1)", border: "1px solid rgba(214,40,40,0.2)" }}>
                <Icon size={22} style={{ color: "#D62828" }} />
              </div>
              <div className="mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "11px", letterSpacing: "0.15em", color: "#C9A84C", textTransform: "uppercase" }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F1F5F9", lineHeight: "1.2", letterSpacing: "0.01em" }}>
                {title}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13.5px", lineHeight: "1.7", color: "#64748B" }}>
                {desc}
              </p>
              <div className="mt-5" style={{ width: "24px", height: "2px", background: "#D62828" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
