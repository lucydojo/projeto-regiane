"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const sections = [
  { id: "hero", label: "Inicio" },
  { id: "projeto", label: "O Projeto" },
  { id: "fases", label: "Fases" },
  { id: "rag", label: "RAG" },
  { id: "infra", label: "Infraestrutura" },
  { id: "investimento", label: "Investimento" },
  { id: "parceria", label: "Parceria" },
  { id: "beneficios", label: "Beneficios" },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
      const sectionElements = sections.map((s) => ({
        id: s.id,
        el: document.getElementById(s.id),
      }));
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i].el;
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sectionElements[i].id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed top-0 left-0 right-0 z-50"
          style={{
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            background: "rgba(8, 12, 20, 0.9)",
            borderBottom: "1px solid rgba(200,165,92,0.06)",
          }}
        >
          <div className="w-full max-w-5xl mx-auto px-8 md:px-16 flex items-center justify-between h-16">
            <a href="#hero">
              <Image
                src="/dojo-logo-branca.png"
                alt="Dojo"
                width={90}
                height={22}
                style={{ width: "auto", height: "auto", opacity: 0.75 }}
              />
            </a>
            <div className="hidden md:flex items-center gap-8">
              {sections.slice(1).map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-[11px] tracking-[0.2em] uppercase transition-colors duration-300"
                  style={{
                    fontWeight: 400,
                    color: activeSection === s.id ? "#c8a55c" : "#a8a295",
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
