import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Award, Calculator } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const equityVsDebtData = [
  { year: "2019", equity: 12, debt: 7 },
  { year: "2020", equity: -8, debt: 6 },
  { year: "2021", equity: 22, debt: 5 },
  { year: "2022", equity: 5, debt: 6.5 },
  { year: "2023", equity: 18, debt: 7 },
  { year: "2024", equity: 15, debt: 7.2 },
];

const debtTypesData = [
  { name: "Government Bonds", return: 7.2, risk: "Low" },
  { name: "Corporate Bonds", return: 8.5, risk: "Medium" },
  { name: "Fixed Deposits", return: 6.5, risk: "Very Low" },
  { name: "Debt Mutual Funds", return: 7.8, risk: "Low–Medium" },
];

const DebtStrategy = () => {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(7.5);
  const [tenure, setTenure] = useState(5);
  const [emi, setEmi] = useState<number | null>(null);

  const calculateEMI = () => {
    const yearlyRate = rate / 100;
    const totalValue = principal * Math.pow(1 + yearlyRate, tenure);
    setEmi(Math.round(totalValue / (tenure * 12)));
  };

  const generateYearlyData = () => {
    const data = [];
    let balance = principal;

    for (let year = 1; year <= tenure; year++) {
      const interest = balance * (rate / 100);
      balance += interest;

      data.push({
        year: `Year ${year}`,
        total: Math.round(balance),
        interest: Math.round(balance - principal),
      });
    }
    return data;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      {/* Overview */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h3 className="text-2xl font-serif font-bold text-indigo-900 mb-4">
          Debt Investment
        </h3>

        <p className="text-slate-600 leading-relaxed mb-8">
          Debt investments offer predictable returns by lending money to
          governments or institutions. They are ideal for conservative investors
          focused on capital preservation and steady income.
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
            <Shield className="w-8 h-8 text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Risk Level</p>
              <p className="text-lg font-semibold text-emerald-800">Low</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
            <Award className="w-8 h-8 text-indigo-700" />
            <div>
              <p className="text-sm text-slate-500">Return Potential</p>
              <p className="text-lg font-semibold text-indigo-800">
                upto 8% p.a.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Calculator */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <Calculator className="w-5 h-5 text-gold" />
          Debt Returns Calculator
        </h4>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <Label>Principal Amount (₹)</Label>
            <Input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(+e.target.value)}
            />
          </div>

          <div>
            <Label>Interest Rate (%)</Label>
            <Input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
            />
          </div>

          <div>
            <Label>Tenure (Years)</Label>
            <Input
              type="number"
              value={tenure}
              onChange={(e) => setTenure(+e.target.value)}
            />
          </div>
        </div>

        <Button variant="gold" onClick={calculateEMI}>
          Calculate Returns
        </Button>

        {emi && (
          <div className="mt-6 bg-indigo/10 rounded-xl p-4">
            <p className="text-sm text-slate-500">Estimated Monthly Return</p>
            <p className="text-3xl font-bold text-gold">
              ₹{emi.toLocaleString()}
            </p>
          </div>
        )}

        {/* Yearly Growth */}
        <div className="h-64 mt-8">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={generateYearlyData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="total"
                stroke="hsl(43 75% 55%)"
                strokeWidth={2}
                name="Total Value"
              />
              <Line
                type="monotone"
                dataKey="interest"
                stroke="hsl(150 45% 45%)"
                strokeWidth={2}
                name="Interest Earned"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Equity vs Debt */}
      <div className="bg-gradient-to-br from-indigo/15 via-white to-gold/10 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Equity vs Debt Returns (Annual %)
        </h4>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={equityVsDebtData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="equity"
                fill="hsl(43 75% 55%)"
                name="Equity"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="debt"
                fill="hsl(230 45% 55%)"
                name="Debt"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Debt Types */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Types of Debt Instruments
        </h4>

        <div className="grid md:grid-cols-2 gap-4">
          {debtTypesData.map((type, index) => (
            <div key={index} className="bg-indigo/10 rounded-xl p-4">
              <h5 className="font-medium text-indigo-900">{type.name}</h5>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-slate-600">
                  Return:{" "}
                  <span className="text-gold font-semibold">
                    upto  {type.return}%
                  </span>
                </span>
                <span className="text-slate-600">
                  Risk:{" "}
                  <span className="text-emerald-700 font-medium">
                    {type.risk}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default DebtStrategy;
