import React from 'react';
import "../../style/home.css";
import Navbar from "../../components/navbar.jsx";
import Footer from "../../components/footer.jsx";
import Graph from "../../assets/graph.jpg";

const Home = () => {
  return (
    <div id="root">
      <Navbar />
      <div className="aboutus">
        <div className="aboutus1">
          <img src={Graph} alt="" />
          <h1>Helping You Save Smarter, Live Better</h1>
        </div>
        <div className="aboutus2">
          <h2>
            We created Smart Expense & Salary Saver with one simple goal — to
            make money management effortless for everyday people. Managing
            expenses and savings shouldn’t feel complicated, so we built a tool
            that combines clarity, simplicity, and smart insights.
          </h2>
          <h3>Our platform helps you:</h3>
          <p>Track daily expenses with ease</p>
          <p>Visualize savings goals in real time</p>
          <p>Discover practical strategies to grow your financial health</p>
          <h2>
            We believe financial freedom starts with small, consistent steps.
            Whether you’re an employee planning monthly savings or a family
            managing household budgets, Smart Expense & Salary Saver is here to
            guide you toward a secure future
          </h2>
          <h1>
            <span>
              Your salary deserves more than spending — it deserves saving.
            </span>
          </h1>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home