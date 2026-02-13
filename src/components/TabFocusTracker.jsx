

import { useEffect } from "react";
import { logEvent } from "./LogManager"; // unified logging

const TabFocusTracker = () => {
  useEffect(() => {
    const handleVisibilityChange = () => {
      logEvent({
        eventType: "TAB_VISIBILITY_CHANGED",
        metadata: { visibility: document.visibilityState },
      });
    };

    window.addEventListener("visibilitychange", handleVisibilityChange);

    return () => window.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  return null; // no UI
};

export default TabFocusTracker;
