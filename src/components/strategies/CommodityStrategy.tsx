import { motion } from "framer-motion";
import { TrendingUp, Gem } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  Legend,
  ComposedChart,
  Bar,
} from "recharts";

/* ================================
   DATA (UNCHANGED)
================================ */

const goldPriceData = [
  { year: "2015", price: 26343 },
  { year: "2016", price: 28623 },
  { year: "2017", price: 29667 },
  { year: "2018", price: 31438 },
  { year: "2019", price: 35220 },
  { year: "2020", price: 48651 },
  { year: "2021", price: 48720 },
  { year: "2022", price: 52670 },
  { year: "2023", price: 58745 },
  { year: "2024", price: 62100 },
  { year: "2025", price: 65000 },
];

const commodityVsInflation = [
  { year: "2015", gold: -6, silver: -14, inflation: 4.9 },
  { year: "2016", gold: 8, silver: 15, inflation: 4.5 },
  { year: "2017", gold: 6, silver: 2, inflation: 3.3 },
  { year: "2018", gold: 8, silver: -9, inflation: 3.9 },
  { year: "2019", gold: 12, silver: 15, inflation: 3.7 },
  { year: "2020", gold: 28, silver: 48, inflation: 6.2 },
  { year: "2021", gold: -4, silver: -12, inflation: 5.1 },
  { year: "2022", gold: 1, silver: -8, inflation: 6.7 },
  { year: "2023", gold: 15, silver: 7, inflation: 5.4 },
  { year: "2024", gold: 12, silver: 20, inflation: 4.5 },
  { year: "2025", gold: 8, silver: 10, inflation: 4.8 },
];

const commodityTypes = [
  { name: "Gold", icon: "🥇", description: "Safe haven during uncertainty", return: "upto 15%", risk: "Medium" },
  { name: "Silver", icon: "🥈", description: "Industrial + investment demand", return: "upto 20%", risk: "Medium–High" },
  { name: "Crude Oil", icon: "🛢️", description: "Global energy benchmark", return: "Variable", risk: "High" },
  { name: "Natural Gas", icon: "⛽", description: "Clean energy transition", return: "Variable", risk: "Very High" },
];

/* ================================
   COMPONENT
================================ */

const CommodityStrategy = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      {/* ================= Commodity Types ================= */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <Gem className="w-5 h-5 text-gold" />
          Types of Commodities
        </h4>

        <div className="grid md:grid-cols-2 gap-6">
          {commodityTypes.map((commodity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-gradient-to-br from-indigo/10 to-white rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{commodity.icon}</span>
                <h5 className="font-semibold text-indigo-900 text-lg">
                  {commodity.name}
                </h5>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                {commodity.description}
              </p>

              <div className="flex justify-between text-sm">
                <span className="text-slate-600">
                  Return: <span className="text-gold font-medium">{commodity.return}</span>
                </span>
                <span className="text-slate-600">
                  Risk: <span className="text-amber-700 font-medium">{commodity.risk}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= Gold Price Trend ================= */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <TrendingUp className="w-5 h-5 text-gold" />
          Gold Price Trend (₹ per 10g)
        </h4>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={goldPriceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
              <Area type="monotone" dataKey="price" stroke="#d4af37" fill="#d4af3722" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= Commodity vs Inflation ================= */}
      <div className="bg-white border border-indigo-200 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Commodity Returns vs Inflation (%)
        </h4>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={commodityVsInflation}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis unit="%" />
              <Tooltip />
              <Legend />
              <Bar dataKey="gold" fill="#d4af37" />
              <Bar dataKey="silver" fill="#9ca3af" />
              <Line dataKey="inflation" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= Investment Options ================= */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Ways to Invest in Commodities
        </h4>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Physical Gold / Silver", desc: "Jewellery, coins, or bars from trusted dealers" },
            { title: "Gold ETFs", desc: "Digitally trade gold on stock exchanges" },
            { title: "Sovereign Gold Bonds", desc: "Government-backed bonds with annual interest" },
          ].map((option, i) => (
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm">
              <h5 className="font-medium text-indigo-900 mb-2">{option.title}</h5>
              <p className="text-sm text-slate-600">{option.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default CommodityStrategy;
