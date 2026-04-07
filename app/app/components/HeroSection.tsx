"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const wordVariants = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 20% 40%, rgba(42,74,127,0.12) 0%, transparent 70%),
          radial-gradient(ellipse 60% 50% at 80% 30%, rgba(200,165,92,0.06) 0%, transparent 70%),
          radial-gradient(ellipse 90% 40% at 50% 100%, rgba(26,107,90,0.08) 0%, transparent 60%),
          #080c14
        `,
      }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(200,165,92,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,165,92,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "500px",
          height: "500px",
          top: "10%",
          left: "5%",
          background: "radial-gradient(circle, rgba(42,74,127,0.18), transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "400px",
          height: "400px",
          bottom: "15%",
          right: "10%",
          background: "radial-gradient(circle, rgba(200,165,92,0.1), transparent 70%)",
          filter: "blur(70px)",
        }}
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 50, -40, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "300px",
          height: "300px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(26,107,90,0.08), transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.3, 0.85, 1],
          opacity: [0.6, 1, 0.5, 0.6],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 w-full px-8 md:px-16 py-8 flex items-center justify-between"
      >
        <Image src="/dojo-logo-branca.png" alt="Dojo" width={120} height={30} style={{ width: "auto", height: "auto" }} priority />
        <span
          className="text-[11px] tracking-[0.3em] uppercase hidden sm:block"
          style={{ color: "#a8a295" }}
        >
          Proposta Comercial
        </span>
      </motion.div>

      {/* Center content with parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex-1 flex items-center justify-center px-8 md:px-16"
      >
        <div className="w-full max-w-3xl mx-auto text-center">
          {/* Client logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-10 flex justify-center"
          >
            <Image
              src="/logo-cliente.avif"
              alt="Soares & Baumgartner"
              width={200}
              height={70}
              style={{ width: "auto", height: "auto" }}
              priority
            />
          </motion.div>

          {/* Gold line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-40 mx-auto mb-12"
            style={{ height: "1px", background: "linear-gradient(90deg, transparent, #c8a55c, transparent)" }}
          />

          {/* Title - word by word reveal */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.8 } },
            }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.08] tracking-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#f0ebe0" }}
          >
            <motion.span variants={wordVariants} className="block">
              Controle
            </motion.span>
            <motion.span variants={wordVariants} className="block">
              Empresarial
            </motion.span>
          </motion.h1>

          {/* Gold subtitle with shimmer */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-2xl sm:text-3xl md:text-4xl font-light italic mt-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              background: "linear-gradient(110deg, #c8a55c 0%, #dfc088 25%, #f5e6c3 50%, #dfc088 75%, #c8a55c 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 5s ease-in-out infinite",
            }}
          >
            com Inteligencia Artificial
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-base md:text-lg max-w-lg mx-auto leading-relaxed mt-10"
            style={{ color: "#a8a295", fontWeight: 300 }}
          >
            Uma parceria estrategica para transformar a gestao tributaria
            e contabil em inteligencia de negocios automatizada.
          </motion.p>

          {/* CTA with glow pulse */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-14"
          >
            <motion.a
              href="#projeto"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm tracking-[0.15em] uppercase"
              style={{
                fontWeight: 500,
                color: "#080c14",
                background: "linear-gradient(135deg, #c8a55c, #dfc088)",
                animation: "pulse-glow 3s ease-in-out infinite",
              }}
              whileHover={{
                scale: 1.04,
                gap: "20px",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              Conhecer a proposta
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3L8 13M8 13L13 8M8 13L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.2 }}
        className="relative z-10 flex justify-center pb-12"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-9 rounded-full flex justify-center pt-2"
          style={{ border: "1px solid #8a7340" }}
        >
          <div className="w-1 h-2.5 rounded-full" style={{ background: "#c8a55c" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
