import { motion } from "framer-motion";
import { Shield, AlertTriangle, Award, Calendar, Percent } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

const bondTypes = [
  {
    name: "Government Bonds",
    rate: "upto  7.1%",
    maturity: "5–10 Years",
    risk: "Very Low",
    riskColor: "text-emerald-700",
    description: "Backed by Government of India, safest investment option",
  },
  {
    name: "Corporate Bonds",
    rate: "upto  10%",
    maturity: "3–5 Years",
    risk: "Low–Medium",
    riskColor: "text-amber-700",
    description: "Issued by companies, higher returns with slightly more risk",
  },
  {
    name: "Tax-Free Bonds",
    rate: "upto  6%",
    maturity: "10–15 Years",
    risk: "Very Low",
    riskColor: "text-emerald-700",
    description: "Interest earned is tax-exempt, issued by PSUs",
  },
  {
    name: "RBI Bonds",
    rate: "upto  7.75%",
    maturity: "7 Years",
    risk: "Very Low",
    riskColor: "text-emerald-700",
    description: "Floating rate savings bonds by RBI",
  },
];

const yieldData = [
  { year: "1Y", govt: 6.8, corp: 8.2 },
  { year: "3Y", govt: 7.0, corp: 8.5 },
  { year: "5Y", govt: 7.2, corp: 9.0 },
  { year: "10Y", govt: 7.4, corp: 9.5 },
  { year: "15Y", govt: 7.5, corp: 10.0 },
];

const maturityReturns = [
  { year: "2020", returns: 7.2 },
  { year: "2021", returns: 6.8 },
  { year: "2022", returns: 7.5 },
  { year: "2023", returns: 7.8 },
  { year: "2024", returns: 7.1 },
];

const BondsStrategy = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      {/* Overview */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h3 className="text-2xl font-serif font-bold text-indigo-900 mb-4">
          Bond Investment
        </h3>

        <p className="text-slate-600 leading-relaxed mb-8">
          Bonds are fixed-income instruments where investors lend money to
          governments or corporations in exchange for regular interest payments
          and principal repayment at maturity. They offer stability, predictable
          income, and portfolio balance.
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <Shield className="w-8 h-8 text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Risk Level</p>
              <p className="text-lg font-semibold text-emerald-800">Low</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <Award className="w-8 h-8 text-indigo-700" />
            <div>
              <p className="text-sm text-slate-500">Return Potential</p>
              <p className="text-lg font-semibold text-indigo-800">
                upto 10% p.a.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bond Types */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <Percent className="w-5 h-5 text-gold" />
          Types of Bonds
        </h4>

        <div className="grid md:grid-cols-2 gap-6">
          {bondTypes.map((bond, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-gradient-to-br from-indigo/10 to-white rounded-xl p-6 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-3">
                <h5 className="font-semibold text-indigo-900">
                  {bond.name}
                </h5>
                <span className="text-xl font-bold text-gold">
                  {bond.rate}
                </span>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                {bond.description}
              </p>

              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo/70" />
                  <span className="text-slate-600">
                    {bond.maturity}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-indigo/70" />
                  <span className={bond.riskColor}>{bond.risk}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Yield Comparison */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Yield Comparison by Maturity
        </h4>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yieldData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis dataKey="year" stroke="hsl(230 20% 45%)" />
              <YAxis stroke="hsl(230 20% 45%)" unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  border: "1px solid hsl(230 25% 80%)",
                }}
              />
              <Legend />
              <Bar
                dataKey="govt"
                name="Government Bonds"
                fill="hsl(230 45% 48%)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="corp"
                name="Corporate Bonds"
                fill="hsl(43 65% 52%)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Historical Returns */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Historical Bond Returns
        </h4>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={maturityReturns}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis dataKey="year" stroke="hsl(230 20% 45%)" />
              <YAxis domain={[6, 9]} unit="%" stroke="hsl(230 20% 45%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  border: "1px solid hsl(230 25% 80%)",
                }}
              />
              <Line
                type="monotone"
                dataKey="returns"
                stroke="hsl(43 65% 52%)"
                strokeWidth={3}
                dot={{ fill: "hsl(43 65% 52%)", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Key Benefits of Bond Investing
        </h4>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Fixed Income",
              desc: "Predictable interest payments at regular intervals",
            },
            {
              title: "Capital Preservation",
              desc: "Principal amount returned at maturity",
            },
            {
              title: "Portfolio Stability",
              desc: "Reduces overall portfolio volatility",
            },
             {
              title: "More Secure",
              desc: "Provides higher safety as returns and repayment terms are predetermined",
            },
          ].map((benefit, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-5 text-center shadow-sm"
            >
              <h5 className="font-medium text-indigo-900 mb-2">
                {benefit.title}
              </h5>
              <p className="text-sm text-slate-600">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default BondsStrategy;
