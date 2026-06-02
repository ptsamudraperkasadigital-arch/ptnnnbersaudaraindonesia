import { Building2 } from "lucide-react";
import { motion } from "motion/react";
import logoArta from "../../imports/logo_PT_Arta_Daya_Taruna.jpg";
import logoHilcon from "../../imports/logo_pt_hillconn.png";
import logoThriveni from "../../imports/logo_triveni.jpg";
import logoTKL from "../../imports/PT_Trans_Kaltim_Logistik_logo_png.png";

const CLIENTS = [
  {
    name: "PT Hilcon Jaya Sakti",
    sector: "Konstruksi & Infrastruktur",
    logo: logoHilcon,
    logoBg: "#fff",
    logoPadding: "16px 20px",
  },
  {
    name: "PT Thriveni Indo Mining",
    sector: "Pertambangan",
    logo: logoThriveni,
    logoBg: "#CC1C1C",
    logoPadding: "12px 16px",
  },
  {
    name: "PT Arta Daya Taruna",
    sector: "Industri & Energi",
    logo: logoArta,
    logoBg: "#fff",
    logoPadding: "10px",
  },
  {
    name: "PT Trans Kaltim Logistik",
    sector: "Logistik & Transportasi",
    logo: logoTKL,
    logoBg: "#fff",
    logoPadding: "8px",
  },
];

export function ClientsSection() {
  return (
    <section id="client" className="py-24 lg:py-32" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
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
              Client Kami
            </span>
          </div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: "1.1", color: "#0D1B2A", letterSpacing: "-0.01em" }}>
            Dipercaya oleh{" "}
            <span style={{ color: "#D62828" }}>Perusahaan Terkemuka</span>
          </h2>
          <div className="mx-auto mt-3" style={{ width: "48px", height: "3px", background: "#D62828" }} />
          <p className="mt-5 max-w-lg mx-auto" style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: "1.7", color: "#6B7280" }}>
            Dipercaya oleh berbagai perusahaan di sektor pertambangan, logistik, dan industri di Kalimantan Timur.
          </p>
        </motion.div>

        {/* Client cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENTS.map((client, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative flex flex-col rounded-sm overflow-hidden"
              style={{
                background: "#fff",
                border: "1px solid #E5E7EB",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "0 16px 40px rgba(13,27,42,0.12)";
                el.style.borderColor = "rgba(214,40,40,0.3)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
                el.style.borderColor = "#E5E7EB";
              }}
            >
              {/* Red top accent */}
              <div className="absolute top-0 left-0 right-0" style={{ height: "3px", background: "#D62828" }} />

              {/* Logo area */}
              <div
                className="flex items-center justify-center"
                style={{
                  background: client.logoBg,
                  height: "130px",
                  padding: client.logoPadding,
                }}
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain"
                  style={{ maxHeight: "90px" }}
                />
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "#F3F4F6" }} />

              {/* Info */}
              <div className="px-5 py-4">
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "13.5px", color: "#0D1B2A", lineHeight: "1.35", marginBottom: "4px" }}>
                  {client.name}
                </h3>
                <div className="flex items-center gap-1.5">
                  <Building2 size={11} style={{ color: "#6B7280", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11.5px", color: "#6B7280" }}>
                    {client.sector}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 py-6 px-8 rounded-sm"
          style={{ background: "#0D1B2A", border: "1px solid rgba(201,168,76,0.2)" }}
        >
          <div
            className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)" }}
          >
            <Building2 size={18} style={{ color: "#C9A84C" }} />
          </div>
          <p className="text-center sm:text-left" style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#94A3B8", lineHeight: "1.6" }}>
            Bergabunglah bersama{" "}
            <strong style={{ color: "#fff" }}>perusahaan-perusahaan terkemuka</strong>{" "}
            yang telah mempercayakan kebutuhan operasional mereka kepada PT NNN Bersaudara Indonesia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
