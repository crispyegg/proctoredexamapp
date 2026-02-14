import React, { useState } from "react";

const DescriptionPage = () => {
  const [showLogs, setShowLogs] = useState(false);
  const [logs, setLogs] = useState([]);  // ✅ state for logs

 //read full history every time modal opens
  const openLogs = () => {
    const storedLogs = JSON.parse(localStorage.getItem("examLogsHistory")) || [];
    setLogs(storedLogs);
    setShowLogs(true);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-900 px-4 sm:px-6">
      
      <div className="w-full max-w-2xl bg-slate-800/60 backdrop-blur-xl 
                      border border-slate-700 rounded-2xl sm:rounded-3xl 
                      shadow-2xl p-6 sm:p-8 text-slate-200">

        {/* Title */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-4 sm:mb-6 tracking-wide">
          Secure Exam Environment
        </h1>

        <div className="h-px bg-slate-700 mb-4 sm:mb-6" />

        {/* Rules */}
        <div className="space-y-2 sm:space-y-3 text-[11px] sm:text-sm leading-relaxed">
          <p>🔒 Fullscreen mode is mandatory.</p>
          <p>⚠️ Exiting fullscreen counts as a violation.</p>
          <p>🖥️ Tab switching is monitored.</p>
          <p>📋 Copy, Cut, and Paste actions are logged.</p>
          <p>🚫 Maximum 3 violations allowed before termination.</p>
        </div>

        {/* Monitoring Section */}
        <div className="mt-6 sm:mt-8 bg-slate-900/70 border border-slate-600 
                        rounded-2xl p-5 sm:p-6 text-xs sm:text-sm text-slate-200">

          <p className="font-bold mb-4 text-base sm:text-lg text-white text-center">
            📊 Monitoring & Log System
          </p>

          <p className="mb-4 text-slate-400 text-center">
            Click below to view complete monitoring activity.
          </p>

          {/* ✅ Centered Button calls openLogs */}
          <div className="flex justify-center">
            <button
              onClick={openLogs}
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 
                         rounded-lg text-xs sm:text-sm font-medium transition"
            >
              View Logs
            </button>
          </div>
        </div>

      </div>

      {/* Logs Modal */}
      {showLogs && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center px-4">
          
          <div className="w-full max-w-3xl bg-slate-800 rounded-2xl 
                          p-6 text-slate-200 max-h-[85vh] overflow-y-auto">

            <h2 className="text-xl font-bold mb-4 text-white text-center">
              📑 Complete Exam Monitoring Logs
            </h2>

            {logs.length === 0 ? (
              <p className="text-slate-400 text-center">
                No logs available.
              </p>
            ) : (
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                <pre className="text-xs sm:text-sm whitespace-pre-wrap wrap-break-word text-emerald-400">
                  {JSON.stringify(logs, null, 2)}
                </pre>
              </div>
            )}

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowLogs(false)}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 
                           rounded-lg text-xs sm:text-sm font-medium transition"
              >
                Close
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default DescriptionPage;
