import { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const WA_URL = `https://wa.me/6282165429971?text=Halo%20PT%20NNN%20Bersaudara%20Indonesia%2C%20saya%20ingin%20konsultasi%20kebutuhan%20proyek%20kami.`;

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  // Show button after scrolling 200px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Show tooltip after 3 seconds
  useEffect(() => {
    const t = setTimeout(() => setTooltip(true), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip */}
      <AnimatePresence>
        {tooltip && visible && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-sm"
            style={{
              background: "#0D1B2A",
              border: "1px solid rgba(214,40,40,0.3)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
              maxWidth: "200px",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12.5px",
                fontWeight: 500,
                color: "#E2E8F0",
                lineHeight: "1.4",
                whiteSpace: "nowrap",
              }}
            >
              Konsultasi via WhatsApp
            </span>
            <button
              onClick={() => setTooltip(false)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0, color: "#64748B", display: "flex" }}
            >
              <X size={13} />
            </button>
            {/* Arrow */}
            <div
              className="absolute -right-2 top-1/2 -translate-y-1/2"
              style={{
                width: 0, height: 0,
                borderTop: "6px solid transparent",
                borderBottom: "6px solid transparent",
                borderLeft: "8px solid #0D1B2A",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <AnimatePresence>
        {visible && (
          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center rounded-full"
            style={{
              width: "58px",
              height: "58px",
              background: "#25D366",
              boxShadow: "0 4px 20px rgba(37,211,102,0.45), 0 0 0 0 rgba(37,211,102,0.4)",
              textDecoration: "none",
              animation: "wa-pulse 2.5s infinite",
            }}
            title="Chat via WhatsApp"
          >
            {/* WhatsApp SVG icon */}
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 3C9.373 3 4 8.373 4 15c0 2.385.685 4.61 1.874 6.5L4 29l7.75-1.828A12.94 12.94 0 0016 28c6.627 0 12-5.373 12-12S22.627 3 16 3z"
                fill="#fff"
              />
              <path
                d="M11.5 10.5c-.4-.1-.8 0-1.1.3-.3.3-1.4 1.4-1.4 3.4s1.4 3.9 1.6 4.2c.2.3 2.8 4.3 6.9 5.9 1.1.4 1.9.7 2.5.8.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.2-.4-.3-.8-.5s-2.4-1.2-2.7-1.3c-.4-.1-.7-.2-1 .1-.3.3-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.8-2.2-2-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.6-.1-.8-.1-.2-1-2.4-1.4-3.3-.2-.6-.5-.6-.7-.6z"
                fill="#25D366"
              />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes wa-pulse {
          0% { box-shadow: 0 4px 20px rgba(37,211,102,0.45), 0 0 0 0 rgba(37,211,102,0.4); }
          70% { box-shadow: 0 4px 20px rgba(37,211,102,0.45), 0 0 0 14px rgba(37,211,102,0); }
          100% { box-shadow: 0 4px 20px rgba(37,211,102,0.45), 0 0 0 0 rgba(37,211,102,0); }
        }
      `}</style>
    </div>
  );
}
