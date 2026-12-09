import { useEffect } from "react";
import { motion } from "framer-motion";
import { pageTransition } from "../animations/motionVariants";

export default function PageTransition({ children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}
