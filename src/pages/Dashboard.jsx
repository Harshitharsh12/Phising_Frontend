import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API = import.meta.env.VITE_API_URL;


export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    safe: 0,
    phishing: 0,
  });
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          `${API}/api/v1/scan/dashboard`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );

        const data = res?.data;
        const total = data?.total;
        const safe = data?.safe;
        const phishing = data?.phishing;
        setStats({ total, safe, phishing });
      } catch {
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen cyber-bg text-white px-4 py-10">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-10">
        Dashboard 📊
      </h1>

      {loading ? (
        <p className="text-center text-gray-400 animate-pulse">
          Loading stats...
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div
            onClick={() => {
              navigate("/history");
            }}
            className="bg-black/60 backdrop-blur-lg border border-cyan-400 p-6 rounded-xl text-center hover:scale-105 transition"
          >
            <h2 className="text-lg text-gray-400">Total Scans</h2>
            <p className="text-3xl font-bold mt-2 text-cyan-400">
              {stats.total}
            </p>
          </div>

          <div
            onClick={() => {
              navigate("/safe");
            }}
            className="bg-black/60 backdrop-blur-lg border border-green-400 p-6 rounded-xl text-center hover:scale-105 transition"
          >
            <h2 className="text-lg text-gray-400">Safe Sites</h2>
            <p className="text-3xl font-bold mt-2 text-green-400">
              {stats.safe}
            </p>
          </div>

          <div
            onClick={() => {
              navigate("/phising");
            }}
            className="bg-black/60 backdrop-blur-lg border border-red-400 p-6 rounded-xl text-center hover:scale-105 transition"
          >
            <h2 className="text-lg text-gray-400">Phishing</h2>
            <p className="text-3xl font-bold mt-2 text-red-400">
              {stats.phishing}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
