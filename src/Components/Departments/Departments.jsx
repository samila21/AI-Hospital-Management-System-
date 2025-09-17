// Departments.jsx
import React from "react";
import "./Departments.css";
import {
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaUserMd,
  FaChild,
  FaStethoscope,
} from "react-icons/fa";
import { motion } from "framer-motion";

const departments = [
  {
    icon: <FaHeartbeat />,
    name: "Cardiology",
    desc: "Advanced care for heart diseases and treatments.",
  },
  {
    icon: <FaBrain />,
    name: "Neurology",
    desc: "Comprehensive treatment for brain and nervous system.",
  },
  {
    icon: <FaBone />,
    name: "Orthopedics",
    desc: "Bone, joint and muscle care by expert doctors.",
  },
  {
    icon: <FaUserMd />,
    name: "Dermatology",
    desc: "Skin, hair and cosmetic treatments with modern care.",
  },
  {
    icon: <FaChild />,
    name: "Gynecology",
    desc: "Women’s health, pregnancy and reproductive care.",
  },
  {
    icon: <FaStethoscope />,
    name: "Physiotherapy",
    desc: "Rehabilitation and therapy for better mobility.",
  },
];

const Departments = () => {
  return (
    <section className="departments-section" id="departments">
      {/* Title animation */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our Departments
      </motion.h2>

      {/* Grid animation */}
      <div className="departments-grid">
        {departments.map((dept, index) => (
          <motion.div
            className="department-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="icon">{dept.icon}</div>
            <h3>{dept.name}</h3>
            <p>{dept.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Departments;
