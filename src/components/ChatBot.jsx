import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Brain } from "lucide-react";

const predefinedMessages = [
  {
    id: 1,
    text: "What legal services does LegalTech AI offer?",
    response: "We provide comprehensive AI-powered legal services including document automation, contract review, legal research, case management, and compliance auditing. All our AI outputs are verified by certified paralegals and medical professionals for maximum accuracy."
  },
  {
    id: 2,
    text: "How accurate is your AI legal automation?",
    response: "Our AI legal platform maintains a 99.8% accuracy rate through our proprietary technology combined with expert paralegal oversight. Every document undergoes quality control by certified legal professionals before delivery."
  },
  {
    id: 3,
    text: "What's your turnaround time for legal documents?",
    response: "We pride ourselves on rapid turnaround times. Most legal documents are completed within 2-6 hours, with complex projects taking 8-12 hours maximum. Our AI automation significantly reduces traditional processing times."
  },
  {
    id: 4,
    text: "Do you work with law firms globally?",
    response: "Yes! We serve over 500 law firms worldwide. Our AI platform is designed to handle various jurisdictions and legal frameworks, with expert oversight ensuring compliance with local regulations and standards."
  },
  {
    id: 5,
    text: "What makes your AI legal services secure?",
    response: "We maintain SOC2 compliance with end-to-end encryption and GDPR readiness. All client data is protected by enterprise-grade security measures, and our medical professionals ensure HIPAA compliance for healthcare-related legal work."
  },
  {
    id: 6,
    text: "Can I get a free consultation?",
    response: "Absolutely! We offer free consultations to discuss your legal automation needs. During the consultation, we'll provide a complimentary ROI analysis specific to your law firm's requirements."
  }
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 0,
      sender: "bot",
      text: "Hello! I'm your LegalTech AI assistant. I can help you learn about our AI-powered legal services, pricing, and how we can automate your law firm's documentation work. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handlePredefinedMessage = (predefinedMsg) => {
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: predefinedMsg.text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        sender: "bot",
        text: predefinedMsg.response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        sender: "bot",
        text: "Thank you for your question! For detailed information about our AI legal services, I'd recommend scheduling a free consultation with our expert team. They can provide personalized guidance on how our AI automation can benefit your law firm.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-[#C8A882] to-[#FF5C8D] rounded-full shadow-2xl flex items-center justify-center text-white z-40 hover:shadow-[#C8A882]/30"
          >
            <MessageCircle className="w-8 h-8" />
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-semibold text-white">AI</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#C8A882] to-[#FF5C8D] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-serif font-normal text-white">LegalTech AI Assistant</h3>
                  <p className="text-xs text-white/80 font-light">Legal Automation Expert</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.sender === 'user' ? 'bg-[#C8A882]' : 'bg-gray-100'}`}>
                      {message.sender === 'user' ? 
                        <User className="w-4 h-4 text-white" /> : 
                        <Bot className="w-4 h-4 text-[#C8A882]" />
                      }
                    </div>
                    <div className={`p-3 rounded-2xl ${message.sender === 'user' ? 'bg-[#C8A882] text-white' : 'bg-gray-100 text-gray-800'}`}>
                      <p className="text-sm font-light leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-[#C8A882]" />
                    </div>
                    <div className="bg-gray-100 p-3 rounded-2xl">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 bg-gray-50 border-t">
              <p className="text-xs text-gray-500 mb-2 font-light">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {predefinedMessages.slice(0, 3).map((msg) => (
                  <button
                    key={msg.id}
                    onClick={() => handlePredefinedMessage(msg)}
                    className="text-xs bg-white border border-gray-200 rounded-full px-3 py-1 hover:bg-[#C8A882]/10 hover:border-[#C8A882] transition-all font-light"
                  >
                    {msg.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about our legal AI services..."
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-[#C8A882] text-sm font-light"
                />
                <button
                  onClick={handleSendMessage}
                  className="w-10 h-10 bg-[#C8A882] rounded-full flex items-center justify-center text-white hover:bg-[#FF5C8D] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}