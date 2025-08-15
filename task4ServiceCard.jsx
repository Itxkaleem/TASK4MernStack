// src/components/task4ServiceCard.jsx
import React from "react";

const Task4ServiceCard = ({ title, description, icon }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition duration-300">
      <div className="text-indigo-500 text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Task4ServiceCard;
