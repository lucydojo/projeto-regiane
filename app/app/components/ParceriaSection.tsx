"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

function AnimatedBar({ width, color, delay = 0 }: { width: string; color: string; delay?: number }) {
  return (
    <motion.div
      className="h-full rounded-full"
      style={{ background: color }}
      initial={{ width: "0%" }}
      whileInView={{ width }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.2, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    />
  );
}

export function ParceriaSection() {
  return (
    <AnimatedSection id="parceria" className="pt-20 pb-20 md:pt-28 md:pb-28">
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
              Modelo de Negocios
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Parceria de <span className="italic" style={{ color: "#dfc088" }}>coproducao</span>
            </h2>
          </AnimatedElement>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <motion.div
              className="rounded-2xl p-8 md:p-10 h-full relative overflow-hidden"
              style={{ background: "#0f1520", border: "1px solid rgba(200,165,92,0.08)" }}
              whileHover={{
                borderColor: "rgba(200,165,92,0.25)",
                boxShadow: "0 12px 48px rgba(200,165,92,0.07), inset 0 1px 0 rgba(200,165,92,0.1)",
                y: -4,
              }}
              transition={{ duration: 0.35 }}
            >
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-bl-full pointer-events-none"
                style={{ background: "linear-gradient(135deg, rgba(200,165,92,0.04), transparent)" }}
              />
              <span
                className="relative text-[10px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-full inline-block mb-7"
                style={{
                  background: "rgba(26,107,90,0.1)",
                  color: "#5ec4a8",
                  border: "1px solid rgba(26,107,90,0.18)",
                  fontWeight: 500,
                }}
              >
                Seus clientes
              </span>

              <h3
                className="relative text-2xl mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
              >
                Comercializacao Propria
              </h3>

              <p className="relative text-[14px] leading-[1.8] mb-10" style={{ color: "#a8a295", fontWeight: 300 }}>
                Total liberdade para comercializar a solucao para seus proprios clientes, inclusive em modelo white label com a marca do escritorio.
              </p>

              {/* Animated Bars */}
              <div className="relative space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] uppercase tracking-[0.15em]" style={{ color: "#a8a295" }}>Rejane</span>
                    <span className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8a55c" }}>70%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(200,165,92,0.08)" }}>
                    <AnimatedBar width="70%" color="linear-gradient(90deg, #c8a55c, #dfc088)" delay={0.3} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] uppercase tracking-[0.15em]" style={{ color: "#a8a295" }}>Dojo</span>
                    <span className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#6b675f" }}>30%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(200,165,92,0.08)" }}>
                    <AnimatedBar width="30%" color="rgba(200,165,92,0.25)" delay={0.45} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div
              className="rounded-2xl p-8 md:p-10 h-full relative overflow-hidden"
              style={{ background: "#0f1520", border: "1px solid rgba(200,165,92,0.08)" }}
              whileHover={{
                borderColor: "rgba(42,74,127,0.35)",
                boxShadow: "0 12px 48px rgba(42,74,127,0.08), inset 0 1px 0 rgba(42,74,127,0.12)",
                y: -4,
              }}
              transition={{ duration: 0.35 }}
            >
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-bl-full pointer-events-none"
                style={{ background: "linear-gradient(135deg, rgba(42,74,127,0.06), transparent)" }}
              />
              <span
                className="relative text-[10px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-full inline-block mb-7"
                style={{
                  background: "rgba(42,74,127,0.1)",
                  color: "#6b9fd4",
                  border: "1px solid rgba(42,74,127,0.18)",
                  fontWeight: 500,
                }}
              >
                Venda ao mercado
              </span>

              <h3
                className="relative text-2xl mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
              >
                Comercializacao SaaS
              </h3>

              <p className="relative text-[14px] leading-[1.8] mb-10" style={{ color: "#a8a295", fontWeight: 300 }}>
                Funcionalidades automatizaveis vendidas como SaaS sob nova marca. A Dojo assume criacao da marca, site e marketing.
              </p>

              {/* Animated Bars */}
              <div className="relative space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] uppercase tracking-[0.15em]" style={{ color: "#a8a295" }}>Dojo</span>
                    <span className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#6b675f" }}>70%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(42,74,127,0.08)" }}>
                    <AnimatedBar width="70%" color="linear-gradient(90deg, rgba(42,74,127,0.4), rgba(107,159,212,0.4))" delay={0.3} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] uppercase tracking-[0.15em]" style={{ color: "#a8a295" }}>Rejane</span>
                    <span className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8a55c" }}>30%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(42,74,127,0.08)" }}>
                    <AnimatedBar width="30%" color="linear-gradient(90deg, #c8a55c, #dfc088)" delay={0.45} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
