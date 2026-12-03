import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import React from "react";
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div className="eyebrow light-eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
            <span className="eyebrow-dot" /> Independent creative & digital partner
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>
            Ideas into<br /><span className="outline-text">impact.</span>
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>
            We bring brand, digital and marketing together to help ambitious businesses move forward.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }}>
            <a href="#work" className="button button-yellow">Explore our work <ArrowUpRight size={17} /></a>
            <a href="#services" className="text-link light-link">What we do <ArrowDownRight size={17} /></a>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .9, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .4 }}>
          <div className="art-orbit orbit-a" />
          <div className="art-orbit orbit-b" />
          <div className="art-sun" />
          <div className="art-shape shape-blue" />
          <div className="art-shape shape-yellow" />
          <div className="art-shape shape-red" />
          <div className="art-label label-top">THINK<br />BIGGER<span>↗</span></div>
          <div className="art-label label-bottom">MAKE<br />IT MATTER<span>✳</span></div>
          <div className="art-center"><Sparkles size={42} strokeWidth={1.1} /></div>
        </motion.div>
      </div>
     
    </section>
  );
}
