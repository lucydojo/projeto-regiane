"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

const phases = [
  {
    number: "01",
    title: "Coleta de Dados",
    month: "Mes 1",
    description:
      "Desenvolvimento de uma IA para coletar dados e criar um banco de dados estruturado. A coleta ocorrera via interface de preenchimento, lembretes de rotina via WhatsApp ou integracao automatica com softwares existentes do escritorio.",
    features: ["Interface intuitiva", "Lembretes via WhatsApp", "Integracao com sistemas"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Visualizacao dos Dados",
    month: "Mes 2",
    description:
      "Entrega de um dashboard em tempo real — o raio-x do escritorio — e um agente de IA para pesquisa reativa de informacoes no banco de dados, acessivel via WhatsApp ou chat no site.",
    features: ["Dashboard em tempo real", "Agente IA para consultas", "WhatsApp e chat"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Inteligencia Consultiva",
    month: "Mes 3",
    description:
      "A IA cruza informacoes para identificar pontos criticos e definir planos de acao. O algoritmo e treinado com orientacoes de especialistas em direito tributario, fiscal, societario e gestao.",
    features: ["Cruzamento de dados", "Planos de acao", "Especialistas integrados"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Customizacao e Automacao",
    month: "Mes 4",
    description:
      "Automacao de acoes repetitivas dos planos de acao — como montar relatorios, pecas processuais e defesas — reduzindo drasticamente o trabalho operacional do escritorio.",
    features: ["Automacao de relatorios", "Pecas e defesas", "Reducao operacional"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

export function FasesSection() {
  return (
    <AnimatedSection id="fases" className="pt-20 pb-20 md:pt-28 md:pb-28">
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

        <div className="text-center mb-20">
          <AnimatedElement>
            <span
              className="text-xs tracking-[0.4em] uppercase block mb-5"
              style={{ color: "#c8a55c", fontWeight: 500 }}
            >
              Roadmap de Desenvolvimento
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Quatro fases, <span className="italic" style={{ color: "#dfc088" }}>valor constante</span>
            </h2>
          </AnimatedElement>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto space-y-6">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <div className="flex gap-5 md:gap-8">
                {/* Number column */}
                <div className="flex flex-col items-center gap-0">
                  <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                    style={{
                      border: "2px solid #c8a55c",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.15rem",
                      fontWeight: 600,
                      color: "#c8a55c",
                      background: "#080c14",
                    }}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0 0 20px rgba(200,165,92,0.3)",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {phase.number}
                  </motion.div>
                  {index < phases.length - 1 && (
                    <motion.div
                      className="w-0.5 flex-1 min-h-[20px]"
                      style={{ background: "linear-gradient(180deg, #c8a55c, #8a7340, transparent)" }}
                      initial={{ scaleY: 0, originY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.12 + 0.4 }}
                    />
                  )}
                </div>

                {/* Card with hover effect */}
                <motion.div
                  className="flex-1 rounded-2xl p-7 md:p-8 mb-4"
                  style={{
                    background: "#0f1520",
                    border: "1px solid rgba(200,165,92,0.08)",
                  }}
                  whileHover={{
                    borderColor: "rgba(200,165,92,0.25)",
                    boxShadow: "0 8px 40px rgba(200,165,92,0.06), inset 0 1px 0 rgba(200,165,92,0.1)",
                    y: -3,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span
                        className="text-[10px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-full inline-block mb-3"
                        style={{
                          background: "rgba(200,165,92,0.08)",
                          color: "#c8a55c",
                          border: "1px solid rgba(200,165,92,0.12)",
                          fontWeight: 500,
                        }}
                      >
                        {phase.month}
                      </span>
                      <h3
                        className="text-xl md:text-2xl font-light"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {phase.title}
                      </h3>
                    </div>
                    <div
                      className="w-12 h-12 rounded-xl hidden md:flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, rgba(200,165,92,0.12), rgba(200,165,92,0.04))",
                        border: "1px solid rgba(200,165,92,0.1)",
                      }}
                    >
                      {phase.icon}
                    </div>
                  </div>

                  <p className="text-[13px] leading-[1.8] mb-5" style={{ color: "#a8a295", fontWeight: 300 }}>
                    {phase.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {phase.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-[11px] px-3 py-1.5 rounded-lg"
                        style={{
                          background: "rgba(200,165,92,0.05)",
                          color: "#a8a295",
                          border: "1px solid rgba(200,165,92,0.07)",
                          fontWeight: 400,
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
