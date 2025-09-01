
import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Clock, Star, ArrowRight, Brain } from "lucide-react";
import { useLocation } from "react-router-dom";

// Complete LegalTech AI Service Menu
const servicesData = [
  // Document Automation Services
  {
    id: 1,
    name: "Contract Generation & Review",
    category: "document_automation",
    description: "AI-powered contract creation and comprehensive review services. Our advanced algorithms analyze contract terms, identify potential risks, and generate legally compliant documents with expert paralegal oversight for maximum accuracy and efficiency.",
    price: 2500,
    duration: "2-4 hours",
    image_url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Professional contract generation and review service using AI technology at LegalTech AI"
  },
  {
    id: 2,
    name: "Legal Document Automation",
    category: "document_automation", 
    description: "Streamline your document creation process with our state-of-the-art AI automation platform. From pleadings to motions, our system generates professional legal documents with expert paralegal quality control and rapid turnaround times.",
    price: 1800,
    duration: "1-3 hours",
    image_url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "AI-powered legal document automation service for law firms - efficient and accurate"
  },
  {
    id: 3,
    name: "Compliance Document Creation",
    category: "document_automation",
    description: "Ensure regulatory compliance with our AI-driven document creation service. Our medical professionals and certified paralegals work together to produce compliant documentation that meets all industry standards and regulatory requirements.",
    price: 3000,
    duration: "3-5 hours",
    image_url: "https://images.unsplash.com/photo-1579389083074-29724128f731?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Compliance document creation with medical professional oversight at LegalTech AI"
  },
  
  // Legal Research Services
  {
    id: 4,
    name: "AI-Powered Case Law Research",
    category: "legal_research",
    description: "Comprehensive case law research using advanced AI algorithms to identify relevant precedents, analyze legal trends, and provide detailed research reports with certified paralegal verification for accuracy and relevance.",
    price: 2200,
    duration: "4-6 hours",
    image_url: "https://images.unsplash.com/photo-1606249535311-2041219b679a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Comprehensive AI-powered legal research service with expert verification"
  },
  {
    id: 5,
    name: "Regulatory Analysis & Research",
    category: "legal_research",
    description: "In-depth regulatory analysis and research services powered by AI technology. Our expert team provides comprehensive regulatory landscape analysis with medical professional oversight for healthcare-related regulations.",
    price: 2800,
    duration: "5-7 hours", 
    image_url: "https://images.unsplash.com/photo-1522071820081-000cc17fde6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Professional regulatory analysis and research with AI technology"
  },
  {
    id: 6,
    name: "Legal Precedent Analysis",
    category: "legal_research",
    description: "Advanced precedent analysis using AI technology to identify patterns, trends, and relevant case law. Our certified paralegals ensure comprehensive review and accurate interpretation of legal precedents for your cases.",
    price: 2400,
    duration: "4-6 hours",
    image_url: "https://images.unsplash.com/photo-1522204523234-87295a0a6d09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Legal precedent analysis service with AI technology and expert review"
  },

  // Contract Review Services  
  {
    id: 7,
    name: "Contract Risk Assessment",
    category: "contract_review",
    description: "Comprehensive AI-powered contract risk assessment identifying potential liabilities, unfavorable terms, and compliance issues. Expert paralegals provide detailed risk analysis reports with actionable recommendations for contract optimization.",
    price: 3200,
    duration: "3-5 hours",
    image_url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Advanced contract risk assessment using AI technology with expert paralegal oversight"
  },
  {
    id: 8,
    name: "Due Diligence Review",
    category: "contract_review",
    description: "Thorough due diligence review services combining AI efficiency with expert human oversight. Our certified professionals conduct comprehensive contract analysis for mergers, acquisitions, and major business transactions.",
    price: 4500,
    duration: "6-10 hours",
    image_url: "https://images.unsplash.com/photo-1598257004655-f7162d0dd5d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Professional due diligence review service with AI technology and expert analysis"
  },
  {
    id: 9,
    name: "Multi-Contract Portfolio Analysis",
    category: "contract_review",
    description: "Comprehensive portfolio analysis for multiple contracts using advanced AI algorithms. Our team provides consolidated risk reports, standardization recommendations, and compliance analysis across your entire contract portfolio.",
    price: 5000,
    duration: "8-12 hours",
    image_url: "https://images.unsplash.com/photo-1588726581452-9d332d207c42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Multi-contract portfolio analysis with AI technology for comprehensive risk management"
  },

  // Case Management Services
  {
    id: 10,
    name: "AI Case File Organization",
    category: "case_management",
    description: "Intelligent case file organization and management using AI technology. Our system automatically categorizes documents, creates chronologies, and maintains comprehensive case databases with expert paralegal oversight.",
    price: 1800,
    duration: "2-4 hours",
    image_url: "https://images.unsplash.com/photo-1517404215737-013063a97926?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "AI-powered case file organization and management service for law firms"
  },
  {
    id: 11,
    name: "Litigation Support Services",
    category: "case_management",
    description: "Comprehensive litigation support combining AI efficiency with expert paralegal expertise. From document review to trial preparation, our team provides full-service litigation support with rapid turnaround times.",
    price: 3500,
    duration: "6-8 hours",
    image_url: "https://images.unsplash.com/photo-1588195563914-727b10287ac6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Professional litigation support services with AI technology and expert paralegal team"
  },
  {
    id: 12,
    name: "Discovery Document Review",
    category: "case_management",
    description: "Advanced AI-powered discovery document review with certified paralegal quality control. Our technology identifies relevant documents, privileged communications, and key evidence with exceptional accuracy and speed.",
    price: 4000,
    duration: "8-12 hours",
    image_url: "https://images.unsplash.com/photo-1556761175-597441c2c31c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Discovery document review service using advanced AI technology with expert oversight"
  },

  // Compliance & Audit Services
  {
    id: 13,
    name: "Regulatory Compliance Audit",
    category: "compliance_audit",
    description: "Comprehensive regulatory compliance audits using AI technology with medical professional oversight for healthcare regulations. Our expert team ensures your organization meets all applicable regulatory requirements and standards.",
    price: 4200,
    duration: "8-10 hours",
    image_url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Regulatory compliance audit service with medical professional oversight and AI technology"
  },
  {
    id: 14,
    name: "Risk Compliance Assessment",
    category: "compliance_audit",
    description: "Advanced risk compliance assessment combining AI analysis with expert professional review. Our certified paralegals and medical professionals provide comprehensive risk analysis and compliance recommendations.",
    price: 3800,
    duration: "6-8 hours",
    image_url: "https://images.unsplash.com/photo-1528698287750-f80e55b4104c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Professional risk compliance assessment with AI technology and expert review"
  },
  {
    id: 15,
    name: "Policy Review & Updates",
    category: "compliance_audit",
    description: "Comprehensive policy review and update services using AI-powered analysis. Our expert team ensures your policies remain current with regulatory changes and industry best practices, with medical professional input where applicable.",
    price: 3200,
    duration: "5-7 hours",
    image_url: "https://images.unsplash.com/photo-1498075702560-bf035292944b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
    alt_text: "Policy review and update service with AI analysis and professional oversight"
  }
];

const categories = [
  { key: "all", name: "All Services" },
  { key: "document_automation", name: "Document Automation" },
  { key: "legal_research", name: "Legal Research" },
  { key: "contract_review", name: "Contract Review" },
  { key: "case_management", name: "Case Management" },
  { key: "compliance_audit", name: "Compliance & Audit" }
];

export default function Services() {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState("all");

  const urlParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  
  useEffect(() => {
    const categoryFromUrl = urlParams.get('category');
    if (categoryFromUrl && categories.some(cat => cat.key === categoryFromUrl)) {
      setActiveFilter(categoryFromUrl);
    }
  }, [urlParams]);

  const filteredServices = useMemo(() => {
    return activeFilter === "all" 
      ? servicesData 
      : servicesData.filter(service => service.category === activeFilter);
  }, [activeFilter]);

  const handleServiceBooking = useCallback((service) => {
    window.dispatchEvent(new CustomEvent('open-booking-modal-with-service', { 
      detail: { service } 
    }));
  }, []);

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
            <span className="text-sm font-medium">Our Expertise</span>
          </div>
          
          <h1 className="font-serif font-medium text-[length:var(--font-h1)] text-[#0F0F0F] mb-6 leading-tight">
            AI-Powered Legal Services Platform
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-[1.618] font-light">
            Discover our comprehensive suite of AI-powered legal services, expertly managed by certified 
            paralegals and medical professionals for unparalleled accuracy and efficiency.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveFilter(category.key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category.key
                  ? 'bg-[#C8A882] text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-[#C8A882]/10 hover:text-[#C8A882] border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-[clamp(1rem,2vw,2.5rem)]">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ scale: 1.03, y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg will-change-transform"
            >
              {/* Service Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image_url}
                  alt={service.alt_text}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-[#C8A882] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  ${service.price.toLocaleString()}
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {service.duration}
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-[#0F0F0F] mb-3 group-hover:text-[#C8A882] transition-colors duration-300">
                  {service.name}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 font-light">
                  {service.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#C8A882] fill-current" />
                  ))}
                  <span className="text-sm text-gray-500 ml-2 font-medium">(4.9)</span>
                </div>
                
                <button 
                  onClick={() => handleServiceBooking(service)}
                  className="w-full bg-[#C8A882]/10 text-[#C8A882] py-3 rounded-full font-medium hover:bg-[#C8A882] hover:text-white transition-all duration-300 group-hover:shadow-lg flex items-center justify-center gap-2"
                >
                  Get Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-3xl p-12 shadow-lg border border-[#C8A882]/20">
            <h2 className="font-serif text-[length:var(--font-h2)] font-medium text-[#0F0F0F] mb-4">
              Ready to Transform Your Legal Practice?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-[1.618] font-light">
              Schedule your consultation today and experience the power of AI-driven legal automation 
              with expert paralegal and medical professional oversight.
            </p>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
              className="bg-[#C8A882] text-white px-8 py-4 rounded-full font-medium hover:bg-[#FF5C8D] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Schedule Free Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
