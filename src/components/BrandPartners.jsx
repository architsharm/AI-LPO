import React from "react";
import { motion } from "framer-motion";
import { Shield, Award, CheckCircle, Scale, FileCheck, Globe, Brain } from "lucide-react";

const certifications = [
  { 
    name: "SOC2 Compliant", 
    icon: Shield,
    description: "Type II Certified"
  },
  { 
    name: "GDPR Ready", 
    icon: CheckCircle,
    description: "EU Compliant"
  },
  { 
    name: "ISO 27001", 
    icon: Award,
    description: "Security Certified"
  },
  { 
    name: "Legal Standards", 
    icon: Scale,
    description: "Bar Approved"
  },
  { 
    name: "Quality Assured", 
    icon: FileCheck,
    description: "99.8% Accuracy"
  },
  { 
    name: "Global Reach", 
    icon: Globe,
    description: "50+ Countries"
  }
];

const partnerLogos = [
  { name: "American Bar Association", icon: Scale },
  { name: "Legal Technology Association", icon: Brain },
  { name: "International Association of Paralegals", icon: FileCheck },
  { name: "Healthcare Legal Professionals", icon: Shield },
  { name: "Corporate Legal Tech Alliance", icon: Award },
  { name: "AI Ethics in Law Consortium", icon: CheckCircle }
];

export default function BrandPartners() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl font-light text-[#0F0F0F] mb-4">
            Certified & <span className="text-[#C8A882]">Compliant</span>
          </h2>
          <p className="text-gray-600 font-light mb-8">
            Trusted by legal professionals worldwide with industry-leading certifications
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-3 bg-white rounded-2xl shadow-md flex items-center justify-center group-hover:bg-[#C8A882] transition-all duration-300">
                  <cert.icon className="w-8 h-8 text-[#C8A882] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-sm font-light text-[#0F0F0F] mb-1">{cert.name}</h3>
                <p className="text-xs text-gray-500 font-light">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Professional Associations */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="font-serif text-2xl font-light text-[#0F0F0F] mb-8">
            Professional <span className="text-[#C8A882]">Associations</span>
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {partnerLogos.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.6, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                className="flex items-center gap-2 text-gray-400 hover:text-[#C8A882] transition-all duration-300"
              >
                <partner.icon className="w-6 h-6" />
                <span className="text-sm font-light hidden md:block">{partner.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}