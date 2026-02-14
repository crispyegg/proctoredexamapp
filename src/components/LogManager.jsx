import axios from "axios";

let attemptId = localStorage.getItem("attemptId");

if (!attemptId) {
  attemptId = crypto.randomUUID();
  localStorage.setItem("attemptId", attemptId);

  // Create attempt in backend
  axios.post("https://proctoredexamapp-backend.onrender.com/attempt", {
    attemptId: attemptId,
    status: "IN_PROGRESS"
  })
  .then(() => console.log("Attempt created in backend"))
  .catch(err => console.log("Attempt creation error:", err));
}


// Log events

export const logEvent = ({ eventType, questionId = null }) => {
  const attemptStatus = localStorage.getItem("attemptStatus") || "IN_PROGRESS";
  if (attemptStatus !== "IN_PROGRESS") return;

  const log = {
    eventType,
    timestamp: new Date(),
    attemptId,
    questionId,
    metadata: {
      fullscreen: !!document.fullscreenElement,
      visibilityState: document.visibilityState,
      userAgent: navigator.userAgent,
      platform: navigator.platform,
    },
  };

  //  Save batch logs for sending
  const logs = JSON.parse(localStorage.getItem("examLogs")) || [];
  logs.push(log);
  localStorage.setItem("examLogs", JSON.stringify(logs));

  //  Save full history for modal
  const history = JSON.parse(localStorage.getItem("examLogsHistory")) || [];
  history.push(log);
  localStorage.setItem("examLogsHistory", JSON.stringify(history));

  console.log("LOGGED EVENT:", log);

  //  Send batch to backend every 5 logs
  if (logs.length >= 5) {
    axios.post("https://proctoredexamapp-backend.onrender.com/logs", { attemptId, logs })
      .then(() => {
        console.log("Logs sent to backend");
        localStorage.removeItem("examLogs"); // clear batch logs
      })
      .catch(err => console.log("Log sending failed:", err));
  }
};
