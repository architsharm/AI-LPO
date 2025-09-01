import React from "react";
import { motion } from "framer-motion";

export default function TransitionCircle() {
  return (
    <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2 z-30">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative w-[140px] h-[140px] md:w-[160px] md:h-[160px] lg:w-[180px] lg:h-[180px]"
      >
        {/* Outer Circle */}
        <div className="absolute inset-0 bg-[#F5E6D8] rounded-full shadow-xl p-3 md:p-4 lg:p-5">
          {/* Inner White Circle */}
          <div className="w-full h-full rounded-full flex flex-col items-center justify-center bg-white text-center">
            <div className="px-2 py-1 w-full h-full flex flex-col items-center justify-center">
              <h3 
                className="font-serif font-normal text-[#333333] leading-tight mb-1"
                style={{ 
                  fontSize: 'clamp(14px, 4vw, 16px)',
                  letterSpacing: '1.5px',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.15)'
                }}
              >
                LEGALTECH AI
              </h3>
              <p 
                className="font-sans text-[#C8A882] tracking-wider font-light"
                style={{ 
                  fontSize: 'clamp(9px, 2.5vw, 11px)',
                  letterSpacing: '1px'
                }}
              >
                Legal Automation
              </p>
            </div>
          </div>
        </div>

        {/* Animated Border */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-dashed border-[#C8A882]/30 rounded-full"
        />
      </motion.div>
    </div>
  );
}