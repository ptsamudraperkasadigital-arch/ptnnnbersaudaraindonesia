import { MapPin, Navigation, Globe } from "lucide-react";

export function ServiceAreaSection() {
  return (
    <section className="py-24 lg:py-32" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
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
                Area Layanan
              </span>
            </div>

            <h2
              className="mb-3"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                lineHeight: "1.1",
                color: "#0D1B2A",
                letterSpacing: "-0.01em",
              }}
            >
              Melayani Seluruh Wilayah{" "}
              <span style={{ color: "#D62828" }}>Kalimantan Timur</span>
            </h2>

            <div className="mb-6" style={{ width: "48px", height: "3px", background: "#D62828" }} />

            <p
              className="mb-8"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                lineHeight: "1.85",
                color: "#4B5563",
              }}
            >
              Berbasis di Balikpapan, Kalimantan Timur, PT NNN Bersaudara Indonesia
              siap mendukung kebutuhan proyek dan industri di wilayah Kalimantan
              Timur dan sekitarnya — dari area tambang hingga kawasan infrastruktur
              dan konstruksi.
            </p>

            {/* Location details */}
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Kantor Pusat",
                  value: "JL. DR SUTOMO NO. 71, Sumber Rejo, Balikpapan Tengah",
                },
                {
                  icon: Navigation,
                  label: "Jangkauan Layanan",
                  value: "Kalimantan Timur & Wilayah Sekitarnya",
                },
                {
                  icon: Globe,
                  label: "Sektor Utama",
                  value: "Tambang, Konstruksi, Industri, Logistik & Infrastruktur",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(214,40,40,0.08)", border: "1px solid rgba(214,40,40,0.15)" }}
                  >
                    <Icon size={15} style={{ color: "#D62828" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        color: "#6B7280",
                        textTransform: "uppercase",
                        marginBottom: "2px",
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#1E293B",
                        lineHeight: "1.5",
                      }}
                    >
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map visual */}
          <div className="relative">
            <div
              className="relative rounded-sm overflow-hidden"
              style={{
                background: "#0D1B2A",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 24px 80px rgba(13,27,42,0.2)",
                aspectRatio: "4/3",
              }}
            >
              {/* Grid lines */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 300"
                preserveAspectRatio="xMidYMid slice"
              >
                {/* Grid */}
                {Array.from({ length: 9 }).map((_, i) => (
                  <line
                    key={`v${i}`}
                    x1={i * 50}
                    y1={0}
                    x2={i * 50}
                    y2={300}
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth={1}
                  />
                ))}
                {Array.from({ length: 7 }).map((_, i) => (
                  <line
                    key={`h${i}`}
                    x1={0}
                    y1={i * 50}
                    x2={400}
                    y2={i * 50}
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth={1}
                  />
                ))}

                {/* Abstract Kalimantan Timur shape */}
                <path
                  d="M 80 60 L 130 45 L 200 50 L 260 40 L 320 70 L 340 110 L 330 160 L 310 200 L 280 230 L 240 245 L 200 250 L 160 240 L 120 220 L 90 185 L 70 150 L 65 110 Z"
                  fill="rgba(13,55,92,0.8)"
                  stroke="rgba(201,168,76,0.3)"
                  strokeWidth={1.5}
                />

                {/* Balikpapan marker */}
                <circle cx="200" cy="200" r="6" fill="#D62828" opacity="0.9" />
                <circle cx="200" cy="200" r="14" fill="rgba(214,40,40,0.2)" />
                <circle cx="200" cy="200" r="22" fill="rgba(214,40,40,0.07)" />

                {/* Pulse ring animation */}
                <circle cx="200" cy="200" r="30" fill="none" stroke="rgba(214,40,40,0.15)" strokeWidth={1}>
                  <animate attributeName="r" values="22;40;22" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
                </circle>

                {/* Route lines from Balikpapan */}
                <line x1="200" y1="200" x2="140" y2="100" stroke="rgba(201,168,76,0.25)" strokeWidth={1} strokeDasharray="5,5" />
                <line x1="200" y1="200" x2="280" y2="120" stroke="rgba(201,168,76,0.25)" strokeWidth={1} strokeDasharray="5,5" />
                <line x1="200" y1="200" x2="250" y2="190" stroke="rgba(201,168,76,0.25)" strokeWidth={1} strokeDasharray="5,5" />
                <line x1="200" y1="200" x2="150" y2="170" stroke="rgba(201,168,76,0.25)" strokeWidth={1} strokeDasharray="5,5" />

                {/* Secondary markers */}
                {[
                  { cx: 140, cy: 100 },
                  { cx: 280, cy: 120 },
                  { cx: 250, cy: 190 },
                  { cx: 150, cy: 170 },
                ].map((pos, i) => (
                  <circle key={i} cx={pos.cx} cy={pos.cy} r="4" fill="rgba(201,168,76,0.6)" />
                ))}
              </svg>

              {/* Labels */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
                <div
                  className="px-4 py-2.5 rounded-sm"
                  style={{
                    background: "rgba(214,40,40,0.15)",
                    border: "1px solid rgba(214,40,40,0.4)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <MapPin size={14} style={{ color: "#D62828" }} />
                    <span
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "15px",
                        color: "#fff",
                        letterSpacing: "0.05em",
                      }}
                    >
                      BALIKPAPAN, KALIMANTAN TIMUR
                    </span>
                  </div>
                </div>
              </div>

              {/* Top label */}
              <div className="absolute top-5 left-5">
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: "11px",
                    color: "rgba(201,168,76,0.6)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Kalimantan Timur
                </span>
              </div>
            </div>

            {/* Accent */}
            <div
              className="absolute -top-3 -right-3 w-12 h-12"
              style={{
                borderTop: "3px solid #D62828",
                borderRight: "3px solid #D62828",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
