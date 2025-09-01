
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "David K.",
    rating: 5,
    text: "Exceptional AI legal automation. Saved us 40 hours per week.",
    service: "Document Automation",
    avatar: "https://images.unsplash.com/photo-1576755498877-33e147b19329?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: "Sarah M.",
    rating: 5,
    text: "Best legal AI platform. Professional and incredibly accurate.",
    service: "Contract Review",
    avatar: "https://images.unsplash.com/photo-1621213032585-e7a96df9936c?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    name: "James L.",
    rating: 5,
    text: "Outstanding paralegal expertise with cutting-edge AI technology.",
    service: "Legal Research",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fa2a6b?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    name: "Emily R.",
    rating: 4,
    text: "Excellent service delivery and attention to legal detail.",
    service: "Case Management",
    avatar: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    name: "Michael C.",
    rating: 5,
    text: "LegalTech AI is our go-to for all legal automation needs.",
    service: "Full Legal Suite",
    avatar: "https://images.unsplash.com/photo-1520607162513-7d6d531d97a8?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 6,
    name: "Lisa A.",
    rating: 4,
    text: "Great ROI! Highly recommend for any law firm automation.",
    service: "Compliance Review",
    avatar: "https://images.unsplash.com/photo-1556761175-5973ddf32d74?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 7,
    name: "Robert D.",
    rating: 5,
    text: "AI-powered legal research here is phenomenal. Game-changer!",
    service: "Legal Research",
    avatar: "https://images.unsplash.com/photo-1507679799939-5069b1836151?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 8,
    name: "Jennifer P.",
    rating: 4,
    text: "Contract automation was amazing. Streamlined our workflow!",
    service: "Contract Analysis",
    avatar: "https://images.unsplash.com/photo-1552583569-42b785085e64?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 9,
    name: "Mark T.",
    rating: 5,
    text: "Best legal AI service ever! Professional and efficient.",
    service: "Document Automation",
    avatar: "https://images.unsplash.com/photo-1628126782800-47864f16a04e?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 10,
    name: "Rachel W.",
    rating: 4,
    text: "Complete legal automation suite. Highly recommended!",
    service: "Full Legal Suite",
    avatar: "https://images.unsplash.com/photo-1576755498877-33e147b19329?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export default function ReviewWidget() {
  const [currentReview, setCurrentReview] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [isManuallyDismissed, setIsManuallyDismissed] = useState(
    () => sessionStorage.getItem('reviewWidgetDismissed') === 'true'
  );

  useEffect(() => {
    if (isManuallyDismissed) return;

    const showWidget = () => {
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 4000);
    };

    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
      showWidget();
    }, 8000);

    const initialTimer = setTimeout(() => {
      showWidget();
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimer);
    };
  }, [isManuallyDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsManuallyDismissed(true);
    sessionStorage.setItem('reviewWidgetDismissed', 'true');
  };

  const handleImageError = (reviewId) => {
    setImageErrors(prev => ({ ...prev, [reviewId]: true }));
  };

  const review = reviews[currentReview];

  return (
    <AnimatePresence>
      {!isManuallyDismissed && isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -100, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-2 left-2 z-50 w-56 xs:w-60 sm:w-64 md:w-72"
        >
          <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-3 sm:p-4 relative overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#C8A882]/5 via-white to-[#FF5C8D]/5" />
            
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-1 right-1 w-5 h-5 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200 z-10"
            >
              <X className="w-3 h-3 text-gray-500" />
            </button>

            {/* Content */}
            <div className="relative">
              {/* Header */}
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-[#C8A882]/20 flex-shrink-0 bg-gray-100">
                  {imageErrors[review.id] ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#C8A882] to-[#FF5C8D] flex items-center justify-center">
                      <span className="text-white font-medium text-xs">{review.name.charAt(0)}</span>
                    </div>
                  ) : (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(review.id)}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm font-medium text-[#0F0F0F] truncate">
                    {review.name}
                  </p>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < review.rating
                            ? 'text-[#C8A882] fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="font-sans text-xs sm:text-sm text-gray-600 leading-tight mb-2 line-clamp-2 pr-4 font-light">
                "{review.text}"
              </p>

              {/* Service */}
              <div className="inline-block bg-[#C8A882]/10 text-[#C8A882] px-2 py-1 rounded-full text-xs font-medium">
                {review.service}
              </div>
            </div>

            {/* Pulse Animation Border */}
            <div className="absolute inset-0 rounded-xl border-2 border-[#C8A882]/30 animate-pulse pointer-events-none" />
          </div>

          {/* LegalTech AI Badge */}
          <div className="absolute -top-1 -right-1 bg-[#C8A882] text-white px-2 py-0.5 rounded-full text-xs font-medium shadow-lg">
            LEGALTECH AI
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
