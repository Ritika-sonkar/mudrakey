import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen, TrendingUp, Users } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Beginner Friendly",
    description:
      "No prior knowledge required. We start from the basics and build your understanding step by step.",
  },
  {
    icon: TrendingUp,
    title: "Stock Market & SIP",
    description:
      "Learn how stock markets work, stock analysis, and the power of systematic investment plans.",
  },
  {
    icon: GraduationCap,
    title: "Mutual Fund Understanding",
    description:
      "Understand different types of mutual funds, how to select them, and when to invest or exit.",
  },
  {
    icon: Users,
    title: "Practical Learning",
    description:
      "Hands-on sessions with real market examples. Learn by doing, not just theory.",
  },
];

const TrainingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      id="training"
      className="relative py-24 bg-gradient-to-b from-gold/10 via-white to-indigo/10 overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-4 tracking-widest uppercase">
            Education
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
            Investor <span className="text-gold">Training</span> & Education
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Empower yourself with financial knowledge. Our training programs are
            designed to make you a confident and informed investor.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="h-full bg-white border border-indigo/20 rounded-2xl p-8 text-center transition-all duration-300 hover:border-gold/40 hover:shadow-md">
                  <div className="w-16 h-16 rounded-2xl bg-gold flex items-center justify-center mx-auto mb-6 transition-transform duration-300 hover:scale-110">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-serif font-bold text-indigo-900 mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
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

export default TrainingSection;
