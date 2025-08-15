// src/pages/task4ServicePage.jsx
import React from "react";
import "../styles/task4.css";
import Task4ServiceCard from "../components/task4ServiceCard";
import { FaCode, FaPaintBrush, FaChartLine } from "react-icons/fa";

const Task4ServicePage = () => {
  const services = [
    {
      title: "Web Development",
      description: "Build fast, responsive, and modern websites with React.",
      icon: <FaCode />,
    },
    {
      title: "UI/UX Design",
      description: "Design user-friendly interfaces that delight users.",
      icon: <FaPaintBrush />,
    },
    {
      title: "SEO Optimization",
      description: "Improve search rankings and drive organic traffic.",
      icon: <FaChartLine />,
    },
  ];

  return (
    <div className="service-page">
      <h1 className="service-header">Our Services</h1>
      <div className="service-grid">
        {services.map((service, index) => (
          <Task4ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default Task4ServicePage;
