
import React, { useEffect, useState } from "react";
import market from "../Assets/markett.jpg"
import marketting from "../Assets/marketting.jpg"
import {
  Youtube,
  Twitter,
  MessageCircle,
  ChartNoAxesColumnIncreasing,
  Target,
  Megaphone,
  Search,
  Share2,
  Mail,
  FileText,
  ArrowRight,
  ArrowUpRight,
  Store,
  Phone,
  Globe,
  Users,
  ShoppingBag,
  TrendingUp
} from "lucide-react";

import Reveal from "./Reveal";

// Phone slider images
const phoneSlides = [
 market,
  marketting,
];

// Marketing services
const marketingServices = [
  { title: "Marketing Strategy", icon: Target },
  { title: "Search Engine Optimization", icon: Search },
  { title: "Social Media Marketing", icon: Share2 },
  { title: "Google Advertising", icon: null, google: true },
  { title: "Social Media Advertising", icon: Megaphone },
  { title: "Email Marketing | Automation", icon: Mail },
  { title: "Content Marketing", icon: FileText },
];

// Animated marketing goals
const marketingGoals = [
  { text: "Drive More Leads", icon: Target, color: "youtube" },
  { text: "Increase Shop Visits", icon: Store, color: "instagram" },
  { text: "Get More Phone Calls", icon: Phone, color: "whatsapp" },
  { text: "Drive More Website Visits", icon: Globe, color: "twitter" },
  { text: "Grow Your Customer Base", icon: Users, color: "instagram" },
  { text: "Boost Online Sales", icon: ShoppingBag, color: "youtube" },
  { text: "Increase Brand Awareness", icon: TrendingUp, color: "whatsapp" },
];

export default function MarketingMotion() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeGoal, setActiveGoal] = useState(0);

  // Phone image slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % phoneSlides.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Marketing goal animation
  useEffect(() => {
    const goalInterval = setInterval(() => {
      setActiveGoal((prev) => (prev + 1) % marketingGoals.length);
    }, 2200);

    return () => clearInterval(goalInterval);
  }, []);

  return (
    <section className="marketing-section" id="marketing">

      {/* ==============================
          TOP HERO SECTION
      ============================== */}

      <div className="marketing-hero">

        <div className="marketing-hero-bg">

          {/* Decorative background */}
          <div className="marketing-bg-circle"></div>
          <div className="marketing-bg-waves"></div>
          <div className="marketing-bg-glow"></div>

          {/* LEFT HERO CONTENT */}

          <Reveal className="marketing-hero-copy">

            <div className="marketing-hero-eyebrow">
              <span className="marketing-blue-dot"></span>
              <span>MARKETING</span>
              <span className="marketing-eyebrow-line"></span>
            </div>

            <h1>
              Marketing<span>.</span>
            </h1>

            <p>
              Attract new customers, grow your
              client base and build customer
              relationships.
            </p>

          </Reveal>

          {/* CENTER PHONE SLIDER */}

          <div className="marketing-phone-area">

            <div className="marketing-phone-glow"></div>

            <div className="marketing-phone">

              <div className="marketing-phone-frame">

                <div className="marketing-phone-notch">
                  <span></span>
                </div>

                <div className="marketing-phone-screen">

                  {phoneSlides.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`Marketing showcase ${index + 1}`}
                      className={
                        activeSlide === index
                          ? "phone-slide active"
                          : "phone-slide"
                      }
                    />
                  ))}

                </div>

              </div>

            </div>

            {/* Slider indicators */}

            <div className="marketing-phone-dots">
              {phoneSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  className={
                    activeSlide === index
                      ? "phone-dot active"
                      : "phone-dot"
                  }
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>

          </div>

          {/* FLOATING INFORMATION CARDS */}

          <div className="marketing-floating-card growth-card">

            <span className="floating-card-icon growth-icon">
              <ChartNoAxesColumnIncreasing size={25} />
            </span>

            <div>
              <strong>+42%</strong>
              <small>Customer Growth</small>
            </div>

          </div>

          <div className="marketing-floating-card campaign-card">

            <span className="floating-card-icon campaign-icon">
              <Megaphone size={25} />
            </span>

            <div>
              <strong>Campaign</strong>
              <small>Performance</small>
            </div>

          </div>

          {/* ANIMATED MARKETING GOALS */}

         <div className="marketing-goal-position">
  <div
    key={activeGoal}
    className={`marketing-goal-card goal-${marketingGoals[activeGoal].color}`}
  >
    {React.createElement(marketingGoals[activeGoal].icon, {
      size: 27,
      className: "goal-target-icon",
      strokeWidth: 2,
    })}

    <span className="goal-text">
      {marketingGoals[activeGoal].text}
    </span>
  </div>
</div>
          {/* SOCIAL MEDIA ICONS */}

          <div className="marketing-social-icon youtube-icon">
            <Youtube size={22} fill="white" />
          </div>

          <div className="marketing-social-icon twitter-icon">
            <Twitter size={21} fill="white" />
          </div>

          <div className="marketing-social-icon whatsapp-icon">
            <MessageCircle size={22} />
          </div>

          {/* HERO ORBIT */}

          <div className="marketing-orbit-line"></div>

        </div>

      </div>

      {/* ==============================
          BOTTOM CONTENT SECTION
      ============================== */}

      <div className="marketing-content">

        {/* LEFT DESCRIPTION */}

        <Reveal className="marketing-description">

          <p>
            We leverage our digital experience, analytics
            expertise, and creative talent to build marketing
            strategies that deliver exceptional results.
          </p>

          <p>
            It's harder than ever to be heard above the noise.
            Let us help you find your ideal customers, convince
            them, and make your online presence so powerful
            that you no longer have to introduce yourself.
          </p>

          <a href="#contact" className="marketing-cta">
            <span>EXPLORE MARKETING SERVICES</span>
            <ArrowUpRight size={20} />
          </a>

        </Reveal>

        {/* RIGHT SERVICE CARDS */}

        <div className="marketing-services-grid">

          {marketingServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal
                key={service.title}
                delay={index * 0.05}
              >
                <a
                  href="#contact"
                  className="marketing-service-card"
                >

                  <span className="marketing-service-icon">

                    {service.google ? (
                      <span className="google-icon">G</span>
                    ) : (
                      <Icon size={23} strokeWidth={2} />
                    )}

                  </span>

                  <span className="marketing-service-title">
                    {service.title}
                  </span>

                  <ArrowRight
                    size={19}
                    className="marketing-service-arrow"
                  />

                </a>
              </Reveal>
            );
          })}

        </div>

      </div>

    </section>
  );
}
