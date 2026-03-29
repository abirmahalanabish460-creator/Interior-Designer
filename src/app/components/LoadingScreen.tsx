import { motion } from 'motion/react';
import { Home } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      <div className="flex flex-col items-center gap-8">
        {/* Home Icon with Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.2,
          }}
        >
          <Home className="w-16 h-16 text-white" strokeWidth={1.5} />
        </motion.div>

        {/* Studio Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl text-white tracking-[0.2em] mb-2">SPACE & SOUL</h1>
          <p className="text-sm text-gray-400 tracking-[0.3em]">INTERIOR DESIGN STUDIO</p>
          <p className="text-xs text-gray-500 tracking-[0.3em] mt-1">KOLKATA</p>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-64 h-[1px] bg-gray-800 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-white"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Progress Percentage */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-white text-sm tracking-widest"
        >
          {progress}%
        </motion.p>
      </div>

      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-gray-900/50 to-transparent pointer-events-none" />
    </motion.div>
  );
}
