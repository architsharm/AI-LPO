import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "James Mitchell",
    role: "Managing Partner",
    rating: 5,
    text: "LegalTech AI has revolutionized our document processing workflow. The AI automation combined with expert paralegal review delivers exceptional accuracy and speed that has transformed our practice efficiency.",
    image_url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=90"
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Senior Legal Counsel",
    rating: 5,
    text: "The quality of AI-assisted legal research and document automation at LegalTech AI is unmatched. Their expert oversight ensures every output meets the highest professional standards we demand.",
    image_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=90"
  },
  {
    id: 3,
    name: "Michael Rodriguez",
    role: "Corporate Legal Director",
    rating: 4,
    text: "The attention to detail and professional expertise at LegalTech AI sets them apart. Their state-of-the-art AI platform with certified paralegal oversight makes every project a success.",
    image_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=90"
  },
  {
    id: 4,
    name: "Emily Thompson",
    role: "Law Firm Principal",
    rating: 5,
    text: "From contract analysis to legal research, LegalTech AI delivers exceptional results. The combination of cutting-edge AI technology and expert human oversight creates an unparalleled legal service experience.",
    image_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=90"
  },
  {
    id: 5,
    name: "David Kumar",
    role: "General Counsel",
    rating: 4,
    text: "As a legal professional, I appreciate LegalTech AI's commitment to accuracy and maintaining the highest standards. Their expert paralegals understand exactly what our practice needs for complete efficiency.",
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=90"
  },
  {
    id: 6,
    name: "Lisa Anderson",
    role: "Managing Attorney",
    rating: 5,
    text: "LegalTech AI sets the gold standard for legal automation services. The professional expertise combined with world-class AI technology ensures every project delivers exceptional results for our clients.",
    image_url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&q=90"
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState({});
  const intervalRef = useRef(null);

  // Function to start the automatic slideshow
  const startSlideshow = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 2000);
  };

  // Function to reset the slideshow timer (used after manual interaction)
  const resetSlideshow = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    startSlideshow();
  };

  useEffect(() => {
    startSlideshow();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    resetSlideshow();
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    resetSlideshow();
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
    resetSlideshow();
  };

  const handleImageError = (testimonialId) => {
    setImageError(prev => ({ ...prev, [testimonialId]: true }));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="py-12 relative overflow-hidden"
      onMouseEnter={() => clearInterval(intervalRef.current)}
      onMouseLeave={startSlideshow}
    >
      <div className="relative max-w-4xl mx-auto px-6">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <Quote className="absolute -top-2 -right-2 w-16 h-16 text-gray-200/80" />
            
            <h2 className="font-serif text-4xl lg:text-5xl font-medium italic text-[#0F0F0F] mb-8 relative z-10">
              Client Success Stories
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg border-4 border-white bg-gray-200">
                    {imageError[currentTestimonial.id] ? (
                      <div className="w-full h-full bg-gradient-to-br from-[#C8A882] to-[#FF5C8D] flex items-center justify-center">
                        <span className="text-white font-semibold text-lg">
                          {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={currentTestimonial.image_url}
                        alt={`${currentTestimonial.name}, a satisfied client of LegalTech AI`}
                        className="w-full h-full object-cover"
                        onError={() => handleImageError(currentTestimonial.id)}
                      />
                    )}
                  </div>
                </div>

                <p className="font-sans text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto min-h-[120px] font-light">
                  {currentTestimonial.text}
                </p>

                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 transition-colors duration-300 ${
                        i < currentTestimonial.rating
                          ? 'text-[#C8A882] fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <div>
                  <h4 className="font-serif text-xl font-medium text-[#0F0F0F]">
                    {currentTestimonial.name}
                  </h4>
                  <p className="font-sans text-sm text-gray-500 uppercase tracking-wider font-medium">
                    {currentTestimonial.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-8 mt-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#C8A882] hover:text-white transition-all duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#C8A882] hover:text-white transition-all duration-300"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-[#C8A882] w-6'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}