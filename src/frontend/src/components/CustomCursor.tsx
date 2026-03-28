import { useMouseEffects } from "../hooks/useMouseEffects";

export function CustomCursor() {
  const { canvasRef, cursorDotRef, cursorRingRef } = useMouseEffects();

  return (
    <>
      {/* Particle trail canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9999 }}
      />
      {/* Cursor dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          zIndex: 10000,
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "radial-gradient(circle, #60a5fa 0%, #8b5cf6 100%)",
          boxShadow: "0 0 12px #3b82f6, 0 0 24px #8b5cf640",
          transition: "opacity 0.2s",
          willChange: "transform",
        }}
      />
      {/* Cursor ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          zIndex: 9999,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid rgba(99, 102, 241, 0.6)",
          boxShadow: "0 0 16px rgba(99, 102, 241, 0.2)",
          transition: "opacity 0.2s",
          willChange: "transform",
        }}
      />
    </>
  );
}
