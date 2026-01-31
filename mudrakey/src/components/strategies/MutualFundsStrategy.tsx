import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PieChart as PieIcon, AlertTriangle, Award, BarChart2 } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

const fundTypes = [
  { name: "Large Cap Funds", value: 30, color: "hsl(43 75% 55%)", description: "Top 100 companies by market cap" },
  { name: "Mid Cap Funds", value: 20, color: "hsl(230 45% 55%)", description: "Companies ranked 101–250" },
  { name: "Small Cap Funds", value: 15, color: "hsl(260 45% 60%)", description: "High-growth emerging companies" },
  { name: "Index Funds", value: 15, color: "hsl(150 40% 45%)", description: "Track indices like Nifty 50" },
  { name: "Debt Funds", value: 10, color: "hsl(200 45% 55%)", description: "Fixed-income instruments" },
  { name: "Hybrid Funds", value: 10, color: "hsl(350 55% 60%)", description: "Equity + debt combination" },
];

const generatePerformanceData = () => {
  const data = [];
  let fundValue = 100;
  let marketValue = 100;

  for (let i = 0; i < 24; i++) {
    fundValue += (Math.random() - 0.35) * 8;
    marketValue += (Math.random() - 0.4) * 6;

    data.push({
      month: `M${i + 1}`,
      fund: Math.max(fundValue, 60),
      market: Math.max(marketValue, 60),
    });
  }
  return data;
};

const MutualFundsStrategy = () => {
  const [performanceData, setPerformanceData] = useState(generatePerformanceData);

  useEffect(() => {
    const interval = setInterval(() => {
      setPerformanceData(generatePerformanceData());
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const portfolioAllocation = [
    { name: "Equity", value: 60, color: "hsl(43 75% 55%)" },
    { name: "Debt", value: 25, color: "hsl(230 45% 55%)" },
    { name: "Gold", value: 10, color: "hsl(45 85% 60%)" },
    { name: "Cash", value: 5, color: "hsl(220 10% 60%)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      {/* Overview */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h3 className="text-2xl font-serif font-bold text-indigo-900 mb-4">
          Mutual Funds
        </h3>

        <p className="text-slate-600 leading-relaxed mb-8">
          Mutual funds pool money from multiple investors to build diversified portfolios
          of equities, debt, or both. Managed by professionals, they offer an efficient
          way to invest with diversification and risk management.
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <AlertTriangle className="w-8 h-8 text-amber-600" />
            <div>
              <p className="text-sm text-slate-500">Risk Level</p>
              <p className="text-lg font-semibold text-amber-700">Varies by Type</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <Award className="w-8 h-8 text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Return Potential</p>
              <p className="text-lg font-semibold text-emerald-800">
                upto 18% p.a.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fund Types */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-8 flex items-center gap-2 text-indigo-900">
          <PieIcon className="w-5 h-5 text-gold" />
          Types of Mutual Funds
        </h4>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fundTypes}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  innerRadius={50}
                  paddingAngle={3}
                >
                  {fundTypes.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid hsl(230 25% 80%)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-4">
            {fundTypes.map((type, index) => (
              <div key={index} className="flex gap-3">
                <span className="w-3 h-3 rounded-full mt-1" style={{ backgroundColor: type.color }} />
                <div>
                  <p className="font-medium text-indigo-900 text-sm">{type.name}</p>
                  <p className="text-xs text-slate-600">{type.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Allocation */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-8 flex items-center gap-2 text-indigo-900">
          <BarChart2 className="w-5 h-5 text-gold" />
          Recommended Portfolio Allocation
        </h4>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={portfolioAllocation}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {portfolioAllocation.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {portfolioAllocation.map((item, i) => (
              <div key={i} className="bg-indigo/10 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold" style={{ color: item.color }}>
                  {item.value}%
                </p>
                <p className="text-xs text-slate-600">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance */}
      <div className="bg-gradient-to-br from-indigo/15 via-white to-gold/10 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Fund Performance vs Market Index
        </h4>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="fundGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(43 75% 55%)" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="hsl(43 75% 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis dataKey="month" stroke="hsl(230 20% 45%)" />
              <YAxis stroke="hsl(230 20% 45%)" />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid hsl(230 25% 80%)",
                  borderRadius: "8px",
                }}
              />

              <Legend />

              <Area
                type="monotone"
                dataKey="fund"
                stroke="hsl(43 75% 55%)"
                strokeWidth={2}
                fill="url(#fundGradient)"
                name="Active Fund"
              />

              <Line
                type="monotone"
                dataKey="market"
                stroke="hsl(230 45% 55%)"
                strokeDasharray="5 5"
                dot={false}
                name="Market Index"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default MutualFundsStrategy;
