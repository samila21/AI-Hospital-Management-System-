// src/Components/BookAppointment/BookAppointment.jsx
import React, { useState } from "react";
import "./BookAppointment.css";
import * as XLSX from "xlsx";

const BookAppointment = ({ show, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    department: "",
    doctor: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create Excel file
    const ws = XLSX.utils.json_to_sheet([formData]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Appointments");
    XLSX.writeFile(wb, "appointments.xlsx"); // downloads Excel file

    alert("Appointment submitted successfully!");
    onClose(); // Close modal

    // Reset form
    setFormData({
      name: "",
      age: "",
      phone: "",
      department: "",
      doctor: "",
      date: "",
      time: ""
    });
  };

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Book Appointment</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
          <input type="text" name="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
          <input type="text" name="doctor" placeholder="Doctor" value={formData.doctor} onChange={handleChange} required />
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
          <button type="submit">Submit</button>
        </form>
        <button className="close-btn" onClick={onClose}>X</button>
      </div>
    </div>
  );
};

export default BookAppointment;
