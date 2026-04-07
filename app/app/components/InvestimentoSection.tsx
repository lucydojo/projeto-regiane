"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

const parcelas = [
  { label: "Inicio do projeto", value: "R$ 25.000" },
  { label: "Apos 30 dias", value: "R$ 25.000" },
  { label: "Apos 60 dias", value: "R$ 25.000" },
  { label: "Apos 90 dias", value: "R$ 25.000" },
];

export function InvestimentoSection() {
  return (
    <AnimatedSection id="investimento" className="pt-20 pb-20 md:pt-28 md:pb-28">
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
              Investimento
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Modelo de <span className="italic" style={{ color: "#dfc088" }}>coproducao</span>
            </h2>
          </AnimatedElement>
        </div>

        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <motion.div
            className="rounded-2xl p-8 md:p-12 mb-8 max-w-4xl mx-auto"
            style={{
              background: "linear-gradient(135deg, rgba(200,165,92,0.08), rgba(200,165,92,0.02))",
              border: "1px solid rgba(200,165,92,0.2)",
            }}
            whileHover={{
              borderColor: "rgba(200,165,92,0.35)",
              boxShadow: "0 16px 64px rgba(200,165,92,0.08)",
            }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid md:grid-cols-2 gap-12 md:gap-14 items-start">
              <div>
                <span className="text-[11px] tracking-[0.3em] uppercase block mb-4" style={{ color: "#8a7340", fontWeight: 500 }}>
                  Valor do Desenvolvimento
                </span>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-sm" style={{ color: "#a8a295" }}>R$</span>
                  <motion.span
                    className="text-5xl md:text-6xl font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8a55c" }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 200 }}
                  >
                    25.000
                  </motion.span>
                  <span className="text-sm" style={{ color: "#a8a295" }}>/mes</span>
                </div>
                <p className="text-sm" style={{ color: "#a8a295", fontWeight: 300 }}>
                  em regime de coproducao
                </p>
              </div>

              <div>
                <p className="text-[14px] leading-[1.7] mb-8" style={{ color: "#a8a295", fontWeight: 300 }}>
                  O investimento e dividido em quatro parcelas, alinhadas com a entrega de cada fase:
                </p>
                <div className="space-y-5">
                  {parcelas.map((parcela, i) => (
                    <motion.div
                      key={parcela.label}
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: 0.3 + i * 0.1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    >
                      <motion.div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                        style={{
                          border: "1px solid rgba(200,165,92,0.25)",
                          color: "#c8a55c",
                          fontFamily: "'Cormorant Garamond', serif",
                          fontWeight: 600,
                          fontSize: "0.85rem",
                        }}
                        whileHover={{
                          scale: 1.15,
                          borderColor: "rgba(200,165,92,0.5)",
                          boxShadow: "0 0 12px rgba(200,165,92,0.15)",
                        }}
                        transition={{ duration: 0.25 }}
                      >
                        {i + 1}
                      </motion.div>
                      <span className="text-sm flex-1" style={{ color: "#a8a295", fontWeight: 300 }}>
                        {parcela.label}
                      </span>
                      <span className="text-sm font-medium" style={{ color: "#f0ebe0" }}>
                        {parcela.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RAG note */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div
            className="rounded-2xl p-7 flex items-start gap-5 max-w-4xl mx-auto"
            style={{
              background: "linear-gradient(135deg, rgba(200,165,92,0.04), rgba(200,165,92,0.01))",
              border: "1px solid rgba(200,165,92,0.08)",
            }}
          >
            <motion.div
              className="flex-shrink-0 mt-0.5"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatDelay: 5 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </motion.div>
            <div>
              <h4 className="text-sm mb-2" style={{ color: "#f0ebe0", fontWeight: 500 }}>Antecipacao do RAG</h4>
              <p className="text-[14px] leading-[1.7]" style={{ color: "#a8a295", fontWeight: 300 }}>
                Voce tem a opcao de antecipar o desenvolvimento do projeto RAG (previsto para o quarto mes).
                Nesse cenario, o valor da quarta parcela e diluido nos tres primeiros meses.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
