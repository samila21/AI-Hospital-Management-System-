import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Doctors.css";

const doctors = [
  { name: "Dr. Anita Rao", speciality: "Cardio", image: "/images/doctor1.png" },
  { name: "Dr. Priya Menon", speciality: "Cardio", image: "/images/doctor2.png" },
  { name: "Dr. Sajora", speciality: "Neuro", image: "/images/doctor3.png" },
  { name: "Dr. Raj", speciality: "Orthopaedic", image: "/images/doctor4.png" },
  { name: "Dr. Raj Kumar", speciality: "Orthopaedic", image: "/images/doctor5.png" },
  { name: "Dr. Ananth Rao", speciality: "Orthopaedic", image: "/images/doctor6.png" },
  { name: "Dr. Raja", speciality: "Physiotherapy", image: "/images/doctor7.png" },
  { name: "Dr. Kumar", speciality: "Dermatology", image: "/images/doctor8.png" },
  { name: "Dr. Raj Kumar", speciality: "Dermatology", image: "/images/doctor9.png" },
];

function Doctors() {
  const [filter, setFilter] = useState("All");

  const specialities = ["All", "Cardio", "Neuro", "Physiotherapy", "Dermatology", "Orthopaedic"];

  const filteredDoctors =
    filter === "All" ? doctors : doctors.filter((doc) => doc.speciality === filter);

  // Framer Motion Variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="doctors-container">
      <h2 className="title">Meet Our Doctors</h2>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        {specialities.map((sp, index) => (
          <button
            key={index}
            className={`filter-btn ${filter === sp ? "active" : ""}`}
            onClick={() => setFilter(sp)}
          >
            {sp}
          </button>
        ))}
      </div>

      {/* Doctors Grid with animation */}
      <div className="doctors-grid">
        <AnimatePresence>
          {filteredDoctors.map((doc, index) => (
            <motion.div
              className="doctor-card"
              key={doc.name}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={doc.image} alt={doc.name} className="doctor-img" />
              <h3>{doc.name}</h3>
              <p>{doc.speciality}</p>
              <button className="book-btn">Book Appointment</button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Doctors;
