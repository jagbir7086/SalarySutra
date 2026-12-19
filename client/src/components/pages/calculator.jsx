import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../navbar.jsx';
import Footer from '../footer.jsx';
import '../../style/calculator.css';

const Calculator = () => {
  return (
    <div id="calculator">
      <div className="calculatorcontainer">
        <Navbar />
        <div className="calculatorpart1">
          <h2>Salary Calculator</h2>
          <p>
            To build a strong financial future, divide your salary using a
            structured rule like the 50-30-20 method (50% needs, 30% wants, 20%
            savings/investments) or the simpler 80-20 method (20% savings first,
            80% expenses). Financial planners in India also recommend keeping
            rent/EMIs below 35–40% of take-home pay and automating savings into
            SIPs, PPF, or EPF for discipline.
          </p>
        </div>
        <div className="calculatorpart2">
          <div className="calculator_box1">
            <h3>Salary Division Methods</h3>
            <h4>Example (Salary ₹50,000)</h4>
            <p>50-30-20 Rule → ₹25,000 needs, ₹15,000 wants, ₹10,000 savings</p>
            <p>80-20 Rule → ₹40,000 expenses, ₹10,000 savings</p>
            <p>
              70-20-10 Rule → ₹35,000 needs, ₹10,000 wants, ₹5,000 savings
            </p>
          </div>
          <div className="calculator_box2">
            <div className="dabba1">
              <div className="dabba1_1">
                <h3>50‑30‑20 Rule</h3>
                <p>30% → Wants (shopping, travel, entertainment)</p>
                <p>20% → Savings (PPF, EPF, SIPs)</p>
                <p>50% → Needs (rent, utilities, groceries)</p>
              </div>
              <div className="dabba1_1">
                <Link to="/rule1">
                  <button>Calculate</button>
                </Link>
              </div>
            </div>
            <div className="dabba1">
              <div className="dabba1_1">
                <h3>80-20 Rule</h3>
                <p>20% → Savings/investments (set aside immediately)</p>
                <p>80% → All expenses</p>
                <p>Simplest, ensures you “pay yourself first.”</p>
              </div>
              <div className="dabba1_1">
                <Link to="/rule2">
                  <button>Calculate</button>
                </Link>
              </div>
            </div>
            <div className="dabba1">
              <div className="dabba1_1">
                <h3>70-20-10 Rule</h3>
                <p>70% → Needs</p>
                <p>20% → Wants</p>
                <p>10% → Savings/investments</p>
              </div>
              <div className="dabba1_1">
                <Link to="/rule3">
                  <button>Calculate</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Calculator