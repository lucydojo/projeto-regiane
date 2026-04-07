"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { AnimatedSection, AnimatedElement } from "./AnimatedSection";

function CountUp({ target, duration = 1500 }: { target: number; duration?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export function ProjetoSection() {
  return (
    <AnimatedSection id="projeto" className="pt-40 pb-20 md:pt-52 md:pb-28">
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
          Visao Geral
        </span>

        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          {/* Left - slide from left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h2
              className="text-3xl sm:text-4xl md:text-[2.75rem] font-light leading-[1.2]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Uma solucao completa para sua
              <span className="italic block mt-2" style={{ color: "#dfc088" }}>
                gestao tributaria inteligente
              </span>
            </h2>
          </motion.div>

          {/* Right - slide from right */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p className="text-[15px] leading-[1.9] mb-6" style={{ color: "#a8a295", fontWeight: 300 }}>
                O projeto <strong style={{ color: "#f0ebe0", fontWeight: 500 }}>Controle Empresarial com IA</strong> foi
                desenhado exclusivamente para a operacao do escritorio Soares & Baumgartner. Uma plataforma que evolui em quatro fases,
                desde a coleta inteligente de dados ate a automacao completa de processos tributarios.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <p className="text-[15px] leading-[1.9] mb-10" style={{ color: "#a8a295", fontWeight: 300 }}>
                Cada fase entrega valor imediato enquanto constroi a base para a proxima.
                Ao final, voce tera um <strong style={{ color: "#f0ebe0", fontWeight: 500 }}>ecossistema completo de inteligencia artificial</strong> trabalhando
                pela eficiencia do seu negocio — tributario, fiscal, societario e alem.
              </p>
            </motion.div>

            <AnimatedElement delay={0.4}>
              <div className="flex items-center gap-10 pt-4" style={{ borderTop: "1px solid rgba(200,165,92,0.1)" }}>
                <div className="text-center py-4">
                  <div className="text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8a55c" }}>
                    <CountUp target={4} duration={1000} />
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] mt-2" style={{ color: "#6b675f" }}>Fases</div>
                </div>
                <div className="w-px h-14" style={{ background: "rgba(200,165,92,0.15)" }} />
                <div className="text-center py-4">
                  <div className="text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8a55c" }}>
                    <CountUp target={90} duration={1500} />
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] mt-2" style={{ color: "#6b675f" }}>Dias</div>
                </div>
                <div className="w-px h-14" style={{ background: "rgba(200,165,92,0.15)" }} />
                <div className="text-center py-4">
                  <div className="text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8a55c" }}>IA</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] mt-2" style={{ color: "#6b675f" }}>Integrada</div>
                </div>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
