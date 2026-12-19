import React, { useState } from 'react';
import Pic from '../../assets/pic2.png';
import "../../style/contact.css";
import Navbar from '../navbar.jsx';
import Footer from '../footer.jsx';

const Contact = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      alert("Please enter a message before sending.");
      return;
    }
    alert("Thank you for your message! We will get back to you soon.");
    setMessage("");
  };

  return (
    <div id="contact">
      <Navbar />
      <div className="contactContainer">
        <div className="contact1">
          <img src={Pic} alt="Contact illustration" />
          <h3>
            We’d love to hear from you! Whether you have questions, feedback, or
            collaboration ideas — reach out anytime.
          </h3>
        </div>
        <div className="contact2">
          <div className="contact2_1">
            <h4>Email: info@salarysutra.com</h4>
            <h4>Phone: +91‑8976264929</h4>
            <h4>Address: Hinjewadi Phase 2, Pune (Maharashtra) – 411057</h4>
          </div>
          <div className="contact2_2">
            <form id="fillinblanks" onSubmit={handleSubmit}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
              <button type="submit">Send</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact