import { useEffect, useState } from "react";

export default function About() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setShow(true);
  }, []);
  return (
    <div className="min-h-screen cyber-bg text-white px-4 py-10">
      <h1
        className={`text-4xl font-bold text-cyan-400 text-center mb-10 
        transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
      >
        About Project ℹ️
      </h1>

      <div
        className={`max-w-4xl mx-auto bg-black/60 backdrop-blur-lg 
        border border-cyan-400 shadow-[0_0_25px_rgba(0,255,255,0.3)] 
        rounded-2xl p-8 transition-all duration-700 delay-200
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <p className="mb-4 text-gray-300 leading-relaxed">
          Phishing websites are fraudulent platforms designed to steal sensitive
          information like login credentials, banking details, and personal
          data.
        </p>

        <p className="mb-4 text-gray-300 leading-relaxed">
          This system detects phishing URLs using machine learning techniques
          combined with API-based threat intelligence. Users can simply enter a
          URL and instantly receive a security analysis.
        </p>

        <h2 className="text-xl font-semibold text-cyan-300 mt-6 mb-3">
          Features 🚀
        </h2>
        <ul className="list-disc ml-6 text-gray-300 space-y-1">
          <li>Real-time URL analysis</li>
          <li>Phishing detection system</li>
          <li>Scan history tracking</li>
          <li>Modern and responsive UI</li>
        </ul>

        <h2 className="text-xl font-semibold text-cyan-300 mt-6 mb-3">
          Tech Stack 💻
        </h2>
        <ul className="list-disc ml-6 text-gray-300 space-y-1">
          <li>Frontend: React + Tailwind CSS</li>
          <li>Backend: Node.js + Express</li>
          <li>Database: MongoDB</li>
          <li>Machine Learning Integration</li>
        </ul>

        <div className="mt-8 flex justify-center gap-6">
          <a
            href="https://github.com/Harshitharsh12"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 rounded-lg border border-gray-400 
                       hover:border-white hover:shadow-[0_0_10px_rgba(255,255,255,0.6)]
                       transition duration-300"
          >
            GitHub 🐙
          </a>

          <a
            href="https://www.linkedin.com/in/harshit-kaira-a72823284/"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 rounded-lg border border-blue-400 
                       hover:border-blue-500 hover:shadow-[0_0_10px_rgba(59,130,246,0.7)]
                       transition duration-300"
          >
            LinkedIn 💼
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-500 text-center">
          ⚡ Built for security awareness & smart browsing
        </p>
      </div>
    </div>
  );
}
