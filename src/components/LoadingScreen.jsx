import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Shield, Database, FileCheck } from "lucide-react";

const steps = [
  { icon: Brain, text: "Initializing AI Models", progress: 25 },
  { icon: Shield, text: "Loading Security Protocols", progress: 50 },
  { icon: Database, text: "Connecting Legal Database", progress: 75 },
  { icon: FileCheck, text: "Ready for Legal Automation", progress: 100 }
];

export default function LoadingScreen({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;
        
        // Update step based on progress
        const newStep = steps.findIndex(step => next <= step.progress);
        if (newStep !== -1 && newStep !== currentStep) {
          setCurrentStep(newStep);
        }
        
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onLoadingComplete();
          }, 500);
          return 100;
        }
        return next;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onLoadingComplete, currentStep]);

  const CurrentIcon = steps[currentStep]?.icon || Brain;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-gradient-to-br from-[#F8F2EC] via-white to-[#F8F2EC] flex items-center justify-center z-50"
    >
      <div className="text-center">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 justify-center">
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Brain className="w-16 h-16 text-[#C8A882]" />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-[#C8A882]/30 rounded-full"
              />
            </div>
            <div>
              <h1 className="text-[#C8A882] text-3xl font-light font-serif text-center">
                LEGALTECH AI
              </h1>
              <p className="text-sm text-center tracking-widest text-[#C8A882] font-light">
                Legal Automation Platform
              </p>
            </div>
          </div>
        </motion.div>

        {/* Current Step */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <CurrentIcon className="w-8 h-8 text-[#C8A882] mx-auto mb-2" />
          <h2 className="text-xl font-serif font-light text-[#0F0F0F] mb-2">
            {steps[currentStep]?.text}
          </h2>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-80 mx-auto mb-4">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-[#C8A882] to-[#FF5C8D] h-full rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <motion.p 
            className="text-sm text-gray-500 mt-2 font-sans font-light"
          >
            {progress}% Complete
          </motion.p>
        </div>

        {/* Professional Loading Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-sm text-gray-400 font-sans font-light"
        >
          Preparing your AI-powered legal workspace...
        </motion.p>
      </div>
    </motion.div>
  );
}