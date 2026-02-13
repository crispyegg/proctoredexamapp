import { useEffect, useState, useRef } from "react";
import { logEvent } from "./LogManager";
import { useNavigate } from "react-router-dom";

const Timer = ({ duration = 300, isFullScreen }) => {

  const navigate = useNavigate();
  const timeRef = useRef(duration);    // persist remaining time
  const [timeLeft, setTimeLeft] = useState(timeRef.current);
  const startedRef = useRef(false);    // tracks if timer has started
  const intervalRef = useRef(null);    // store interval id

  useEffect(() => {
    // Only start the timer once, when fullscreen is entered
    if (isFullScreen && !startedRef.current) {
      startedRef.current = true;
      logEvent({ eventType: "TIMER_STARTED" });

      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          timeRef.current = newTime;

          if (newTime <= 0) {
            clearInterval(intervalRef.current);
            logEvent({ eventType: "TIMER_EXPIRED" });

            navigate("/terminated");

            return 0;
          }

          // Log every 30 seconds
          if (newTime % 30 === 0) {
            logEvent({ eventType: "TIMER_TICK", metadata: { remaining: newTime } });
          }

          return newTime;
        });
      }, 1000);
    }

  }, [isFullScreen]); // only depends on fullscreen entering

  // Format time
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = (minutes < 10 ? "0" + minutes : minutes) + ":" + (seconds < 10 ? "0" + seconds : seconds);

  return (
    <div className="fixed top-4 right-6 z-50">
      <div className={`px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-lg border border-white/20 text-white font-semibold text-lg tracking-wide ${timeLeft <= 60 ? "bg-red-600 animate-pulse" : "bg-indigo-600"}`}>
        ⏳ {formattedTime}
      </div>
    </div>
  );
};

export default Timer;
