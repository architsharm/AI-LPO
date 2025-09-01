import React from "react";
import { motion } from "framer-motion";
import { Brain, Download, FileText, BookOpen, Video, Users } from "lucide-react";

const resources = [
  {
    id: 1,
    title: "AI Legal Automation Guide",
    description: "Complete guide to implementing AI in legal practice with ROI calculations and best practices.",
    type: "PDF Guide",
    icon: FileText,
    downloadUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Legal AI Security Whitepaper",
    description: "Comprehensive overview of security protocols, compliance standards, and data protection in legal AI.",
    type: "Whitepaper",
    icon: BookOpen,
    downloadUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "Contract Automation Demo",
    description: "Watch how our AI processes contracts with paralegal oversight in real-time.",
    type: "Video Demo",
    icon: Video,
    downloadUrl: "#",
    featured: false
  },
  {
    id: 4,
    title: "Legal Research API Documentation",
    description: "Technical documentation for integrating our AI legal research into your existing systems.",
    type: "API Docs",
    icon: FileText,
    downloadUrl: "#",
    featured: false
  },
  {
    id: 5,
    title: "Paralegal Quality Standards",
    description: "Our quality assurance protocols and paralegal certification requirements.",
    type: "Standards Doc",
    icon: Users,
    downloadUrl: "#",
    featured: false
  },
  {
    id: 6,
    title: "Legal AI ROI Calculator",
    description: "Interactive calculator to estimate potential savings from legal automation implementation.",
    type: "Calculator",
    icon: Download,
    downloadUrl: "#",
    featured: true
  }
];

export default function Resources() {
  return (
    <div className="pt-32 pb-24 bg-gradient-to-b from-[#F8F2EC] to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#C8A882]/10 rounded-full px-4 py-2 mb-6">
            <Brain className="w-4 h-4 text-[#C8A882]" />
            <span className="text-sm font-light">Knowledge Center</span>
          </div>
          
          <h1 className="font-serif font-normal text-[length:var(--font-h1)] text-[#0F0F0F] mb-6 leading-tight">
            Legal AI Resources & Documentation
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-[1.618] font-light">
            Access comprehensive guides, whitepapers, and tools to understand and implement 
            AI-powered legal automation in your practice.
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative"
            >
              <div className={`bg-white rounded-3xl p-8 shadow-lg border transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl ${resource.featured ? 'border-[#C8A882]/30' : 'border-gray-200'}`}>
                {resource.featured && (
                  <div className="absolute -top-3 left-8 bg-[#C8A882] text-white px-4 py-1 rounded-full text-xs font-light">
                    Featured
                  </div>
                )}
                
                <div className="w-16 h-16 bg-[#C8A882]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C8A882] transition-all duration-300">
                  <resource.icon className="w-8 h-8 text-[#C8A882] group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h3 className="font-serif text-xl font-normal text-[#0F0F0F] mb-3 group-hover:text-[#C8A882] transition-colors duration-300">
                  {resource.title}
                </h3>
                
                <p className="text-gray-600 font-light leading-relaxed mb-4">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#C8A882] font-light">{resource.type}</span>
                  <button className="bg-[#C8A882]/10 text-[#C8A882] px-4 py-2 rounded-full text-sm font-light hover:bg-[#C8A882] hover:text-white transition-all duration-300 flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Access
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-3xl p-12 shadow-lg border border-[#C8A882]/20">
            <h2 className="font-serif text-[length:var(--font-h2)] font-normal text-[#0F0F0F] mb-4">
              Need Personalized Legal AI Guidance?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-[1.618] font-light">
              Schedule a consultation with our legal technology experts to discuss your specific 
              automation needs and receive customized implementation recommendations.
            </p>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
              className="bg-[#C8A882] text-white px-8 py-4 rounded-full font-normal hover:bg-[#FF5C8D] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Schedule Expert Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}