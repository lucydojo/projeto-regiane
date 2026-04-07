"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

export function RagSection() {
  return (
    <AnimatedSection id="rag" className="pt-20 pb-20 md:pt-28 md:pb-28">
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

        <span
          className="text-xs tracking-[0.4em] uppercase block mb-6"
          style={{ color: "#c8a55c", fontWeight: 500 }}
        >
          Projeto Complementar
        </span>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          {/* Left */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-light leading-[1.15] mb-5"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                IA de <span className="italic" style={{ color: "#dfc088" }}>RAG</span>
              </h2>
              <p className="text-sm leading-[1.8]" style={{ color: "#6b675f", fontWeight: 300 }}>
                Retrieval-Augmented Generation aplicada aos manuais de qualidade e procedimentos internos do escritorio.
              </p>
            </motion.div>
          </div>

          {/* Right */}
          <div className="md:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <motion.div
                className="rounded-2xl p-7 md:p-8"
                style={{ background: "#0f1520", border: "1px solid rgba(200,165,92,0.08)" }}
                whileHover={{
                  borderColor: "rgba(200,165,92,0.25)",
                  boxShadow: "0 8px 40px rgba(200,165,92,0.06), inset 0 1px 0 rgba(200,165,92,0.1)",
                  y: -3,
                }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(200,165,92,0.12), rgba(200,165,92,0.04))",
                      border: "1px solid rgba(200,165,92,0.1)",
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      <line x1="8" y1="7" x2="16" y2="7" />
                      <line x1="8" y1="11" x2="13" y2="11" />
                    </svg>
                  </div>
                  <div>
                    <h3
                      className="text-lg mb-3"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 500 }}
                    >
                      Manuais Inteligentes
                    </h3>
                    <p className="text-[13px] leading-[1.8]" style={{ color: "#a8a295", fontWeight: 300 }}>
                      A IA absorve todos os manuais de qualidade do escritorio e se torna uma fonte de consulta instantanea.
                      Qualquer duvida sobre procedimentos, normas ou rotinas e respondida com base nos documentos oficiais.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <motion.div
                className="rounded-2xl p-7 md:p-8"
                style={{ background: "#0f1520", border: "1px solid rgba(200,165,92,0.08)" }}
                whileHover={{
                  borderColor: "rgba(200,165,92,0.25)",
                  boxShadow: "0 8px 40px rgba(200,165,92,0.06), inset 0 1px 0 rgba(200,165,92,0.1)",
                  y: -3,
                }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(200,165,92,0.12), rgba(200,165,92,0.04))",
                      border: "1px solid rgba(200,165,92,0.1)",
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c8a55c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 11l3 3L22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                  </div>
                  <div>
                    <h3
                      className="text-lg mb-3"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 500 }}
                    >
                      Checklists Ativos
                    </h3>
                    <p className="text-[13px] leading-[1.8]" style={{ color: "#a8a295", fontWeight: 300 }}>
                      Executa checklists de rotinas ativas de manutencao, garantindo que todos os processos de qualidade sejam
                      seguidos com rigor e rastreabilidade total.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div
                className="rounded-2xl p-6 flex items-start gap-4"
                style={{
                  background: "linear-gradient(135deg, rgba(42,74,127,0.08), rgba(42,74,127,0.02))",
                  border: "1px solid rgba(42,74,127,0.15)",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dfc088" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <p className="text-[13px] leading-[1.7]" style={{ color: "#a8a295", fontWeight: 300 }}>
                  <strong style={{ color: "#f0ebe0", fontWeight: 500 }}>Opcao de antecipacao:</strong> O projeto RAG pode ser antecipado
                  do quarto para os primeiros meses, com diluicao do investimento nas parcelas anteriores.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
