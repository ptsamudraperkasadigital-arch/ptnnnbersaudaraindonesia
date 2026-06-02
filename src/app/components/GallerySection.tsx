import { useState } from "react";
import { X, ZoomIn, Images } from "lucide-react";

import imgPompaDewatering1 from "../../imports/WhatsApp_Image_2026-05-28_at_20.03.26.jpeg";
import imgPompaLumpur1 from "../../imports/WhatsApp_Image_2026-05-28_at_20.10.33.jpeg";
import imgTruck1 from "../../imports/WhatsApp_Image_2026-05-28_at_19.59.37.jpeg";
import imgTransport1 from "../../imports/WhatsApp_Image_2026-05-28_at_19.59.38.jpeg";
import imgTransport2 from "../../imports/WhatsApp_Image_2026-05-28_at_19.59.37__1_.jpeg";
import imgPompaDewatering2 from "../../imports/WhatsApp_Image_2026-05-28_at_20.00.49.jpeg";
import imgPompaLumpur2 from "../../imports/WhatsApp_Image_2026-05-28_at_20.01.42.jpeg";
import imgTruck2 from "../../imports/WhatsApp_Image_2026-05-28_at_20.01.08.jpeg";
import imgPompaLumpur3 from "../../imports/WhatsApp_Image_2026-05-28_at_20.02.40.jpeg";
import imgHDPE from "../../imports/WhatsApp_Image_2026-05-28_at_20.11.07.jpeg";

type Category = "Semua" | "Pipa HDPE" | "Pompa Dewatering" | "Pompa Lumpur" | "Transportasi";

interface GalleryItem {
  src: string;
  category: Exclude<Category, "Semua">;
  label: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: imgHDPE,
    category: "Pipa HDPE",
    label: "Stok Pipa HDPE Siap Kirim",
  },
  {
    src: imgPompaDewatering1,
    category: "Pompa Dewatering",
    label: "Unit Pompa Dewatering Tsuzumi",
  },
  {
    src: imgPompaDewatering2,
    category: "Pompa Dewatering",
    label: "Unit Pompa Dewatering CAT Engine",
  },
  {
    src: imgPompaLumpur1,
    category: "Pompa Lumpur",
    label: "Unit Pompa Lumpur CAT — Siap Operasi",
  },
  {
    src: imgPompaLumpur2,
    category: "Pompa Lumpur",
    label: "Unit Pompa Lumpur Multiflo",
  },
  {
    src: imgPompaLumpur3,
    category: "Pompa Lumpur",
    label: "Pontoon Pompa Lumpur — Persiapan Proyek",
  },
  {
    src: imgTruck1,
    category: "Transportasi",
    label: "Armada Truk NNN Bersaudara — Hino 300",
  },
  {
    src: imgTruck2,
    category: "Transportasi",
    label: "Truk Cargo NNN Bersaudara Land Transport",
  },
  {
    src: imgTransport1,
    category: "Transportasi",
    label: "Pengiriman Unit Pompa via Lowboy",
  },
  {
    src: imgTransport2,
    category: "Transportasi",
    label: "Mobilisasi Crane via Trailer",
  },
];

const CATEGORIES: Category[] = [
  "Semua",
  "Pipa HDPE",
  "Pompa Dewatering",
  "Pompa Lumpur",
  "Transportasi",
];

const CATEGORY_COLORS: Record<Exclude<Category, "Semua">, string> = {
  "Pipa HDPE": "#0D4B8A",
  "Pompa Dewatering": "#D62828",
  "Pompa Lumpur": "#7C3AED",
  "Transportasi": "#C9A84C",
};

export function GallerySection() {
  const [active, setActive] = useState<Category>("Semua");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    active === "Semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === active);

  return (
    <section id="galeri" className="py-24 lg:py-32" style={{ background: "#F8FAFC" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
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
                Galeri Proyek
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
              Dokumentasi{" "}
              <span style={{ color: "#D62828" }}>Unit & Armada</span>{" "}
              Kami
            </h2>
            <div className="mt-3" style={{ width: "48px", height: "3px", background: "#D62828" }} />
          </div>

          {/* Counter */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Images size={16} style={{ color: "#6B7280" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "#6B7280",
              }}
            >
              {filtered.length} foto
            </span>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="px-4 py-2 rounded-sm transition-all duration-200"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: isActive ? "1.5px solid #D62828" : "1.5px solid #E5E7EB",
                  background: isActive ? "#D62828" : "#fff",
                  color: isActive ? "#fff" : "#4B5563",
                  letterSpacing: "0.02em",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {filtered.map((item, i) => (
            <div
              key={`${item.src}-${i}`}
              className="relative group overflow-hidden rounded-sm cursor-pointer"
              style={{
                aspectRatio: "4/3",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "transform 0.25s, box-shadow 0.25s",
              }}
              onClick={() => setLightbox(item)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(0,0,0,0.16)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
              }}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                style={{
                  background: "linear-gradient(0deg, rgba(13,27,42,0.9) 0%, rgba(13,27,42,0.3) 60%, transparent 100%)",
                }}
              >
                {/* Category badge */}
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="px-2 py-0.5 rounded-sm"
                    style={{
                      background: CATEGORY_COLORS[item.category],
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "#fff",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.category}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#fff",
                    lineHeight: "1.4",
                  }}
                >
                  {item.label}
                </p>
              </div>

              {/* Zoom icon */}
              <div
                className="absolute top-3 right-3 w-8 h-8 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)" }}
              >
                <ZoomIn size={14} color="#fff" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(13,27,42,0.96)", backdropFilter: "blur(8px)" }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 flex items-center gap-2 transition-colors"
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.7)",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)"; }}
            >
              <X size={18} />
              Tutup
            </button>

            {/* Image */}
            <img
              src={lightbox.src}
              alt={lightbox.label}
              className="w-full rounded-sm"
              style={{
                maxHeight: "80vh",
                objectFit: "contain",
                boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
              }}
            />

            {/* Caption */}
            <div
              className="mt-4 flex items-center gap-3"
            >
              <span
                className="px-2.5 py-1 rounded-sm flex-shrink-0"
                style={{
                  background: CATEGORY_COLORS[lightbox.category],
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {lightbox.category}
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "#CBD5E0",
                  fontWeight: 500,
                }}
              >
                {lightbox.label}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
