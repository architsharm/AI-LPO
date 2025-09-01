
import React from "react";
import { motion } from "framer-motion";
import { Brain, Star, Award, Clock } from "lucide-react";

// Professional legal team data
const teamMembers = [
  {
    id: 1,
    name: "Sarah Mitchell, JD",
    title: "Senior Legal Technology Director",
    bio: "With over 15 years of experience in legal technology and AI automation, Sarah leads our expert team in delivering cutting-edge legal solutions with unparalleled accuracy and efficiency.",
    image_url: "https://images.unsplash.com/photo-1601614743438-e6b7b5c3b0f5?w=800&q=90", // Replaced with professional legal service photo
    specialties: ["Legal AI Strategy", "Document Automation", "Compliance Oversight"],
    years_experience: 15
  },
  {
    id: 2,
    name: "Michael Rodriguez, CPA",
    title: "Senior Paralegal & Quality Assurance Manager",
    bio: "Michael brings extensive paralegal expertise combined with advanced quality control methodologies to ensure every AI output meets the highest professional standards in legal processing.",
    image_url: "https://images.unsplash.com/photo-1520607162608-d017a42144d1?w=800&q=90", // Replaced with professional legal service photo
    specialties: ["Legal Research", "Case Management", "Quality Control"],
    years_experience: 12
  },
  {
    id: 3,
    name: "Dr. Emily Chen, MD, JD",
    title: "Medical-Legal Compliance Specialist",
    bio: "Dr. Chen is our expert in medical-legal compliance, ensuring all healthcare-related legal work meets both medical professional standards and legal requirements with precision and accuracy.",
    image_url: "https://images.unsplash.com/photo-1598284562547-49339e145b20?w=800&q=90", // Replaced with professional legal service photo
    specialties: ["Healthcare Compliance", "Medical Legal Review", "Regulatory Analysis"],
    years_experience: 10
  },
  {
    id: 4,
    name: "James Thompson, LLM",
    title: "AI Technology & Legal Research Specialist",
    bio: "James specializes in AI-powered legal research and contract analysis, leveraging advanced technology to deliver comprehensive legal insights with expert oversight and rapid turnaround times.",
    image_url: "https://images.unsplash.com/photo-1561066318-c2999551c96a?w=800&q=90", // Replaced with professional legal service photo
    specialties: ["Contract Analysis", "AI Legal Research", "Technology Integration"],
    years_experience: 8
  }
];

export default function Team() {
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
            <span className="text-sm text-[#C8A882] font-medium">Expert Team</span>
          </div>
          
          <h1 className="font-serif font-medium text-[length:var(--font-h1)] text-[#0F0F0F] mb-6 leading-tight">
            Our Legal Technology Experts & Certified Professionals
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-[1.618] font-light">
            Meet our exceptional team of legal professionals, certified paralegals, and medical experts 
            dedicated to delivering AI-powered legal solutions with unmatched precision and expertise.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid lg:grid-cols-2 gap-[clamp(1rem,2vw,2.5rem)]">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                {/* Member Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image_url}
                    alt={`${member.name}, ${member.title} at LegalTech AI - Expert Legal Technology Professional`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4 bg-[#C8A882] text-white rounded-full px-3 py-1 flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    <span className="text-xs font-medium">{member.years_experience}+ Years</span>
                  </div>
                </div>

                {/* Member Content */}
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-medium text-[#0F0F0F] mb-2 group-hover:text-[#C8A882] transition-colors duration-300">
                    {member.name}
                  </h3>
                  
                  <p className="text-[#C8A882] font-medium mb-[1.2em]">
                    {member.title}
                  </p>
                  
                  <p className="text-gray-600 leading-[1.618] mb-[1.2em] font-light">
                    {member.bio}
                  </p>
                  
                  {/* Specialties */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-[#0F0F0F]">Specializations:</p>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="bg-[#C8A882]/10 text-[#C8A882] px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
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
            <h2 className="font-serif text-[length:var(--font-h2)] font-medium text-[#0F0F0F] mb-4">
              Ready to Work with Our Expert Team?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-[1.618] font-light">
              Schedule your consultation today and experience the expertise of our certified legal professionals 
              combined with cutting-edge AI technology for your legal automation needs.
            </p>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
              className="bg-[#C8A882] text-white px-8 py-4 rounded-full font-medium hover:bg-[#FF5C8D] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Schedule Expert Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
