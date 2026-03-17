import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  TrendingUp,
  PiggyBank,
  RefreshCw,
  PieChart,
  Landmark,
  Rocket,
  Gem,
} from "lucide-react";

import EquityStrategy from "./EquityStrategy";
import DebtStrategy from "./DebtStrategy";
import SIPStrategy from "./SIPStrategy";
import MutualFundsStrategy from "./MutualFundsStrategy";
import BondsStrategy from "./BondsStrategy";
import IPOStrategy from "./IPOStrategy";
import CommodityStrategy from "./CommodityStrategy";

const strategies = [
  { id: "equity", name: "Equity", icon: TrendingUp },
  { id: "debt", name: "Debt", icon: PiggyBank },
  { id: "sip", name: "SIP", icon: RefreshCw },
  { id: "mutual", name: "Mutual Funds", icon: PieChart },
  { id: "bonds", name: "Bonds", icon: Landmark },
  { id: "ipo", name: "IPO", icon: Rocket },
  { id: "commodity", name: "Commodity", icon: Gem },
];

const strategyComponents: Record<string, React.ComponentType> = {
  equity: EquityStrategy,
  debt: DebtStrategy,
  sip: SIPStrategy,
  mutual: MutualFundsStrategy,
  bonds: BondsStrategy,
  ipo: IPOStrategy,
  commodity: CommodityStrategy,
};

const InvestmentStrategies = () => {
  const [activeStrategy, setActiveStrategy] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  const ActiveComponent = activeStrategy
    ? strategyComponents[activeStrategy]
    : null;

  return (
    <section
      id="strategies"
      className="relative py-24 bg-gradient-to-b from-gold/10 via-indigo/5 to-white overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 4, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-4 tracking-widest uppercase">
            Investment Options
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
            Investment <span className="text-gold">Strategies</span>
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Explore our professionally designed investment strategies. Select
            any option below to view detailed insights, analytics, and risk–
            return profiles.
          </p>
        </motion.div>

        {/* Strategy Selector Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-14">
          {strategies.map((strategy, index) => {
            const Icon = strategy.icon;
            const isActive = activeStrategy === strategy.id;

            return (
              <motion.button
                key={strategy.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() =>
              
                  setActiveStrategy(isActive ? null : strategy.id)
                }
                className={`group relative rounded-2xl p-4 text-center transition-all duration-300
                  ${
                    isActive
                      ? "bg-white border-2 border-gold shadow-md scale-[1.04]"
                      : "bg-white border border-indigo/20 hover:border-gold/40"
                  }
                `}
              >
                <div
                  className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-transform
                    ${
                      isActive
                        ? "bg-gold text-white"
                        : "bg-indigo/10 text-indigo-800 group-hover:bg-indigo/15"
                    }
                  `}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <p
                  className={`text-sm font-medium ${
                    isActive ? "text-gold" : "text-indigo-900"
                  }`}
                >
                  {strategy.name}
                </p>

                {isActive && (
                  <motion.div
                    layoutId="activeStrategyDot"
                    className="absolute -bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Strategy Content */}
        <AnimatePresence mode="wait">
          {ActiveComponent && (
            <motion.div
              key={activeStrategy}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden"
            >
              <ActiveComponent />
            </motion.div>
          )}
        </AnimatePresence>

        {!activeStrategy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-slate-500"
          >
            <p className="text-lg">
              Select any strategy above to explore detailed information and
              performance insights. <br />
              <span className="text-gradient-gold">For illustration Purposes Only</span>

            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default InvestmentStrategies;
