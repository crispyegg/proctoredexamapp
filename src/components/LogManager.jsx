// src/components/LogManager.js

import axios from "axios";

// ------------------------------
// 1️⃣ Generate or get attempt ID
// ------------------------------

let attemptId = localStorage.getItem("attemptId");

if (!attemptId) {
  attemptId = crypto.randomUUID();
  localStorage.setItem("attemptId", attemptId);

  // Create attempt in backend
  axios.post("https://proctoredexamapp-backend.onrender.com/attempt", {
    attemptId: attemptId,
    status: "IN_PROGRESS"
  })
  .then(() => {
    console.log("Attempt created in backend");
  })
  .catch(err => console.log("Attempt creation error:", err));
}

// ------------------------------
// 2️⃣ Function to log events
// ------------------------------

export const logEvent = ({ eventType, questionId = null }) => {
   

  const attemptStatus = localStorage.getItem("attemptStatus") || "IN_PROGRESS";
  if (attemptStatus !== "IN_PROGRESS") return;
  

  const log = {
    eventType,
    timestamp: new Date().toISOString(),
    attemptId,
    questionId,
    metadata: {
      fullscreen: !!document.fullscreenElement,
      visibilityState: document.visibilityState,
      userAgent: navigator.userAgent,
      platform: navigator.platform,
    },
  };

  // Save locally first
  const logs = JSON.parse(localStorage.getItem("examLogs")) || [];
  logs.push(log);
  localStorage.setItem("examLogs", JSON.stringify(logs));

  console.log("LOGGED EVENT:", log);

  
  // 3️⃣ Batch send logs (every 5)
  // ------------------------------

  if (logs.length >= 5) {

    axios.post("https://proctoredexamapp-backend.onrender.com/logs", {
      attemptId,
      logs
    })
    .then(() => {
      console.log("Logs sent to backend");
      localStorage.removeItem("examLogs"); // clear after sending
    })
    .catch(err => {
      console.log("Log sending failed:", err);
      // keep logs in localStorage if failed
    });
  }
};
