
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import React, { useState, useEffect } from "react";

import heroVideo1 from "../Assets/istockphoto-2239477117-640_adpp_is.mp4";
import heroVideo2 from "../Assets/6561344-uhd_3840_2160_25fps.mp4";

const videos = [heroVideo1, heroVideo2];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % videos.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero hero-video-banner" id="home">

      {/* Background video slider */}
      <div className="hero-video-background">
        {videos.map((video, index) => (
          <video
            key={video}
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload={index === 0 ? "auto" : "metadata"}
            className={`hero-bg-video ${
              currentSlide === index ? "active" : ""
            }`}
          />
        ))}
      </div>

      {/* Dark overlay */}
      <div className="hero-video-overlay" />

      {/* Existing hero content */}
      <div className="hero-grid">

        <div className="hero-copy">

          <motion.div
            className="eyebrow light-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <span className="eyebrow-dot" />
            Independent creative & digital partner
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            Ideas into<br />
            <span className="outline-text">impact.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            We bring brand, digital and marketing together
            to help ambitious businesses move forward.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#work" className="button button-yellow">
              Explore our work <ArrowUpRight size={17} />
            </a>

            <a href="#services" className="text-link light-link">
              What we do <ArrowDownRight size={17} />
            </a>
          </motion.div>

        </div>

      </div>

      {/* Video slider indicators */}
      <div className="hero-video-dots">
        {videos.map((_, index) => (
          <button
            key={index}
            className={currentSlide === index ? "active" : ""}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Show video ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}
