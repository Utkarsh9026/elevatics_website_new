"use client";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const consent = localStorage.getItem("cookiesConsent");
      if (!consent) {
        // Use setTimeout to avoid direct setState in effect
        setTimeout(() => setVisible(true), 0);
      }
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookiesConsent", JSON.stringify({ necessary: true, analytics: true }));
    setVisible(false);
    window.location.reload();
  };

  const rejectAll = () => {
    localStorage.setItem("cookiesConsent", JSON.stringify({ necessary: true, analytics: false }));
    setVisible(false);
    window.location.reload();
  };

  const savePreferences = () => {
    localStorage.setItem("cookiesConsent", JSON.stringify({ necessary: true, analytics }));
    setVisible(false);
    setShowPrefs(false);
    window.location.reload();
  };

  if (!visible) return null;

  return (
    <>
      <div style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "#222",
        color: "#fff",
        padding: "15px",
        textAlign: "center",
        zIndex: 1000
      }}>
        This website uses cookies to ensure you get the best experience.
        <button
          onClick={acceptAll}
          style={{
            marginLeft: "10px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          Accept All
        </button>
        <button
          onClick={rejectAll}
          style={{
            marginLeft: "10px",
            background: "#f44336",
            color: "white",
            border: "none",
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          Reject All
        </button>
        <button
          onClick={() => setShowPrefs(true)}
          style={{
            marginLeft: "10px",
            background: "#2196F3",
            color: "white",
            border: "none",
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          Preferences
        </button>
      </div>
      {showPrefs && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.5)",
          zIndex: 2000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{
            background: "#fff",
            color: "#222",
            padding: "30px",
            borderRadius: "8px",
            minWidth: "320px"
          }}>
            <h3>Cookie Preferences</h3>
            <div>
              <label>
                <input type="checkbox" checked disabled />
                Necessary cookies (always active)
              </label>
            </div>
            <div>
              <label>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={e => setAnalytics(e.target.checked)}
                />
                Analytics cookies
              </label>
            </div>
            <div style={{ marginTop: "20px" }}>
              <button
                onClick={savePreferences}
                style={{
                  background: "#4CAF50",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                  borderRadius: "4px",
                  marginRight: "10px"
                }}
              >
                Save Preferences
              </button>
              <button
                onClick={() => setShowPrefs(false)}
                style={{
                  background: "#f44336",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                  borderRadius: "4px"
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}