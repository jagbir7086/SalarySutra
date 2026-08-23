import React from "react";
import Navbar from "../navbar";
import Footer from "../footer";
import "../../style/about.css";
import Jagbir from "../../assets/jagbirpic.JPG";
import Background from "../../assets/ssutra.png";

const About = () => {
  return (
    <div id="about">
      <Navbar />
      <div className="abouts">
        <div className="about1">
          <img  src={Jagbir} alt="pic" />
        </div>
        <div className="about2">
          <p>
            My name is Jagbir, and I am an aspiring MERN stack developer as well
            as a faceless finance content creator. With a strong academic
            foundation in computer applications (MCA, 2025) and hands‑on
            certification in MERN technologies, I have built practical projects
            that showcase my ability to design, develop, and deploy full‑stack
            applications. My technical journey is driven by curiosity,
            discipline, and a desire to create solutions that simplify everyday
            challenges. One of my key goals is to master project setup and
            deployment while building interview‑ready applications such as the
            Smart Expense & Salary Saver, which reflects both my technical
            skills and my passion for financial empowerment. Alongside my
            technical pursuits, I am deeply invested in finance and content
            creation. I run faceless channels that focus on practical,
            beginner‑friendly explanations of saving methods, investing basics,
            and modern tools for money management. My approach blends
            traditional wisdom with contemporary strategies, making financial
            literacy accessible to everyday people. I believe in clarity,
            simplicity, and actionable insights, whether it is coding tutorials
            or finance tips. On a personal level, I value loyalty, generosity,
            and positivity. Creativity and hard work are guiding principles in
            my life, and I express them through hobbies like sketching,
            listening to music, traveling, and watching movies. My professional
            identity is shaped by discipline and integrity, qualities I
            developed during my time in the defense sector. Spiritually
            inclined, I practice yoga and believe in continuous growth while
            balancing progressive perspectives with traditional roots.
            Ultimately, I see myself as someone who thrives on learning, sharing
            knowledge, and building meaningful projects. Whether in technology
            or finance, my mission is to help people save smarter, live better,
            and embrace innovation with confidence.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
