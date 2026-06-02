import { useState } from "react";
import { MapPin, Mail, Phone, Send, CheckCircle2 } from "lucide-react";

const WA_NUMBER = "6282165429971";

const SERVICE_OPTIONS = [
  "Penjualan Pipa HDPE",
  "Penyewaan Pipa HDPE",
  "Rental Pompa Dewatering",
  "Rental Pompa Lumpur",
  "Transportasi Proyek",
  "Konsultasi Umum",
];

export function ContactSection() {
  const [form, setForm] = useState({
    nama: "",
    perusahaan: "",
    whatsapp: "",
    layanan: "",
    pesan: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Halo PT NNN Bersaudara Indonesia,\n\nNama: ${form.nama}\nPerusahaan: ${form.perusahaan}\nWhatsApp: ${form.whatsapp}\nLayanan: ${form.layanan}\n\nPesan:\n${form.pesan}`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ nama: "", perusahaan: "", whatsapp: "", layanan: "", pesan: "" });
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    fontFamily: "'Inter', sans-serif",
    fontSize: "14px",
    color: "#1E293B",
    background: "#F8FAFC",
    border: "1px solid #E5E7EB",
    borderRadius: "2px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="kontak" className="py-24 lg:py-32" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 mb-4 px-3 py-1.5"
            style={{
              background: "rgba(214,40,40,0.08)",
              border: "1px solid rgba(214,40,40,0.2)",
              borderRadius: "2px",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#D62828" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "11px",
                letterSpacing: "0.1em",
                color: "#D62828",
                textTransform: "uppercase",
              }}
            >
              Kontak
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              lineHeight: "1.1",
              color: "#0D1B2A",
              letterSpacing: "-0.01em",
            }}
          >
            Hubungi Kami{" "}
            <span style={{ color: "#D62828" }}>Sekarang</span>
          </h2>
          <div
            className="mx-auto mt-3"
            style={{ width: "48px", height: "3px", background: "#D62828" }}
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div
            className="lg:col-span-3 p-8 rounded-sm"
            style={{
              background: "#fff",
              border: "1px solid #E5E7EB",
              boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
            }}
          >
            <h3
              className="mb-6"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: "22px",
                color: "#0D1B2A",
                letterSpacing: "0.02em",
              }}
            >
              Kirim Pesan
            </h3>

            {submitted && (
              <div
                className="mb-5 flex items-center gap-3 px-4 py-3 rounded-sm"
                style={{
                  background: "rgba(22,163,74,0.08)",
                  border: "1px solid rgba(22,163,74,0.3)",
                }}
              >
                <CheckCircle2 size={18} style={{ color: "#16A34A" }} />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13.5px",
                    color: "#15803D",
                    fontWeight: 500,
                  }}
                >
                  Pesan terkirim! Anda akan diarahkan ke WhatsApp kami.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#374151",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Nama <span style={{ color: "#D62828" }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="nama"
                    required
                    placeholder="Nama lengkap Anda"
                    value={form.nama}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "#0D1B2A"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#374151",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Nama Perusahaan <span style={{ color: "#D62828" }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="perusahaan"
                    required
                    placeholder="Nama perusahaan Anda"
                    value={form.perusahaan}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "#0D1B2A"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; }}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#374151",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Nomor WhatsApp <span style={{ color: "#D62828" }}>*</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    placeholder="Contoh: 08xx-xxxx-xxxx"
                    value={form.whatsapp}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "#0D1B2A"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#374151",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Kebutuhan Layanan
                  </label>
                  <select
                    name="layanan"
                    value={form.layanan}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => { e.target.style.borderColor = "#0D1B2A"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; }}
                  >
                    <option value="">Pilih layanan...</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#374151",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Pesan <span style={{ color: "#D62828" }}>*</span>
                </label>
                <textarea
                  name="pesan"
                  required
                  rows={4}
                  placeholder="Jelaskan kebutuhan proyek atau pertanyaan Anda..."
                  value={form.pesan}
                  onChange={handleChange}
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) => { e.target.style.borderColor = "#0D1B2A"; }}
                  onBlur={(e) => { e.target.style.borderColor = "#E5E7EB"; }}
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2.5 py-3.5 px-6 rounded mt-1 transition-all duration-200"
                style={{
                  background: "#D62828",
                  color: "#fff",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.03em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#B91C1C";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#D62828";
                }}
              >
                <Send size={15} />
                Kirim Pesan via WhatsApp
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div
              className="p-7 rounded-sm"
              style={{
                background: "#0D1B2A",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="mb-4"
                style={{ height: "3px", width: "36px", background: "#D62828" }}
              />
              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                PT NNN BERSAUDARA INDONESIA
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  color: "#64748B",
                  lineHeight: "1.6",
                  letterSpacing: "0.04em",
                }}
              >
                Penjualan & Penyewaan Pipa HDPE · Rental Pompa Dewatering · Rental Pompa Lumpur · Transportasi
              </p>
            </div>

            {[
              {
                icon: MapPin,
                label: "Alamat",
                value:
                  "JL. DR SUTOMO NO. 71, RT 006, RW 000, Sumber Rejo, Balikpapan Tengah, Kota Balikpapan, Kalimantan Timur 76124",
              },
              {
                icon: Mail,
                label: "Email",
                value: "Sales@ptnnnbersaudaraindonesia.com",
                href: "mailto:Sales@ptnnnbersaudaraindonesia.com",
              },
              {
                icon: Phone,
                label: "Telepon / WhatsApp",
                value: "+62 821-6542-9971",
                href: `https://wa.me/${WA_NUMBER}`,
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-5 rounded-sm"
                style={{
                  background: "#fff",
                  border: "1px solid #E5E7EB",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(214,40,40,0.08)" }}
                >
                  <Icon size={15} style={{ color: "#D62828" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      color: "#9CA3AF",
                      textTransform: "uppercase",
                      marginBottom: "3px",
                    }}
                  >
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13.5px",
                        fontWeight: 500,
                        color: "#0D1B2A",
                        lineHeight: "1.5",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#D62828"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#0D1B2A"; }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13.5px",
                        fontWeight: 500,
                        color: "#0D1B2A",
                        lineHeight: "1.5",
                        margin: 0,
                      }}
                    >
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
