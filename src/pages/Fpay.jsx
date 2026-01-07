// // import React from 'react';
// // import { useLocation, useNavigate } from "react-router-dom";

// // export default function Fpay() {
// //   const location = useLocation(); 
// //   const mode = location.state?.mode || "send";

// //   return (
// //     <div className="flex flex-col items-center justify-center min-h-screen">
// //       {mode === "sus" &&
// //        <h1 className="text-3xl font-bold text-green-600">Payment Successful </h1>}

// //       {mode === "fail" &&
// //        <h1 className="text-3xl font-bold text-red-600">Payment Failed </h1>}

// //       {mode === "bal" &&
// //        <h1 className="text-3xl font-bold text-orange-500">Insufficient Balance </h1>}

// //       {mode === "norec" &&
// //        <h1 className="text-3xl font-bold text-gray-600">Receiver Not Found </h1>}

// //       {mode === "add" && 
// //       <h1 className="text-3xl font-bold text-blue-600">Money Added Successfully </h1>}
// //     </div>
// //   );
// // }

import React from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiXCircle, FiAlertTriangle, FiArrowLeftCircle } from "react-icons/fi";

export default function Fpay() {
  const location = useLocation();
  const navigate = useNavigate();

  const mode = location.state?.mode || "sus";
  const txData = location.state?.data || {}; // { amount, receiver, upi, date }

  const textConfig = {
    sus: { title: "Payment Successful", color: "text-green-600", icon: <FiCheckCircle size={70} className="text-green-600" /> },
    fail: { title: "Payment Failed", color: "text-red-600", icon: <FiXCircle size={70} className="text-red-600" /> },
    bal: { title: "Insufficient Balance", color: "text-orange-500", icon: <FiAlertTriangle size={70} className="text-orange-500" /> },
    norec: { title: "Receiver Not Found", color: "text-gray-600", icon: <FiAlertTriangle size={70} className="text-gray-600" /> },
    add: { title: "Money Added Successfully", color: "text-blue-600", icon: <FiCheckCircle size={70} className="text-blue-600" /> },
  };

  const info = textConfig[mode];

  return (
    <div className="flex flex-col bg-white/50  items-center justify-center py-6 h-screen px-6 animate-fadeIn">
      <div className="bg-white flex flex-col p-7 rounded-lg items-center justify-center w-fit">

        {/* state */}
        <div className="mb-4">
          {info.icon}
        </div>

        {/* title */}
        <h1 className={`text-3xl font-bold mb-6 ${info.color}`}>
          {info.title}
        </h1>

        {/* card */}
        {(mode === "sus" || mode === "add") && (
          <div className="bg-white shadow-lg rounded-2xl p-5 w-full max-w-sm text-center mb-5">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">
              Transaction Summary
            </h2>

            <p className="text-gray-800 text-2xl font-bold">₹{txData.amount || "0"}</p>
            <p className="text-gray-600 mt-1">To: {txData.receiver || "---"}</p>
            <p className="text-xs text-gray-500 mt-1">{txData.upi || "NA"}</p>

            <p className="text-xs text-gray-400 mt-3">
              {txData.date || new Date().toLocaleString()}
            </p>
          </div>
        )}

        {/* button to go back */}
        <button
          onClick={() => navigate("/")}
          className="mt-4 flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:opacity-80 transition"
        >
          <FiArrowLeftCircle size={20} />
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
