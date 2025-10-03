import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 z-50">
      {/* Animated Circle */}
      <motion.div
        className="w-20 h-20 rounded-full border-4 border-t-transparent border-sky-500"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />

      {/* Glow Text */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute mt-28 text-white text-xl font-semibold tracking-wide"
      >
        Loading AiVonix...
      </motion.h1>
    </div>
  );
};

export default Loader;
