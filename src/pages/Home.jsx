import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ResultCard from "../components/ResultCard";
const API = import.meta.env.VITE_API_URL;
export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const checkUrl = async () => {
    try {
      await axios.get(`${API}/api/v1/user/checkauth`, {
        withCredentials: true,
      });

      if (!url) {
        alert("Empty URL !!");
        return;
      }
      setLoading(true);
      setResult(null);
      try {
        const res = await axios.post(
          `${API}/api/v1/url/checkurl`,
          { url },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );

        setResult(res?.data);
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Error checking URL");
      }
      setLoading(false);
    } catch {
      alert("Login First!!");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center cyber-bg text-white px-4">
      <div className="bg-black/60 backdrop-blur-lg border border-cyan-400 shadow-[0_0_25px_rgba(0,255,255,0.3)] rounded-2xl p-8 w-full max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-cyan-400 mb-2">PhishGuard 🛡️</h1>

        <p className="text-gray-400 mb-6">
          Detect phishing URLs instantly and stay safe online
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Enter URL (e.g. https://example.com)"
            className="flex-1 border border-gray-700 bg-black/40 text-white px-4 py-3 rounded-lg shadow-sm 
            focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && checkUrl()}
          />

          <button
            onClick={checkUrl}
            className="bg-cyan-500 text-black px-6 py-3 rounded-lg 
            hover:bg-cyan-400 hover:shadow-[0_0_15px_cyan] 
            transition duration-200 font-semibold"
          >
            {loading ? "Checking..." : "Check"}
          </button>
        </div>

        <p className="text-sm text-gray-400 mt-3">
          Paste any suspicious link to analyze its safety
        </p>

        {/* Loading */}
        {loading && (
          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-150"></div>
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-300"></div>
          </div>
        )}

        {result && (
          <div className="mt-6">
            <ResultCard result={result} />
          </div>
        )}
      </div>
    </div>
  );
}
// http://testsafebrowsing.appspot.com/s/phishing.html
// http://malware.wicar.org
