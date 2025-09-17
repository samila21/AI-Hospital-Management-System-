import React from "react";
import { motion } from "framer-motion";
import "./Facilities.css";
import facility1 from "../../assets/facility1.jpg";
import facility2 from "../../assets/facility2.jpg";
import facility3 from "../../assets/facility3.jpg";
import facility4 from "../../assets/facility4.jpg";

const facilities = [
  { image: facility1, title: "Emergency Services", desc: "24/7 emergency care for urgent medical needs." },
  { image: facility2, title: "Laboratory", desc: "Advanced lab facilities for accurate diagnostics." },
  { image: facility3, title: "Pharmacy", desc: "In-house pharmacy with all essential medicines." },
  { image: facility4, title: "ICU & Critical Care", desc: "State-of-the-art ICU for critical patients." },
];

const Facilities = () => {
  // Framer Motion Variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="facilities-section" id="facilities">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }}
      >
        Our Facilities
      </motion.h2>

      <motion.p 
        className="section-subtitle"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        We provide world-class healthcare facilities.
      </motion.p>

      <div className="facilities-grid">
        {facilities.map((facility, index) => (
          <motion.div
            className="facility-card"
            key={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <img src={facility.image} alt={facility.title} />
            <h3>{facility.title}</h3>
            <p>{facility.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
