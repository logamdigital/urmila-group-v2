"use client";

import Logo from "./_components/Logo";

function Loading() {
  return (
    <div className="fixed inset-0 w-full h-screen flex flex-col justify-center items-center bg-[#1a365d] z-50">
      <div className="animate-pulse mb-6">
        <Logo size={200} />
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce"></div>
      </div>
      <p className="text-white/70 mt-4 text-sm tracking-wider uppercase">Loading...</p>
    </div>
  );
}

export default Loading;
