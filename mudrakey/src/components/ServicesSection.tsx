import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Lightbulb,
  Target,
  Compass,
  Play,
  RefreshCw,
  GraduationCap,
} from "lucide-react";

const services = [
  {
    icon: Lightbulb,
    title: "Investment Consultation",
    description:
      "One-on-one sessions to understand your financial situation and investment goals.",
  },
  {
    icon: Target,
    title: "Risk Profiling & Goal Planning",
    description:
      "Assessment of your risk appetite and creation of clear, achievable financial goals.",
  },
  {
    icon: Compass,
    title: "Strategy Recommendation",
    description:
      "Expert recommendations on investment strategies aligned with your profile.",
  },
  {
    icon: Play,
    title: "Assisted Investment Execution",
    description:
      "Guided support to help you execute investments smoothly and confidently.",
  },
  {
    icon: RefreshCw,
    title: "Portfolio Review & Monitoring",
    description:
      "Ongoing reviews and monitoring to keep your investments aligned with market conditions.",
  },
  {
    icon: GraduationCap,
    title: "Investor Training Program",
    description:
      "Educational sessions to help you understand markets and make informed decisions.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      id="services"
      className="relative py-24 bg-gradient-to-b from-indigo/10 via-white to-gold/10 overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
         transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-4 tracking-widest uppercase">
            Our Services
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
            Core <span className="text-gold">Services</span>
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Comprehensive financial services designed to guide you through every
            stage of your investment journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="h-full bg-white border border-indigo/20 rounded-2xl p-8 transition-all duration-300 hover:border-gold/40 hover:shadow-md">
                  <div className="w-14 h-14 rounded-xl bg-gold flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-serif font-bold text-indigo-900 mb-3">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
