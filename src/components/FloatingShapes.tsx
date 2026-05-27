"use client";

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-teal-400/8 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-rose-400/6 rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-indigo-400/5 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute top-10 left-1/3 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl animate-float-delayed" />
    </div>
  );
}
