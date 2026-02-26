import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Nav/images/logo.png'; // Yo'l to'g'riligiga ishonch hosil qiling

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f8fafc]">
      <div className="relative flex items-center justify-center">
        
        {/* 1. Tashqi neonli aylana */}
        <motion.div
          animate={{
            rotate: 360,
            borderRadius: ["50% 50%", "40% 60%", "60% 40%", "50% 50%"],
          }}
          transition={{
            rotate: { repeat: Infinity, duration: 2, ease: "linear" },
            borderRadius: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
          }}
          className="absolute w-32 h-32 border-t-4 border-b-4 border-[#FA8232] shadow-[0_0_20px_rgba(250,130,50,0.4)]"
        />

        {/* 2. Ichki teskari aylanuvchi halqa */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute w-24 h-24 border-r-4 border-l-4 border-[#1B6392] rounded-full opacity-60"
        />

        {/* 3. Markaziy Logo animatsiyasi */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{ 
            scale: [0.8, 1.1, 0.8],
            opacity: [0.5, 1, 0.5] 
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut"
          }}
          className="z-10 bg-white p-4 rounded-full shadow-xl"
        >
          <img src={Logo} alt="Loading..." className="h-10 w-auto object-contain" />
        </motion.div>
      </div>

      {/* 4. Pastdagi yuklanish matni */}
      <motion.div 
        className="mt-12 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-[#1B6392] font-bold tracking-[0.3em] text-sm uppercase mb-2">
          Loading
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ 
                scale: [1, 1.5, 1],
                backgroundColor: ["#1B6392", "#FA8232", "#1B6392"] 
              }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }}
              className="w-2 h-2 rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Loader;