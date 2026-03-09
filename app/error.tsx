"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ControlGastos Error]", error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        padding: 32,
        textAlign: "center",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(249,115,22,0.1)",
          border: "1px solid rgba(249,115,22,0.4)",
          boxShadow: "0 0 30px rgba(249,115,22,0.2)",
          fontSize: 28,
        }}
      >
        ⚠
      </div>

      <div>
        <p
          style={{
            fontFamily: "var(--font-orbitron)",
            fontSize: 9,
            letterSpacing: "0.2em",
            color: "rgba(249,115,22,0.6)",
            marginBottom: 8,
          }}
        >
          // SYSTEM ERROR
        </p>
        <h2
          style={{
            fontFamily: "var(--font-orbitron)",
            fontSize: 20,
            fontWeight: 800,
            color: "#f97316",
            letterSpacing: "0.05em",
          }}
        >
          Something went wrong
        </h2>
        {error?.message && (
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "rgba(249,115,22,0.6)",
              marginTop: 8,
              maxWidth: 400,
            }}
          >
            {error.message}
          </p>
        )}
      </div>

      <button
        onClick={reset}
        style={{
          fontFamily: "var(--font-orbitron)",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          padding: "10px 24px",
          borderRadius: 3,
          cursor: "pointer",
          background: "rgba(249,115,22,0.1)",
          border: "1px solid rgba(249,115,22,0.5)",
          color: "#f97316",
          transition: "all 0.15s",
        }}
      >
        Try again
      </button>
    </div>
  );
}
