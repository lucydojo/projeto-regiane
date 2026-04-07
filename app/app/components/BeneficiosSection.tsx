"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

const benefits = [
  "Cobertura de custos de implantacao e treinamento inicial",
  "Possibilidade de embutir valor extra para compensar o investimento",
  "Liberdade total de precificacao e modelo de venda (incluindo white label)",
];

export function BeneficiosSection() {
  return (
    <AnimatedSection id="beneficios" className="pt-20 pb-20 md:pt-28 md:pb-28">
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
              Condicoes Especiais
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Beneficios <span className="italic" style={{ color: "#dfc088" }}>exclusivos</span>
            </h2>
          </AnimatedElement>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <motion.div
            className="relative overflow-hidden rounded-2xl p-8 md:p-12 max-w-4xl mx-auto"
            style={{
              background: "linear-gradient(135deg, rgba(200,165,92,0.07) 0%, rgba(200,165,92,0.01) 100%)",
              border: "1px solid rgba(200,165,92,0.15)",
            }}
            whileHover={{
              borderColor: "rgba(200,165,92,0.3)",
              boxShadow: "0 16px 64px rgba(200,165,92,0.08)",
            }}
            transition={{ duration: 0.4 }}
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-56 h-56 pointer-events-none" style={{
              background: "radial-gradient(circle at top right, rgba(200,165,92,0.05) 0%, transparent 70%)",
            }} />

            <div className="relative grid md:grid-cols-2 gap-10 md:gap-14 items-start">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #c8a55c, #dfc088)" }}
                    whileHover={{ scale: 1.08, rotate: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#080c14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </motion.div>
                  <h3
                    className="text-xl md:text-2xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
                  >
                    Isencao nos Primeiros Clientes
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.8]" style={{ color: "#a8a295", fontWeight: 300 }}>
                  A Dojo abrira mao do seu percentual de <strong style={{ color: "#c8a55c", fontWeight: 500 }}>30%</strong> nos
                  <strong style={{ color: "#c8a55c", fontWeight: 500 }}> dois primeiros clientes</strong> que voce trouxer para a plataforma.
                </p>
              </div>

              <div className="space-y-5">
                {benefits.map((item, index) => (
                  <motion.div
                    key={item}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + index * 0.15,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  >
                    <motion.svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c8a55c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 flex-shrink-0"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15,
                        delay: 0.4 + index * 0.15,
                      }}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </motion.svg>
                    <p className="text-[14px] leading-[1.7]" style={{ color: "#a8a295", fontWeight: 300 }}>
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
