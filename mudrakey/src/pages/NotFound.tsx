import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();
  const [dots, setDots] = useState("");

  useEffect(() => {
    console.error(
      "MudraKey Error 404 → Invalid route:",
      location.pathname
    );

    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);

    return () => clearInterval(interval);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-black text-green-400 flex items-center justify-center px-6">
      <div className="max-w-xl w-full font-mono text-sm">
        
        {/* Fake system header */}
        <div className="mb-6 text-green-500">
          MUDRAKEY SYSTEM v1.0
        </div>

        {/* Main error */}
        <h1 className="text-4xl font-bold text-red-500 mb-4 glitch">
          ERROR 404
        </h1>

        <p className="mb-4">
          Requested route not found:
          <br />
          <span className="text-red-400">
            {location.pathname}
          </span>
        </p>

        {/* Fake logs */}
        <div className="bg-green-900/10 border border-green-500/30 rounded p-4 mb-6 text-green-300">
          <p>› Initializing recovery sequence{dots}</p>
          <p>› Checking route registry</p>
          <p>› Access denied</p>
          <p className="text-red-400">› Process failed</p>
        </div>

        {/* Action */}
        <Link
          to="/"
          className="inline-block text-black bg-green-400 px-5 py-2 rounded hover:bg-green-300 transition"
        >
          Return to Safe Zone
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
