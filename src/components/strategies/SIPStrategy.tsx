import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Award, Calculator, Zap } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  Legend,
} from "recharts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const whySIPPoints = [
  {
    icon: Zap,
    title: "Rupee Cost Averaging",
    description: "Invest more units when markets are low, fewer when high",
  },
  {
    icon: TrendingUp,
    title: "Power of Compounding",
    description: "Returns generate additional returns over time",
  },
  {
    icon: Calculator,
    title: "Disciplined Investing",
    description: "Build wealth systematically through regular investing",
  },
  {
    icon: Award,
    title: "Flexible Amount",
    description: "Start investing with as little as ₹500 per month",
  },
];

const SIPStrategy = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [years, setYears] = useState(10);
  const [sipResult, setSipResult] = useState<{
    invested: number;
    wealth: number;
  } | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  const calculateSIP = () => {
    const monthlyRate = expectedReturn / 12 / 100;
    const months = years * 12;
    const futureValue =
      monthlyInvestment *
      (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate));
    const totalInvested = monthlyInvestment * months;

    setSipResult({
      invested: Math.round(totalInvested),
      wealth: Math.round(futureValue),
    });

    const data = [];
    let sipValue = 0;

    for (let year = 1; year <= years; year++) {
      const monthsElapsed = year * 12;
      sipValue =
        monthlyInvestment *
        (((Math.pow(1 + monthlyRate, monthsElapsed) - 1) / monthlyRate) *
          (1 + monthlyRate));

      const lumpsumValue =
        totalInvested * Math.pow(1 + expectedReturn / 100, year);

      data.push({
        year: `Year ${year}`,
        sip: Math.round(sipValue),
        lumpsum: Math.round(lumpsumValue),
        invested: monthlyInvestment * monthsElapsed,
      });
    }

    setChartData(data);
  };

  useEffect(() => {
    calculateSIP();
  }, []);

  const compoundingData = [
    { year: "1", simple: 12000, compound: 12680 },
    { year: "3", simple: 36000, compound: 43100 },
    { year: "5", simple: 60000, compound: 82000 },
    { year: "10", simple: 120000, compound: 230000 },
    { year: "15", simple: 180000, compound: 500000 },
    { year: "20", simple: 240000, compound: 1000000 },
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
          Systematic Investment Plan (SIP)
        </h3>

        <p className="text-slate-600 leading-relaxed mb-8">
          SIP is a disciplined way to invest fixed amounts regularly in mutual
          funds. It removes the need to time the market and helps investors
          benefit from long-term compounding.
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
            <AlertTriangle className="w-8 h-8 text-amber-600" />
            <div>
              <p className="text-sm text-slate-500">Risk Level</p>
              <p className="text-lg font-semibold text-amber-700">Medium</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
            <Award className="w-8 h-8 text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Return Potential</p>
              <p className="text-lg font-semibold text-emerald-800">
                upto 15% p.a.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why SIP */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <Zap className="w-5 h-5 text-gold" />
          Why SIP Works So Well
        </h4>

        <div className="grid md:grid-cols-2 gap-6">
          {whySIPPoints.map((point, index) => (
            <div
              key={index}
              className="flex gap-4 bg-indigo/10 rounded-xl p-4"
            >
              <div className="w-12 h-12 rounded-lg bg-gold flex items-center justify-center">
                <point.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h5 className="font-medium text-indigo-900">{point.title}</h5>
                <p className="text-sm text-slate-600">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SIP Calculator */}
      <div className="bg-white border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-indigo-900">
          <Calculator className="w-5 h-5 text-gold" />
          SIP Calculator
        </h4>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <Label>Monthly Investment (₹)</Label>
            <Input
              type="number"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(+e.target.value)}
            />
          </div>

          <div>
            <Label>Expected Return (%)</Label>
            <Input
              type="number"
              value={expectedReturn}
              step="0.1"
              onChange={(e) => setExpectedReturn(+e.target.value)}
            />
          </div>

          <div>
            <Label>Time Period (Years)</Label>
            <Input
              type="number"
              value={years}
              onChange={(e) => setYears(+e.target.value)}
            />
          </div>
        </div>

        <Button variant="gold" onClick={calculateSIP}>
          Calculate SIP Returns
        </Button>

        {sipResult && (
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="bg-indigo/10 rounded-xl p-4">
              <p className="text-sm text-slate-500">Total Invested</p>
              <p className="text-2xl font-bold text-indigo-900">
                ₹{sipResult.invested.toLocaleString()}
              </p>
            </div>

            <div className="bg-indigo/10 rounded-xl p-4">
              <p className="text-sm text-slate-500">Expected Wealth</p>
              <p className="text-2xl font-bold text-gold">
                ₹{sipResult.wealth.toLocaleString()}
              </p>
            </div>

            <div className="bg-indigo/10 rounded-xl p-4">
              <p className="text-sm text-slate-500">Wealth Gain</p>
              <p className="text-2xl font-bold text-emerald-700">
                ₹
                {(sipResult.wealth - sipResult.invested).toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="bg-gradient-to-br from-indigo/15 via-white to-gold/10 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-lg font-semibold mb-6 text-indigo-900">
          Power of Compounding
        </h4>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={compoundingData}>
              <defs>
                <linearGradient id="sipGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(43 75% 55%)" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="hsl(43 75% 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 25% 85%)" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Area
                type="monotone"
                dataKey="compound"
                stroke="hsl(43 75% 55%)"
                fill="url(#sipGrad)"
                name="With Compounding"
              />
              <Line
                type="monotone"
                dataKey="simple"
                stroke="hsl(230 45% 55%)"
                strokeDasharray="5 5"
                dot={false}
                name="Without Compounding"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default SIPStrategy;
