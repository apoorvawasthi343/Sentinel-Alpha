import { useEffect, useState } from "react";

import Dashboard from "./Dashboard.jsx";
import LandingPage from "./LandingPage.jsx";
import LearningPage from "./LearningPage.jsx";

const LEARNING_VIEW_NAME = "AXIOMATA";

export default function App() {
  const [currentView, setCurrentView] = useState("landing");

  useEffect(() => {
    const existingLink = document.querySelector('link[data-sentinel-font="playfair-display"]');
    if (existingLink) {
      return undefined;
    }

    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap";
    fontLink.dataset.sentinelFont = "playfair-display";
    document.head.appendChild(fontLink);

    return () => {
      if (fontLink.parentNode) {
        fontLink.parentNode.removeChild(fontLink);
      }
    };
  }, []);

  if (currentView === "landing") {
    return <LandingPage onEnter={() => setCurrentView("dashboard")} />;
  }

  return (
    <div
      className="min-h-screen bg-black text-gray-300"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <nav className="sticky top-0 z-50 border-b border-gray-800 bg-black/90 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="text-sm uppercase tracking-[0.25em] text-cyan-700">
            Sentinel Alpha
          </div>
          <div className="flex items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => setCurrentView("landing")}
              className="text-gray-500 transition hover:text-cyan-400"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setCurrentView("dashboard")}
              className="text-gray-500 transition hover:text-cyan-400"
            >
              Terminal
            </button>
            <button
              type="button"
              onClick={() => setCurrentView("learning")}
              className="text-gray-500 transition hover:text-cyan-400"
            >
              {LEARNING_VIEW_NAME}
            </button>
          </div>
        </div>
      </nav>

      {currentView === "dashboard" ? (
        <Dashboard />
      ) : (
        <LearningPage
          onBack={() => setCurrentView("dashboard")}
          viewName={LEARNING_VIEW_NAME}
        />
      )}
    </div>
  );
}
