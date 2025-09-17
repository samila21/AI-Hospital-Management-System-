// src/App.jsx
import React, { useState } from "react";
import NavBar from "./Components/NavBar/NavBar";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Departments from "./Components/Departments/Departments";
import Facilities from "./Components/Facilities/Facilities";
import FAQ from "./Components/FAQ/FAQ";
import Contact from "./Components/Contact/Contact";
import BookAppointment from "./Components/Book Appointment/BookAppointment";
import AIChatbot from "./Components/AI Chatbot/AIChatbot";
import Footer from "./Components/Footer/Footer";

const App = () => {
  const [showAppointment, setShowAppointment] = useState(false);

  return (
    <>
      <NavBar onBookClick={() => setShowAppointment(true)} />
      <main>
        <Home />
        <About />
        <Departments />
        <Facilities />
        <FAQ />
        <Contact />
      </main>
      <BookAppointment 
        show={showAppointment} 
        onClose={() => setShowAppointment(false)} />
     <AIChatbot/>
     <Footer/>
    </>
  );
};

export default App;
