

import { useEffect } from "react";
import { logEvent } from "./LogManager"; // unified logging

const CopyPasteTracker = () => {
  useEffect(() => {
    const handleCopyPaste = (e) => {
      logEvent({ eventType: e.type.toUpperCase() }); // COPY / CUT / PASTE
    };

    document.addEventListener("copy", handleCopyPaste);
    document.addEventListener("cut", handleCopyPaste);
    document.addEventListener("paste", handleCopyPaste);

    return () => {
      document.removeEventListener("copy", handleCopyPaste);
      document.removeEventListener("cut", handleCopyPaste);
      document.removeEventListener("paste", handleCopyPaste);
    };
  }, []);

  return null; // no UI
};

export default CopyPasteTracker;
