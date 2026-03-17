import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageCircle,
  Target,
  Compass,
  PlayCircle,
  RefreshCw,
  ArrowDown,
} from "lucide-react";

const steps = [
  {
    step: 1,
    title: "Initial Discussion",
    description:
      "We begin with a detailed conversation to understand your financial background, current investments, and future aspirations.",
    icon: MessageCircle,
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    step: 2,
    title: "Risk & Goal Assessment",
    description:
      "Through structured analysis, we determine your risk tolerance and define clear financial goals.",
    icon: Target,
    gradient: "from-indigo-600 to-indigo-800",
  },
  {
    step: 3,
    title: "Strategy Planning",
    description:
      "A personalized investment strategy is designed, balancing growth and risk efficiently.",
    icon: Compass,
    gradient: "from-indigo-600 to-indigo-800",
  },
  {
    step: 4,
    title: "Guided Execution",
    description:
      "We assist you step-by-step in executing investments with complete clarity and accuracy.",
    icon: PlayCircle,
    gradient: "from-indigo-600 to-indigo-800",
  },
  {
    step: 5,
    title: "Review & Training",
    description:
      "Ongoing portfolio reviews and investor education to keep you informed and confident.",
    icon: RefreshCw,
    gradient: "from-indigo-600 to-indigo-800",
  },
];

const ConsultationFlow = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      id="consultation"
      className="relative py-24 bg-gradient-to-b from-white via-indigo/10 to-gold/10 overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-4 tracking-widest uppercase">
            Our Process
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
            How <span className="text-gold">Consultation</span> Works
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A clear, transparent, and professional process designed to help you
            achieve financial confidence.
          </p>
        </motion.div>

        {/* Desktop Flow */}
        <div className="hidden lg:block max-w-6xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/10 via-gold/50 to-gold/10 -translate-y-1/2" />

            <div className="grid grid-cols-5 gap-6 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                    className="flex flex-col items-center"
                  >
                    {/* Icon */}
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-md mb-4`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Card */}
                    <div className="bg-white border border-indigo/20 rounded-2xl p-5 text-center hover:border-gold/40 hover:shadow-md transition-all duration-300">
                      <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-3">
                        <span className="text-gold font-bold">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-indigo-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Flow */}
        <div className="lg:hidden max-w-md mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="absolute left-10 top-20 bottom-0 w-[2px] bg-gradient-to-b from-gold/40 to-gold/10" />
                )}

                <div className="flex gap-6 mb-8">
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-md flex-shrink-0`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  <div className="flex-1 bg-white border border-indigo/20 rounded-2xl p-5">
                    <span className="text-gold font-bold text-sm">
                      Step {step.step}
                    </span>
                    <h3 className="font-serif font-bold text-indigo-900 mt-1 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="flex justify-center mb-6">
                    <ArrowDown className="w-6 h-6 text-gold animate-bounce" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ConsultationFlow;
