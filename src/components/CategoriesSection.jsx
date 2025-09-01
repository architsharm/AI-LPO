import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Brain } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const categories = [
  {
    id: 1,
    key: "document_automation",
    title: "Document Automation",
    description: "AI-powered contract generation, legal document creation, and automated form completion with expert review.",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 8L36 8C38.2091 8 40 9.79086 40 12L40 36C40 38.2091 38.2091 40 36 40L12 40C9.79086 40 8 38.2091 8 36L8 12C8 9.79086 9.79086 8 12 8Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 16L32 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 22L32 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 28L28 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="20" cy="32" r="2" fill="currentColor"/>
        <circle cx="28" cy="32" r="2" fill="currentColor"/>
      </svg>
    ),
    bgColor: "bg-[#F5E6D8]"
  },
  {
    id: 2,
    key: "legal_research",
    title: "Legal Research & Analysis",
    description: "Comprehensive case law research, precedent analysis, and legal opinion generation with paralegal verification.",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="21" cy="21" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="m33 33 4.35 4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M17 17L25 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M25 17L17 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="35" cy="13" r="2" fill="currentColor"/>
        <circle cx="13" cy="35" r="2" fill="currentColor"/>
      </svg>
    ),
    bgColor: "bg-[#E8F4F8]"
  },
  {
    id: 3,
    key: "contract_review",
    title: "Contract Review & Analysis",
    description: "AI-powered contract analysis, risk assessment, and clause recommendation with expert legal oversight.",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 6L34 6C36.2091 6 38 7.79086 38 10L38 38C38 40.2091 36.2091 42 34 42L14 42C11.7909 42 10 40.2091 10 38L10 10C10 7.79086 11.7909 6 14 6Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 14L30 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 20L30 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 26L26 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M30 32L31 33L34 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    bgColor: "bg-white border border-[#C8A882]/20"
  },
  {
    id: 4,
    key: "case_management",
    title: "Case Management & Tracking",
    description: "Automated case file organization, deadline tracking, and progress monitoring with real-time updates.",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 8L32 8C34.2091 8 36 9.79086 36 12L36 36C36 38.2091 34.2091 40 32 40L16 40C13.7909 40 12 38.2091 12 36L12 12C12 9.79086 13.7909 8 16 8Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M20 4L28 4C29.1046 4 30 4.89543 30 6L30 10C30 11.1046 29.1046 12 28 12L20 12C18.8954 12 18 11.1046 18 10L18 6C18 4.89543 18.8954 4 20 4Z" stroke="currentColor" strokeWidth="2"/>
        <circle cx="20" cy="20" r="1" fill="currentColor"/>
        <circle cx="24" cy="24" r="1" fill="currentColor"/>
        <circle cx="20" cy="28" r="1" fill="currentColor"/>
        <path d="M24 20L32 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M28 24L32 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24 28L30 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    bgColor: "bg-[#F0F8E8]"
  },
  {
    id: 5,
    key: "compliance_audit",
    title: "Compliance & Audit Support",
    description: "Automated compliance checking, regulatory analysis, and audit preparation with medical professional oversight.",
    icon: (
      <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4L30 10L24 16L18 10L24 4Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M24 16L24 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="16" cy="24" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M20 20L28 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="36" r="2" fill="currentColor"/>
      </svg>
    ),
    bgColor: "bg-[#F8E8F0]"
  }
];

export default function CategoriesSection() {
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 1;
    const scrollDelay = 50;

    const autoScroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
        scrollAmount = 0;
        scrollContainer.scrollLeft = 0;
      } else {
        scrollAmount += scrollStep;
        scrollContainer.scrollLeft = scrollAmount;
      }
    };

    const intervalId = setInterval(autoScroll, scrollDelay);

    const handleMouseEnter = () => clearInterval(intervalId);
    const handleMouseLeave = () => {
      const newIntervalId = setInterval(autoScroll, scrollDelay);
      return newIntervalId;
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', () => {
      clearInterval(intervalId);
      const newIntervalId = setInterval(autoScroll, scrollDelay);
    });

    return () => {
      clearInterval(intervalId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#C8A882]/10 rounded-full px-4 py-2 mb-6">
            <Brain className="w-4 h-4 text-[#C8A882]" />
            <span className="font-sans text-sm text-[#C8A882] font-medium">Our Expertise</span>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[#0F0F0F]">Comprehensive Legal</span>
            <br />
            <span className="text-[#C8A882]">AI Solutions</span>
          </h2>
          
          <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our world of AI-powered legal services, each designed to deliver exceptional accuracy and rapid turnaround times.
          </p>
        </motion.div>

        {/* Auto-Scrolling Categories */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none" />
          
          {/* Scrollable Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 cursor-pointer"
            style={{ 
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {/* Duplicate categories for seamless loop */}
            {[...categories, ...categories].map((category, index) => (
              <Link 
                key={`${category.id}-${index}`} 
                to={createPageUrl(`Services?category=${category.key}`)} 
                className="flex-shrink-0 w-80 group cursor-pointer"
              >
                <motion.div
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: (index % categories.length) * 0.1,
                    ease: "easeOut"
                  }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <div className={`${category.bgColor} rounded-3xl p-6 h-full flex flex-col hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2 min-h-[280px]`}>
                    {/* Icon */}
                    <div className="mb-6 text-[#8B6F3F] group-hover:text-[#C8A882] transition-colors duration-300">
                      {category.icon}
                    </div>
                    
                    {/* Content */}
                    <h3 className="font-serif text-2xl font-bold text-[#0F0F0F] mb-4 group-hover:text-[#C8A882] transition-colors duration-300 leading-tight">
                      {category.title}
                    </h3>
                    
                    <p className="font-sans text-gray-500 leading-relaxed mb-6 flex-grow">
                      {category.description}
                    </p>
                    
                    {/* Read More Button */}
                    <div className="flex items-center gap-2 font-sans text-sm font-medium text-gray-500 hover:text-[#C8A882] transition-colors duration-300 group mt-auto">
                      EXPLORE SOLUTION
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Manual Navigation Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="font-sans text-sm text-gray-400">
            Hover to pause • Auto-scrolling legal services
          </p>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}