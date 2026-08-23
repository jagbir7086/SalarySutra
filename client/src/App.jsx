import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/home.jsx";
import About from "./components/pages/about.jsx";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import Contact from "./components/pages/contact.jsx";
import Calculator from "./components/pages/calculator.jsx";
import Register from "./components/pages/register.jsx";
import Login from "./components/pages/login.jsx";
import Dashboard from "./components/pages/dashboard.jsx";
import Rule1 from "./components/pages/rule1.jsx";  
import Rule2 from "./components/pages/rule2.jsx";
import Rule3 from "./components/pages/rule3.jsx";
import dashboard from "./components/pages/dashboard.jsx";
import DateTimeDisplay from "./components/pages/autodate.jsx";
import Journal from "./components/pages/journal.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rule1" element={<Rule1 />} />
        <Route path="/rule2" element={<Rule2 />} />
        <Route path="/rule3" element={<Rule3 />} />
        <Route path="/autodate" element={DateTimeDisplay} />
        <Route path="/journal" element={<Journal />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
