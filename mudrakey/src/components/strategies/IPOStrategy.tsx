import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Award, ArrowRight, DollarSign } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Legend,
  Cell,
} from "recharts";

const ipoFlowSteps = [
  { step: 1, title: "Company Files DRHP", description: "Draft Red Herring Prospectus submitted to SEBI" },
  { step: 2, title: "SEBI Approval", description: "Regulatory review and approval process" },
  { step: 3, title: "Price Band Set", description: "Issue price range determined by company" },
  { step: 4, title: "IPO Opens", description: "Subscription window opens for investors" },
  { step: 5, title: "Allotment", description: "Shares allocated based on subscription" },
  { step: 6, title: "Listing Day", description: "Stock starts trading on exchange" },
];

const generateIPOData = () => {
  const ipos = ["Zomato", "Paytm", "Nykaa", "LIC", "Delhivery", "Adani Wilmar", "Rainbow", "Glenmark"];
  return ipos.map((name) => {
    const issuePrice = Math.floor(Math.random() * 500) + 100;
    const change = (Math.random() - 0.3) * 100;
    const listingPrice = issuePrice + change;
    return {
      name,
      issuePrice: Math.round(issuePrice),
      listingPrice: Math.round(listingPrice),
      gain: Math.round(((listingPrice - issuePrice) / issuePrice) * 100),
    };
  });
};

const IPOStrategy = () => {
  const [ipoData, setIpoData] = useState(generateIPOData);

  useEffect(() => {
    const interval = setInterval(() => {
      setIpoData(generateIPOData());
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      {/* Overview */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h3 className="text-2xl font-serif font-bold text-indigo-900 mb-4">
          Initial Public Offering (IPO)
        </h3>

        <p className="text-slate-600 leading-relaxed mb-8">
          An IPO allows a private company to offer shares to the public for the first
          time. IPOs provide early access to companies entering public markets but
          involve higher uncertainty and require careful evaluation.
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-sm text-slate-500">Risk Level</p>
              <p className="text-lg font-semibold text-red-700">High</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <Award className="w-8 h-8 text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Return Potential</p>
              <p className="text-lg font-semibold text-emerald-800">
               upto Variable (±50%)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* IPO Flow */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-8 flex items-center gap-2 text-indigo-900">
          <TrendingUp className="w-5 h-5 text-gold" />
          IPO Process Flow
        </h4>

        <div className="grid md:grid-cols-6 gap-6">
          {ipoFlowSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-indigo/10 to-white rounded-xl p-5 h-full shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center mb-3 font-semibold">
                  {step.step}
                </div>

                <h5 className="font-medium text-indigo-900 text-sm mb-2">
                  {step.title}
                </h5>

                <p className="text-xs text-slate-600">
                  {step.description}
                </p>
              </div>

              {index < ipoFlowSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2">
                  <ArrowRight className="w-4 h-4 text-gold" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Issue vs Listing */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <DollarSign className="w-5 h-5 text-gold" />
          Issue Price vs Listing Price
        </h4>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={ipoData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis type="number" stroke="hsl(230 20% 45%)" />
              <YAxis type="category" dataKey="name" width={90} stroke="hsl(230 20% 45%)" />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid hsl(230 25% 80%)",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => `₹${value}`}
              />

              <Legend />

              <Bar dataKey="issuePrice" name="Issue Price" fill="hsl(230 45% 50%)" radius={[0, 4, 4, 0]} />
              <Bar dataKey="listingPrice" name="Listing Price" fill="hsl(43 70% 55%)" radius={[0, 4, 4, 0]} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Listing Gains */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Listing Day Performance (%)
        </h4>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ipoData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis
                dataKey="name"
                stroke="hsl(230 20% 45%)"
                angle={-35}
                textAnchor="end"
                height={60}
              />
              <YAxis stroke="hsl(230 20% 45%)" unit="%" />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid hsl(230 25% 80%)",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => `${value}%`}
              />

              <Bar dataKey="gain" radius={[4, 4, 0, 0]}>
                {ipoData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.gain >= 0 ? "hsl(140 55% 45%)" : "hsl(0 65% 55%)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key Considerations */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Important IPO Considerations
        </h4>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "Due Diligence", desc: "Review DRHP, financials, and business model" },
            { title: "Valuation Check", desc: "Compare pricing with industry peers" },
            { title: "Promoter Background", desc: "Assess management credibility" },
            { title: "Use of Funds", desc: "Understand how capital will be deployed" },
          ].map((point, i) => (
            <div key={i} className="flex gap-4 bg-white rounded-xl p-5 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-gold text-white flex items-center justify-center font-semibold">
                {i + 1}
              </div>
              <div>
                <h5 className="font-medium text-indigo-900">{point.title}</h5>
                <p className="text-sm text-slate-600">{point.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default IPOStrategy;
