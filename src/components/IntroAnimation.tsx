
import { useState } from "react";
import { motion } from "motion/react";
import logo from "../assets/footer/footer.png";

export default function IntroAnimation() {
  const [showIntro, setShowIntro] = useState(true);

  if (!showIntro) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#151B20]"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{
        duration: 3,
        times: [0, 0.7, 1],
        ease: "easeInOut",
      }}
      onAnimationComplete={() => setShowIntro(false)}
    >
      <motion.img
        src={logo}
        alt="EyeVision Logo"
        className="w-[180px] sm:w-[230px] object-contain"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{
          scale: [0.2, 1.2, 1, 2],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 5,
          times: [0, 0.3, 0.7, 1],
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}
