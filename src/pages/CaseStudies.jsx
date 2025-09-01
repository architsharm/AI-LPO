import React from "react";
import { motion } from "framer-motion";
import { Brain, TrendingUp, Clock, Users, Award, DollarSign } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    title: "Global Law Firm Saves 60% on Document Processing",
    client: "International Corporate Law Firm",
    challenge: "Manual contract review taking 40+ hours per case",
    solution: "Implemented AI contract automation with paralegal oversight",
    results: {
      time_saved: "60%",
      accuracy_improved: "45%", 
      cost_reduction: "$2.3M annually",
      satisfaction: "98%"
    },
    image_url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=90",
    testimonial: "LegalTech AI transformed our contract processing workflow completely. The combination of AI speed and paralegal accuracy gives us the competitive edge we needed."
  },
  {
    id: 2,
    title: "Healthcare Legal Compliance Automation Success",
    client: "Major Healthcare Law Practice", 
    challenge: "Complex medical-legal compliance documentation",
    solution: "AI-powered compliance with medical professional oversight",
    results: {
      time_saved: "70%",
      accuracy_improved: "55%",
      cost_reduction: "$1.8M annually", 
      satisfaction: "99%"
    },
    image_url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=90",
    testimonial: "The medical professional oversight for healthcare compliance is exceptional. LegalTech AI understands the nuances of medical-legal documentation perfectly."
  },
  {
    id: 3,
    title: "Litigation Support AI Implementation",
    client: "Top-Tier Litigation Firm",
    challenge: "Discovery document review bottlenecks", 
    solution: "AI-powered document analysis with certified paralegal review",
    results: {
      time_saved: "80%",
      accuracy_improved: "65%",
      cost_reduction: "$3.1M annually",
      satisfaction: "97%" 
    },
    image_url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=90",
    testimonial: "Discovery review that used to take weeks now takes days. The AI identifies key documents while our paralegal team ensures nothing is missed."
  }
];

export default function CaseStudies() {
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
            <span className="text-sm font-light">Success Stories</span>
          </div>
          
          <h1 className="font-serif font-normal text-[length:var(--font-h1)] text-[#0F0F0F] mb-6 leading-tight">
            Legal AI Success Stories & ROI Results
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-[1.618] font-light">
            See how leading law firms worldwide have transformed their practices with our 
            AI-powered legal automation platform and expert quality assurance.
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#C8A882]/20"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Content */}
                <div className="p-8 lg:p-12">
                  <h2 className="font-serif text-2xl font-normal text-[#0F0F0F] mb-4">
                    {study.title}
                  </h2>
                  <p className="text-[#C8A882] font-normal mb-6">{study.client}</p>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <h3 className="font-serif text-lg font-normal text-[#0F0F0F] mb-2">Challenge</h3>
                      <p className="text-gray-600 font-light leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-normal text-[#0F0F0F] mb-2">Solution</h3>
                      <p className="text-gray-600 font-light leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-[#C8A882]/10 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-6 h-6 text-[#C8A882]" />
                      </div>
                      <p className="text-2xl font-serif font-normal text-[#0F0F0F]">{study.results.time_saved}</p>
                      <p className="text-xs text-gray-500 font-light">Time Saved</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-[#C8A882]/10 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <TrendingUp className="w-6 h-6 text-[#C8A882]" />
                      </div>
                      <p className="text-2xl font-serif font-normal text-[#0F0F0F]">{study.results.accuracy_improved}</p>
                      <p className="text-xs text-gray-500 font-light">Accuracy Boost</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-[#C8A882]/10 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <DollarSign className="w-6 h-6 text-[#C8A882]" />
                      </div>
                      <p className="text-2xl font-serif font-normal text-[#0F0F0F]">{study.results.cost_reduction}</p>
                      <p className="text-xs text-gray-500 font-light">Annual Savings</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-[#C8A882]/10 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <Users className="w-6 h-6 text-[#C8A882]" />
                      </div>
                      <p className="text-2xl font-serif font-normal text-[#0F0F0F]">{study.results.satisfaction}</p>
                      <p className="text-xs text-gray-500 font-light">Satisfaction</p>
                    </div>
                  </div>

                  {/* Testimonial */}
                  <blockquote className="border-l-4 border-[#C8A882] pl-4 italic text-gray-600 font-light">
                    "{study.testimonial}"
                  </blockquote>
                </div>

                {/* Image */}
                <div className="relative h-80 lg:h-auto overflow-hidden">
                  <img
                    src={study.image_url}
                    alt={`${study.title} - LegalTech AI case study showing legal automation success`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#C8A882]/20 to-transparent" />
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
              Ready to Achieve Similar Results?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-[1.618] font-light">
              Schedule your free consultation today and receive a personalized ROI analysis 
              for your law firm's automation potential.
            </p>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
              className="bg-[#C8A882] text-white px-8 py-4 rounded-full font-normal hover:bg-[#FF5C8D] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Your ROI Analysis
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}