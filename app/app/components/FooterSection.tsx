"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "./AnimatedSection";
import Image from "next/image";

export function FooterSection() {
  return (
    <AnimatedSection className="pt-20 pb-28 md:pt-28 md:pb-40">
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

        <div className="text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-[1.15]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Vamos construir o<br />
              <motion.span
                className="italic inline-block"
                style={{ color: "#dfc088" }}
                whileInView={{
                  color: ["#dfc088", "#f5e6c3", "#dfc088"],
                }}
                transition={{ duration: 3, delay: 0.8, repeat: Infinity, repeatDelay: 4 }}
              >
                futuro juntos?
              </motion.span>
            </h2>
            <p className="text-[15px] max-w-md mx-auto mb-16 leading-[1.8]" style={{ color: "#a8a295", fontWeight: 300 }}>
              Estamos prontos para iniciar essa parceria e transformar a forma como
              o escritorio opera com inteligencia artificial.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="flex items-center justify-center gap-4 mb-16">
              <motion.div
                className="w-16"
                style={{ height: "1px", background: "linear-gradient(90deg, #c8a55c, transparent)" }}
                initial={{ scaleX: 0, originX: 1 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
              <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#8a7340" }}>Dojo Educacional</span>
              <motion.div
                className="w-16"
                style={{ height: "1px", background: "linear-gradient(270deg, #c8a55c, transparent)" }}
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Image
              src="/dojo-logo-branca.png"
              alt="Dojo"
              width={100}
              height={25}
              className="mx-auto opacity-35"
              style={{ width: "auto", height: "auto" }}
            />
            <p className="text-[11px] mt-8 tracking-wider" style={{ color: "#6b675f" }}>
              Documento confidencial. Todos os direitos reservados.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
