import React from "react";

const DescriptionPage = () => {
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

        {/* Rules Section */}
        <div className="space-y-2 sm:space-y-3 text-[11px] sm:text-sm leading-relaxed">
          <p>🔒 Fullscreen mode is mandatory.</p>
          <p>⚠️ Exiting fullscreen counts as a violation.</p>
          <p>🖥️ Tab switching is monitored.</p>
          <p>📋 Copy, Cut, and Paste actions are logged.</p>
          <p>🚫 Maximum 3 violations allowed before termination.</p>
        </div>

        {/* Larger Logs Section */}
        <div className="mt-6 sm:mt-8 bg-slate-900/70 border border-slate-600 
                        rounded-2xl p-5 sm:p-6 
                        text-xs sm:text-sm text-slate-200">

          <p className="font-bold mb-4 text-base sm:text-lg text-white">
            📊 Monitoring & Log System
          </p>

          <div className="space-y-4">

            {/* Live Logs */}
            <div>
              <p className="font-semibold text-slate-100 mb-1">
                🔹 View Live Logs
              </p>
              <p>
                Press <span className="text-green-400 font-medium">F12</span> → 
                Open <span className="text-green-400 font-medium">Console</span> tab.
              </p>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Displays real-time events such as fullscreen exits, 
                tab switching, copy/paste attempts, and termination alerts.
              </p>
            </div>

            {/* Stored Logs */}
            <div className="border-t border-slate-700 pt-4">
              <p className="font-semibold text-slate-100 mb-1">
                🔹 View Stored Logs
              </p>
              <p>
                Press <span className="text-green-400 font-medium">F12</span> → 
                <span className="text-green-400 font-medium"> Application</span> → 
                <span className="text-green-400 font-medium"> Local Storage</span> → 
                <span className="text-green-400 font-medium"> Logs</span>
              </p>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Contains a complete history of all monitoring activity 
                recorded during the exam session.
              </p>
            </div>

          </div>
        </div>

       

      </div>
    </div>
  );
};

export default DescriptionPage;
