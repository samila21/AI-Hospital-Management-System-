import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./FAQ.css";

const faqData = [
  { question: "What are the hospital timings?", answer: "We are open from 9 AM to 9 PM every day, including weekends." },
  { question: "Do I need prior appointment?", answer: "Appointments are recommended, but walk-ins are also accepted." },
  { question: "Which departments are available?", answer: "We have Cardiology, Neurology, Pediatrics, Orthopedics, Dermatology, Gynecology, and Physiotherapy." },
  { question: "How can I book an appointment?", answer: "You can book via our 'Book Appointment' form on the website or call our reception." },
  { question: "Do you have emergency services?", answer: "Yes, we provide 24/7 emergency services and ambulance support." },
  { question: "Is parking available at the hospital?", answer: "Yes, we have ample free parking for patients and visitors." },
  { question: "Do you provide online consultations?", answer: "Currently, we only provide in-person consultations." },
  { question: "What is the hospital address?", answer: "123 MedTrust Street, YourCity, YourState, 123456." },
  { question: "Are your doctors experienced?", answer: "All our doctors have extensive experience and specialized training in their fields." },
  { question: "Is the hospital COVID-19 safe?", answer: "Yes, we follow strict sanitization and safety protocols throughout the hospital." }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqData.map((item, index) => (
          <div 
            className={`faq-item ${openIndex === index ? "open" : ""}`} 
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">{item.question}</div>
            
            {/* AnimatePresence for smooth slide down/up */}
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  className="faq-answer"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
