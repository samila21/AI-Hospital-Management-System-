import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./About.css";
import hospitalImg from "../../assets/hospital.jpg";
import doctor1 from "../../assets/doctor1.jpg";
import doctor2 from "../../assets/doctor2.jpg";
import doctor3 from "../../assets/doctor3.jpg";
import doctor4 from "../../assets/doctor4.jpg";
import doctor5 from "../../assets/doctor5.jpg";
import doctor6 from "../../assets/doctor6.jpg";
import doctor7 from "../../assets/doctor7.jpg";
import doctor8 from "../../assets/doctor8.jpg";

// Dummy Doctors Data
const doctors = [
  { id: 1, name: "Dr. Priya Menon", dept: "Cardio", img: doctor1 },
  { id: 2, name: "Dr. Sajora", dept: "Neuro", img: doctor2 },
  { id: 3, name: "Dr. Raj Kumar", dept: "Orthopedic", img: doctor3 },
  { id: 4, name: "Dr. Kumar", dept: "Dermatology", img: doctor4 },
  { id: 5, name: "Dr. Anita Rao", dept: "Cardio", img: doctor5 },
  { id: 6, name: "Dr. Raj", dept: "Orthopedic", img: doctor6 },
  { id: 7, name: "Dr. Raja", dept: "Physiotherapy", img: doctor7 },
  { id: 8, name: "Dr. Ananth Rao", dept: "Orthopedic", img: doctor8 },
  { id: 9, name: "Dr. Raj Rao", dept: "Dermatology", img: doctor8 },
];

const About = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [filter, setFilter] = useState("All");

  const filteredDoctors =
    filter === "All"
      ? doctors
      : doctors.filter((doc) => doc.dept === filter);

  return (
    <section className="about-container" id="about">
      {/* Tabs */}
      <div className="about-tabs">
        <button
          className={activeTab === "about" ? "active" : ""}
          onClick={() => setActiveTab("about")}
        >
          About Hospital
        </button>
        <button
          className={activeTab === "quality" ? "active" : ""}
          onClick={() => setActiveTab("quality")}
        >
          Quality & Safety
        </button>
        <button
          className={activeTab === "doctors" ? "active" : ""}
          onClick={() => setActiveTab("doctors")}
        >
          Our Doctors
        </button>
      </div>

      {/* Animated Content */}
      <AnimatePresence mode="wait">
        {activeTab === "about" && (
          <motion.div
            key="about"
            className="about-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6 }}
          >
            <img src={hospitalImg} alt="Hospital" className="about-img" />
            <div className="about-text">
              <h2>MedTrust Hospital</h2>
              <p>
                Welcome to MedTrust Hospital, a trusted name in healthcare.  
                We provide world-class facilities, compassionate doctors,  
                and 24/7 patient care. Our mission is to bring affordable  
                healthcare to every family.
              </p>
              <h3>Our Mission</h3>
              <p>
                To provide compassionate, affordable, and quality healthcare  
                services with integrity and excellence.
              </p>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted healthcare provider with patient-centered  
                treatment and global standards.
              </p>
            </div>
          </motion.div>
        )}

        {activeTab === "quality" && (
          <motion.div
            key="quality"
            className="about-quality"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Quality & Safety</h2>
            <p>
              At MedTrust, patient safety and care quality are our top priorities.  
              We follow strict hygiene protocols, advanced medical practices,  
              and international healthcare standards to ensure every patient  
              receives safe, reliable, and effective treatment.
            </p>
          </motion.div>
        )}

        {activeTab === "doctors" && (
          <motion.div
            key="doctors"
            className="about-doctors"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Meet Our Doctors</h2>

            {/* Filter Buttons */}
            <div className="doctor-filters">
              {["All", "Cardio", "Neuro", "Physiotherapy", "Dermatology", "Orthopedic"].map(
                (dept) => (
                  <button
                    key={dept}
                    className={`filter-btn ${filter === dept ? "active" : ""}`}
                    onClick={() => setFilter(dept)}
                  >
                    {dept}
                  </button>
                )
              )}
            </div>

            {/* Doctors Grid with Animation */}
            <motion.div
              className="doctor-grid"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2 },
                },
              }}
            >
              {filteredDoctors.map((doc) => (
                <motion.div
                  className="doctor-card"
                  key={doc.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <img src={doc.img} alt={doc.name} className="doctor-img" />
                  <h4>{doc.name}</h4>
                  <p>{doc.dept}</p>
                  <button className="book-btn">Book Appointment</button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
