import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, TrendingUp, Shield, Target } from "lucide-react";

// HERO IMAGES
import hero1 from "@/assets/hero/hero1.jpeg";
import hero2 from "@/assets/hero/hero2.jpeg";
import hero3 from "@/assets/hero/hero3.jpeg";

/* ================= SLIDES ================= */

const slides = [
  {
    title: "Grow Your Wealth",
    subtitle: "With Strategic Investments",
    description:
      "Expert consultation to maximize returns while managing your risk effectively",
    icon: TrendingUp,
    image: hero1,
  },
  {
    title: "Secure Your Future",
    subtitle: "Professional Risk Management",
    description:
      "Personalized strategies tailored to your financial goals and risk appetite",
    icon: Shield,
    image: hero2,
  },
  {
    title: "Achieve Your Goals",
    subtitle: "Guided Investment Journey",
    description:
      "From beginners to seasoned investors, we help you make informed decisions",
    icon: Target,
    image: hero3,
  },
];

/* ================= HERO STATS ================= */

const heroStats = [
  { value: "5+", label: "Years Experience" },
  { value: "5000+", label: "Happy Clients" },
  { value: "₹ 100Cr+", label: "Assets Managed" },
  { value: "95%", label: "Client Retention" },
] as const;

/* ================= COUNTER ================= */

type CounterProps = {
  value: string;
  duration?: number;
};

const Counter: React.FC<CounterProps> = ({ value, duration = 2.5 }) => {
  // Match: optional prefix, number, optional suffix
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);

  const prefix = match?.[1] ?? "";
  const numericValue = Number(match?.[2] ?? 0);
  const suffix = match?.[3] ?? "";

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, numericValue, {
      duration,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [numericValue, duration]);

  return (
    <>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </>
  );
};

  
/* ================= HERO SECTION ================= */

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide].image}
            alt="Investment background"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* OVERLAYS */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 via-white/20 to-gold/30" />
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container text-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* ICON */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/30 mb-6">
                {(() => {
                  const Icon = slides[currentSlide].icon;
                  return <Icon className="w-8 h-8 text-gold" />;
                })()}
              </div>

              <p className="uppercase tracking-widest text-gold font-medium mb-3">
                {slides[currentSlide].subtitle}
              </p>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-indigo-900 mb-6">
                {slides[currentSlide].title}
              </h1>

              <p className="text-lg md:text-xl text-indigo-900/80 max-w-2xl mx-auto">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Button
              size="xl"
              className="bg-gold text-white hover:bg-gold-dark"
              onClick={() => scrollToSection("#book")}
            >
              Book Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              size="xl"
              variant="outline"
              className="border-indigo-700 text-indigo-800 hover:bg-indigo-100/50"
              onClick={() => scrollToSection("#strategies")}
            >
              Explore Strategies
            </Button>
          </div>

          {/* SLIDE INDICATORS */}
          <div className="flex justify-center gap-3 mt-14">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "w-8 bg-gold" : "w-2 bg-indigo-300"
                }`}
              />
            ))}
          </div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="
              grid grid-cols-2 md:grid-cols-4 gap-8 
              mt-20 pt-10 pb-10
              rounded-3xl
              bg-amber-50/20
              backdrop-blur-lg
              border border-indigo-700/40
            "
          >
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-serif font-bold text-blue-900">
                  <Counter value={stat.value} />
                </p>
                <p className="text-sm text-blue-950/80 mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
