import { motion } from "framer-motion";

const ResultCard = ({ result }) => {
  const isSafe = result?.isSafe;
  const stats = result?.stats;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mt-8 p-6 rounded-2xl w-full max-w-md text-center 
      border backdrop-blur-lg
      ${
        isSafe
          ? "border-green-400 shadow-[0_0_25px_rgba(34,197,94,0.4)]"
          : "border-red-400 shadow-[0_0_25px_rgba(239,68,68,0.4)]"
      }
      bg-black/60`}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="text-5xl mb-3"
      >
        {isSafe ? "🛡️" : "⚠️"}
      </motion.div>

      <h2
        className={`text-2xl font-bold mb-2 ${
          isSafe ? "text-green-400" : "text-red-400"
        }`}
      >
        {isSafe ? "Safe Website" : "Phishing Detected"}
      </h2>

      <p className="text-gray-400 text-sm break-all mb-4">{result?.url}</p>

      {stats && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 mt-4"
        >
          <div className="bg-red-500/10 border border-red-400 rounded-lg p-3">
            <p className="text-red-400 font-bold text-lg">{stats.malicious}</p>
            <p className="text-xs text-gray-400">Malicious</p>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-400 rounded-lg p-3">
            <p className="text-yellow-400 font-bold text-lg">
              {stats.suspicious}
            </p>
            <p className="text-xs text-gray-400">Suspicious</p>
          </div>

          <div className="bg-green-500/10 border border-green-400 rounded-lg p-3">
            <p className="text-green-400 font-bold text-lg">{stats.harmless}</p>
            <p className="text-xs text-gray-400">Harmless</p>
          </div>
        </motion.div>
      )}

      <motion.div
        animate={{
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className={`absolute inset-0 rounded-2xl pointer-events-none ${
          isSafe
            ? "shadow-[0_0_40px_rgba(34,197,94,0.2)]"
            : "shadow-[0_0_40px_rgba(239,68,68,0.2)]"
        }`}
      />
    </motion.div>
  );
};

export default ResultCard;
