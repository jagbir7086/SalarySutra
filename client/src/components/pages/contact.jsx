import React from 'react';
import Pic from '../../assets/pic2.png';
import "../../style/contact.css";
import Navbar from '../navbar';
import Footer from '../footer';

const Contact = () => {
  return (
    <div id="contact">
      <Navbar />
      <div className="contactContainer">
        <div className="contact1">
          <img src={Pic} alt="img" />
          <h3>
            We’d love to hear from you! Whether you have questions, feedback, or
            collaboration ideas — reach out anytime.
          </h3>
        </div>
        <div className="contact2">
          <div className="contact2_1">
            <h4>Email: info@salarysutra.com</h4>
            <h4>Phone: +91‑8976264929</h4>
            <h4>Address: hinwadi Phase 2, Pune (Maharastra) – 821156</h4>
          </div>
          <div className="contact2_2">
            <form id="fillinblanks" action="text">
              <label for="message">Message</label>
              <textarea id="message" name="message"></textarea>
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