import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HelpCircle, TrendingDown, AlertTriangle, Clock } from "lucide-react";

const problems = [
  {
    icon: HelpCircle,
    title: "Where to Invest First?",
    description:
      "Confused about how to begin your investment journey? We guide you step by step.",
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    icon: TrendingDown,
    title: "Scared of Losses?",
    description:
      "Fear of losing hard-earned money? We focus on disciplined risk management.",
    gradient: "from-indigo-600 to-indigo-800",
  },
  {
    icon: AlertTriangle,
    title: "Profit with Controlled Risk",
    description:
      "Want steady returns without excessive volatility? We balance growth and safety.",
    gradient: "from-indigo-600 to-indigo-800",
  },
  {
    icon: Clock,
    title: "No Time to Manage?",
    description:
      "Busy schedule keeping you away from markets? We actively manage for you.",
    gradient: "from-indigo-600 to-indigo-800",
  },
];

const ProblemsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section className="relative py-24 bg-gradient-to-b from-gold/10 via-white to-indigo/10 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-4 tracking-widest uppercase">
            Your Challenges
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
            What Problems <span className="text-gold">Do We Solve?</span>
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Helping investors evaluate market risk and complexity with clear, confidence-driven investment strategies.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <div className="relative h-full bg-white border border-indigo/20 rounded-2xl p-8 transition-all duration-300 hover:border-gold/60 hover:shadow-md overflow-hidden">
                  {/* Soft hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-indigo/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10 flex gap-6 items-start">
                    <div
                      className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${problem.gradient} flex items-center justify-center`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <div>
                      <h3 className="text-xl font-serif font-bold text-indigo-900 mb-2">
                        {problem.title}
                      </h3>
                      <p className="text-slate-600">
                        {problem.description}
                      </p>
                    </div>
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

export default ProblemsSection;
