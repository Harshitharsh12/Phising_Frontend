import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API = import.meta.env.VITE_API_URL;

export default function Phising() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          `${API}/api/v1/scan/history`,
          {
            withCredentials: true,
          },
        );
        setHistory(res?.data);
      } catch {
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen cyber-bg text-white px-4 py-10">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
        Phising Scan 📜
      </h1>

      <div className="max-w-4xl mx-auto bg-black/60 backdrop-blur-lg border border-cyan-400 rounded-2xl p-6">
        {loading ? (
          <p className="text-center text-gray-400 animate-pulse">
            Loading history...
          </p>
        ) : history.length === 0 ? (
          <p className="text-gray-400 text-center">No history found</p>
        ) : (
          <div className="space-y-4">
            {history
              .filter((item) => !item.isSafe)
              .map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border border-gray-700 bg-black/40 hover:border-cyan-400 transition"
                >
                  <p className="break-all text-sm text-gray-300">{item.url}</p>

                  <div className="flex justify-between items-center mt-2 text-sm">
                    <span
                      className={`font-semibold ${
                        item.isSafe ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {item.isSafe ? "Safe ✅" : "Phishing ❌"}
                    </span>

                    <span className="text-gray-500">
                      {new Date(item.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
