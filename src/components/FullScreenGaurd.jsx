import React, { useEffect, useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import axios from "axios";
import { logEvent } from "./LogManager";
import TabFocusTracker from "./TabFocusTracker";
import CopyPasteTracker from "./CopyPasteTracker";
import Timer from "./Timer";

const FullScreenGaurd = () => {
  const navigate = useNavigate();

  const [isfullScreen, setIsfullscreen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [violationCount, setViolationCount] = useState(0);

  const maxViolation = 3;

  
  // Fullscreen enforcement

  const enterFullScreen = async () => {
    try {
      logEvent({ eventType: "FULLSCREEN_REQUESTED" });
      await document.documentElement.requestFullscreen();
    } catch (err) {
      logEvent({ eventType: "FULLSCREEN_REQUEST_FAILED" });
      console.error("Fullscreen error:", err);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (document.fullscreenElement) {
        setIsfullscreen(true);

        setViolationCount(prev => {
          if (prev > 0) logEvent({ eventType: "FULLSCREEN_REENTERED" });
          else logEvent({ eventType: "FULLSCREEN_ENTERED" });
          return prev;
        });
      } else {
        logEvent({ eventType: "FULLSCREEN_EXITED" });
        setIsfullscreen(false);
        setViolationCount(prev => prev + 1);
        setShowWarning(true);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Terminate exam if violations exceed limit
  
  useEffect(() => {
    if (violationCount >= maxViolation) {
      logEvent({ eventType: "EXAM_TERMINATED" });  

        localStorage.setItem("attemptStatus", "TERMINATED");  //immutable log

      const attemptId = localStorage.getItem("attemptId");
      if (attemptId) {
        axios.put(`https://proctoredexamapp-backend.onrender.com/attempt/${attemptId}`)
          .then(res => console.log(res.data))
          .catch(err => console.log("Terminate error:", err));
      }

      navigate("/terminated");
    }
  }, [violationCount, navigate]);

  

 
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-indigo-900 to-slate-800 px-4">
      <TabFocusTracker />
      <CopyPasteTracker />

      
      {/* Timer is always mounted; hide when not fullscreen */}

      <Timer duration={300} isFullScreen={isfullScreen} className={`${isfullScreen ? "block" : "hidden"}`} />


      {!isfullScreen && (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-center max-w-md w-full">
          <h2 className="text-3xl font-bold text-white mb-4">Enter Fullscreen Mode</h2>
          <p className="text-gray-300 text-sm mb-8">Please switch to fullscreen to proceed further.</p>
          <p className="text-yellow-300 text-sm mb-2">Violations: {violationCount}</p>
          <p className="text-red-400 text-sm mb-6">Attempts Left: {maxViolation - violationCount}</p>
          <button
            onClick={() => { setShowWarning(false); enterFullScreen(); }}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-xl transition duration-300 ease-in-out hover:scale-105 shadow-lg"
          >
            Enter Fullscreen
          </button>
        </div>
      )}

      {isfullScreen && <Outlet />}

      {showWarning && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl text-center">
            <h2 className="text-red-600 font-bold mb-4">Warning!</h2>
            <p className="mb-4">You exited fullscreen mode.</p>
            <p className="text-yellow-600 mb-1">Violations: {violationCount}</p>
            <p className="text-red-600 mb-4">Attempts Left: {maxViolation - violationCount}</p>
            <button
              onClick={() => { setShowWarning(false); enterFullScreen(); }}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              Re-Enter Fullscreen
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FullScreenGaurd;
