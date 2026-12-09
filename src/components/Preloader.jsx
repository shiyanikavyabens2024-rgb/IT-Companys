import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080D1C]"
        >
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-2xl border-2 border-transparent border-t-[#22D3EE] border-r-[#8B5CF6]" />
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-[#2563EB] to-[#8B5CF6]" />
          </div>
          <p className="mt-4 font-mono text-xs tracking-[0.28em] text-[#22D3EE]">
            TECHNOVA SOLUTIONS
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
