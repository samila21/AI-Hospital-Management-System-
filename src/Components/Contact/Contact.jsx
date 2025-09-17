import React from "react";
import { motion } from "framer-motion";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaRegCommentDots } from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaRegCommentDots />,
    title: "General Enquiry",
    detail: "+91 9876543210",
  },
  {
    icon: <FaPhoneAlt />,
    title: "Appointment",
    detail: "+91 1234567890",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    detail: "info@medtrusthospital.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    detail: "123 MedTrust Street, YourCity, YourState, 123456",
  },
];

// Animation Variants
const boxVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Us
      </motion.h2>

      {/* Contact Info Boxes */}
      <motion.div
        className="contact-info-grid"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.2 }}
      >
        {contactInfo.map((info, index) => (
          <motion.div
            className="contact-box"
            key={index}
            variants={boxVariant}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-icon">{info.icon}</div>
            <h3>{info.title}</h3>
            <p>{info.detail}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Contact Form */}
      <motion.form
        className="contact-form"
        onSubmit={(e) => e.preventDefault()}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.input
          type="text"
          placeholder="Name"
          required
          whileFocus={{ scale: 1.05 }}
        />
        <motion.input
          type="tel"
          placeholder="Phone Number"
          required
          whileFocus={{ scale: 1.05 }}
        />
        <motion.input
          type="email"
          placeholder="Email"
          required
          whileFocus={{ scale: 1.05 }}
        />
        <motion.textarea
          placeholder="Message"
          required
          whileFocus={{ scale: 1.05 }}
        ></motion.textarea>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Submit
        </motion.button>
      </motion.form>
    </section>
  );
};

export default Contact;
