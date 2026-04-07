"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

const cards = [
  {
    title: "Hospedagem nos Servidores Dojo",
    description: "Toda a solucao roda online nos servidores da Dojo, com monitoramento continuo, backups automaticos e alta disponibilidade. Sem preocupacao com infraestrutura.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
  },
  {
    title: "Compliance e LGPD",
    description: "Para clientes que exigem niveis adicionais de compliance e adequacao a LGPD, oferecemos hospedagem dedicada com isolamento completo dos dados e controles personalizados.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export function InfraSection() {
  return (
    <AnimatedSection id="infra" className="pt-20 pb-20 md:pt-28 md:pb-28">
      <div className="w-full max-w-5xl mx-auto px-8 md:px-16">
        {/* Divider */}
        <motion.div
          className="w-full mb-20"
          style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(200,165,92,0.2), transparent)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        <div className="text-center mb-16">
          <AnimatedElement>
            <span
              className="text-xs tracking-[0.4em] uppercase block mb-5"
              style={{ color: "#c8a55c", fontWeight: 500 }}
            >
              Infraestrutura
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Seguranca e <span className="italic" style={{ color: "#dfc088" }}>confiabilidade</span>
            </h2>
          </AnimatedElement>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                className="rounded-2xl p-8 md:p-10 h-full"
                style={{ background: "#0f1520", border: "1px solid rgba(200,165,92,0.08)" }}
                whileHover={{
                  borderColor: "rgba(200,165,92,0.25)",
                  boxShadow: "0 12px 48px rgba(200,165,92,0.07), inset 0 1px 0 rgba(200,165,92,0.1)",
                  y: -4,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-7"
                  style={{
                    background: "linear-gradient(135deg, rgba(200,165,92,0.12), rgba(200,165,92,0.04))",
                    border: "1px solid rgba(200,165,92,0.1)",
                  }}
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ duration: 0.3 }}
                >
                  {card.icon}
                </motion.div>
                <h3
                  className="text-xl mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 500 }}
                >
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[1.8]" style={{ color: "#a8a295", fontWeight: 300 }}>
                  {card.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
