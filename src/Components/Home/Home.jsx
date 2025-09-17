import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import home_1 from "../../assets/home-1.jpg";
import home_2 from "../../assets/home-2.jpg";
import home_3 from "../../assets/home-3.jpg";
import home_4 from "../../assets/home-4.jpg";
import "./Home.css";

const slides = [
  {
    image: home_1,
    title: "Welcome to Medtrust Hospital",
    description:
      "Providing world-class healthcare with compassion. Advanced technology, trusted doctors, and modern care. Your health and well-being is our top priority.",
    showButton: true,
  },
  {
    image: home_2,
    title: "State-of-the-Art Facilities",
    description:
      "Expert doctors dedicated to every patient’s journey. Personalized treatment with care and comfort. Together, we build a healthier tomorrow.",
  },
  {
    image: home_3,
    title: "Expert Doctors",
    description:
      "State-of-the-art facilities with global standards. Safe, reliable, and patient-centered environment. Delivering excellence in every step of care.",
  },
  {
    image: home_4,
    title: "Patient-Centered Care",
    description:
      "Accessible healthcare for families and communities. 24/7 emergency support and specialized departments. We care, we heal, we serve with integrity.",
  },
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);
  const touchStartX = useRef(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto-slide every 5 sec
  useEffect(() => {
    timeoutRef.current = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [current]);

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX.current) return;
    const touchEndX = e.changedTouches[0].clientX;

    if (touchStartX.current - touchEndX > 50) nextSlide();
    if (touchStartX.current - touchEndX < -50) prevSlide();

    touchStartX.current = null;
  };

  return (
    <section className="slider-section" id="home">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="slide active"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8 }}
        >
          <img src={slides[current].image} alt={slides[current].title} />
          <motion.div
            className="slide-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2>{slides[current].title}</h2>
            <p>{slides[current].description}</p>
            {slides[current].showButton && (
              <motion.button
                className="book-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                Book Appointment
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button className="arrow left" onClick={prevSlide}>
        &#10094;
      </button>
      <button className="arrow right" onClick={nextSlide}>
        &#10095;
      </button>
    </section>
  );
};

export default Home;
