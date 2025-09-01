import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Brain, User, Mail, Phone, MessageSquare } from "lucide-react";
import { Appointment } from "@/api/entities";

const legalServices = [
  "Free Consultation & Demo",
  "Contract Automation",
  "Legal Research",
  "Document Analysis",
  "Case Management",
  "Quality Assurance Review",
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"
];

export default function BookingModal({ isOpen, onClose, initialService }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    client_name: "",
    email: "",
    phone: "",
    service: "",
    preferred_date: "",
    preferred_time: "",
    message: "",
    company_name: "", // Added company name
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset state when opening
      setStep(1);
      setError("");
      setSuccess(false);
      setIsSubmitting(false);
      
      let serviceName = "Free Consultation & Demo";
      if (initialService && initialService.name) {
          serviceName = initialService.name;
      }
      
      setFormData({
        client_name: "",
        email: "",
        phone: "",
        service: serviceName,
        preferred_date: "",
        preferred_time: "",
        message: "",
        company_name: "",
      });

    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, initialService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step === 1 && (!formData.service || !formData.preferred_date || !formData.preferred_time)) {
      setError("Please select a service, date, and time.");
      return;
    }
    setError("");
    setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.client_name || !formData.email || !formData.phone || !formData.company_name) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    
    try {
      const appointmentData = {
        ...formData,
        service_price: initialService?.price, // Add price if available
        duration: initialService?.duration, // Add duration if available
      };
      await Appointment.create(appointmentData);
      setSuccess(true);
    } catch (err) {
      setError("Failed to schedule consultation. Please try again later.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div key="step1" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}>
            <h3 className="font-serif text-2xl font-bold text-[#0F0F0F] mb-6">Select a Service</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Brain className="w-4 h-4"/>Service</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl">
                  {legalServices.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="preferred_date" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Calendar className="w-4 h-4"/>Date</label>
                <input type="date" id="preferred_date" name="preferred_date" value={formData.preferred_date} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl" min={new Date().toISOString().split('T')[0]} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Clock className="w-4 h-4"/>Time (Your Local)</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map(time => (
                    <button key={time} type="button" onClick={() => setFormData({...formData, preferred_time: time})} className={`px-4 py-2 border rounded-xl text-sm transition-all ${formData.preferred_time === time ? 'bg-[#C8A882] text-white' : 'border-gray-200 hover:border-[#C8A882]'}`}>
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={handleNextStep} className="mt-8 w-full bg-[#C8A882] text-white py-3 rounded-full font-medium hover:bg-[#FF5C8D] transition-colors">
              Next
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div key="step2" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}>
            <h3 className="font-serif text-2xl font-bold text-[#0F0F0F] mb-6">Your Details</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="client_name" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><User className="w-4 h-4"/>Full Name</label>
                <input type="text" name="client_name" id="client_name" value={formData.client_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Mail className="w-4 h-4"/>Business Email</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl" placeholder="john.doe@lawfirm.com" />
              </div>
              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><User className="w-4 h-4"/>Law Firm / Company</label>
                <input type="text" name="company_name" id="company_name" value={formData.company_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl" placeholder="Your Company Name" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Phone className="w-4 h-4"/>Phone Number</label>
                <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl" placeholder="+1 (555) 123-4567" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><MessageSquare className="w-4 h-4"/>Message (Optional)</label>
                <textarea name="message" id="message" value={formData.message} onChange={handleChange} rows="3" className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none" placeholder="Tell us about your legal automation needs..."></textarea>
              </div>
            </div>
            <button onClick={handleSubmit} disabled={isSubmitting} className="mt-8 w-full bg-gradient-to-r from-[#C8A882] to-[#FF5C8D] text-white py-3 rounded-full font-medium hover:from-[#FF5C8D] hover:to-[#C8A882] transition-all disabled:opacity-50">
              {isSubmitting ? 'Submitting...' : 'Schedule Consultation'}
            </button>
            <button onClick={() => setStep(1)} className="mt-2 w-full text-sm text-gray-600 hover:text-black">Back</button>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#F8F2EC] rounded-3xl shadow-2xl w-full max-w-lg relative p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black transition-colors">
              <X className="w-6 h-6" />
            </button>
            
            {success ? (
              <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <h3 className="font-serif text-3xl font-bold text-[#0F0F0F] mb-4">Thank You!</h3>
                <p className="text-gray-700 mb-6">Your consultation has been scheduled. We will contact you shortly to confirm the details.</p>
                <button onClick={onClose} className="bg-[#C8A882] text-white px-8 py-3 rounded-full font-medium hover:bg-[#FF5C8D] transition-colors">
                  Close
                </button>
              </motion.div>
            ) : (
              <>
                <h2 className="font-serif text-3xl font-bold text-center text-[#0F0F0F] mb-2">Schedule a Consultation</h2>
                <p className="text-center text-gray-600 mb-8">Let's discuss how AI can transform your legal practice.</p>
                {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                <AnimatePresence mode="wait">
                  {renderStep()}
                </AnimatePresence>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}