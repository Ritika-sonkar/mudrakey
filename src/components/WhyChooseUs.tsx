import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  Shield,
  Users,
  Clock,
  HeartHandshake,
  TrendingUp,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "5+ Years Experience",
    description:
      "Years of expertise in financial markets and proven investment strategies.",
  },
  {
    icon: Shield,
    title: "Risk Management",
    description:
      "Structured risk assessment and disciplined capital protection approach.",
  },
  {
    icon: Users,
    title: "Personalized Approach",
    description:
      "Custom investment solutions aligned with your financial goals.",
  },
  {
    icon: HeartHandshake,
    title: "Trust & Transparency",
    description:
      "Complete clarity on fees, processes, and investment decisions.",
  },
  {
    icon: TrendingUp,
    title: "Proven Track Record",
    description:
      "High client retention supported by consistent performance.",
  },
  {
    icon: Clock,
    title: "Ongoing Support",
    description:
      "Continuous portfolio monitoring and timely strategy updates.",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section className="relative py-24 bg-gradient-to-b from-indigo/10 via-white to-gold/10 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-4 tracking-widest uppercase">
            Our Advantage
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
            Why Choose <span className="text-gold">Mudrakey</span>
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Your trusted partner for disciplined financial growth and long-term
            security.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="h-full bg-white border border-indigo/20 rounded-2xl p-6 flex gap-4 transition-all duration-300 hover:border-gold/40 hover:shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-indigo-900 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
