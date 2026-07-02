export function SplashScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-900 text-white">
      <div className="splash-logo flex items-baseline gap-1.5">
        <span className="text-6xl font-black text-orange-500">Food</span>
        <span className="text-6xl font-black text-white">Express</span>
      </div>

      <p className="splash-sub text-xs tracking-widest text-neutral-500 uppercase">
        Cargando...
      </p>

      <div className="splash-sub flex gap-2">
        {[0, 160, 320].map((ms) => (
          <span
            key={ms}
            style={{
              display: "inline-block",
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#f97316",
              animation: `dot-bounce 1.3s ease-in-out ${ms}ms infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
