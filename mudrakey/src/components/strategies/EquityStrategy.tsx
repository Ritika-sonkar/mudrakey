import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Award } from "lucide-react";

// Import your screenshots from assets
import nifty50Img from "@/assets/graph/nifty-50.png";
import tataSteelImg from "@/assets/graph/tata steel.png";
import wiproImg from "@/assets/graph/wipro.png";
import sbinImg from "@/assets/graph/sbi.png";
import indigoImg from "@/assets/graph/indigo.png";
import iciciImg from "@/assets/graph/icici.png";

// Correct current NIFTY 50 companies (latest from NSE) :contentReference[oaicite:2]{index=2}
const nifty50Companies = [
"Tata Steel",
"LT",
"Axis Bank",
"TMPV",
"NTPC",
"Eternal",
"Hindalco",
"Adani Ports",
"Coal India",
"ONGC",
"JSW Steel",
"ICICI Bank",
"Wipro",
"Adani ENT",
"Bajaj Auto",
"Bharti Airtel",
"Pawer Grid",
"Bajaj Finsv",
"SBIN",
"Shriram Fin",
"HDFC Bank",
"Bajaj Finance",
"Techm",
"Grasim",
"EICHERMOT",
"Kotak Bank",
"Jio Fin",
"INFY",
"HDFC Life",
"Nestle IND",
"HCL Tech",
"Reliance",
"Cipla",
"ITC",
"Ultra CEMCO",
"Titan",
"Max Health",
"Apollo Hosp",
"Trent",
"DRREDDY",
"Sun Pharma",
"Hind Unilvr",
"Bel",
"M&M",
"TCS",
"Tata Consum",
"Maruti",
"SBI Life",
"Indigo",
"Asian Paints"

];

const selectedCompanies = [
  { name: "Tata Steel", img: tataSteelImg },
  { name: "Wipro", img: wiproImg },
  { name: "SBI", img: sbinImg },
  { name: "IndiGo Paints", img: indigoImg },
  { name: "ICICI Bank", img: iciciImg },
];

const EquityStrategy = () => {
  const [openGraph, setOpenGraph] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-14"
    >
      {/* ========= OVERVIEW (DO NOT CHANGE) ========= */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h3 className="text-2xl font-serif font-bold text-indigo-900 mb-4">
          Equity Investment
        </h3>

        <p className="text-slate-600 leading-relaxed mb-8">
          Equity investments involve buying shares of companies, making you a
          partial owner. Equities offer the highest long-term growth potential
          but also come with higher volatility, making them suitable for
          long-term investors with higher risk tolerance.
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <AlertTriangle className="w-8 h-8 text-amber-700" />
            <div>
              <p className="text-sm text-slate-500">Risk Level</p>
              <p className="text-lg font-semibold text-amber-800">High</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/80 rounded-xl p-4 shadow-sm">
            <Award className="w-8 h-8 text-emerald-700" />
            <div>
              <p className="text-sm text-slate-500">Return Potential</p>
              <p className="text-lg font-semibold text-emerald-800">
                upto 30% p.a.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========= NIFTY 50 GRAPH ========= */}
      <div className=" border border-indigo/60 rounded-2xl p-8 bg-gradient-to-br from-indigo/20 via-white to-gold/15 ">
        <h4 className="text-xl font-semibold text-indigo-900 mb-6">
          Nifty 50 – 10+ Year Chart
        </h4>

        <div className="border rounded-xl overflow-hidden">
          {/* Replace this with your static screenshot */}
          <img src={nifty50Img} alt="Nifty 50 long-term chart" className="w-full object-contain" />
        </div>
      </div>

      {/* ========= NIFTY 50 COMPANIES GRID ========= */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-xl font-semibold text-indigo-950 mb-6">
          Nifty 50 Companies
        </h4>

        <div className="grid grid-cols-5 gap-3">
          {nifty50Companies.map((name) => (
            <div
              key={name}
              className="bg-lime-400 border border-green-500 rounded-lg p-4 text-xs text-center font-medium text-indigo-900"
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      {/* ========= CLICKABLE SELECTED COMPANY GRAPHS ========= */}
      <div className="bg-gradient-to-br from-indigo/20 via-white to-gold/15 border border-indigo/20 rounded-2xl p-8">
        <h4 className="text-xl font-semibold text-indigo-900 mb-6">
          Tap to View 10-Year Chart
        </h4>

        <div className="flex flex-wrap gap-4">
          {selectedCompanies.map((item) => (
            <button
              key={item.name}
              onClick={() =>
                setOpenGraph(openGraph === item.name ? null : item.name)
              }
              className="bg-indigo/10 border border-indigo/20 text-indigo-900 font-medium px-4 py-2 rounded-lg hover:bg-indigo/20 transition"
            >
              {item.name}
            </button>
          ))}
        </div>

        {openGraph && (
          <div className="mt-6 border rounded-xl overflow-hidden">
            {selectedCompanies
              .filter((c) => c.name === openGraph)
              .map((c) => (
                <img
                  key={c.name}
                  src={c.img}
                  alt={`${c.name} 10-year chart`}
                  className="w-full object-contain"
                />
              ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default EquityStrategy;
