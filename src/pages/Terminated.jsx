
import React from "react";
import { useNavigate } from "react-router-dom";

const Terminated = () => {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-800">
      
      <div className="bg-white p-8 rounded-xl text-center shadow-lg">
        
        <h1 className="text-2xl font-bold text-red-600 mb-4">
          Exam Terminated
        </h1>

        <p className="mb-6">
          You exceeded the maximum number of violations.
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Go to Home
        </button>

      </div>
    </div>
  );
};

export default Terminated;
