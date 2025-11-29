import { Sparkles } from "lucide-react";

export default function NavBar() {
  return (
    <nav className="w-full flex justify-center mt-6 px-4">
      <div
        className="
          backdrop-blur-[2000px]
          bg-white/10
          border border-white/20
          rounded-full
          px-8 py-4
          flex items-center justify-between
          shadow-[0_0_30px_rgba(255,255,255,0.15)]
          max-w-4xl w-full
        "
      >
        {/* Left: Logo + Text */}
        <div className="flex items-center gap-3">
          <div className="
              w-10 h-10
              bg-white/10
              rounded-full
              flex items-center justify-center
              border border-white/20
            ">
            <Sparkles size={18} className="text-white" />
          </div>
          <span className="text-white font-semibold text-lg">
            Roastify
          </span>
        </div>

        {/* Right: Nav Links */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="text-white font-medium hover:text-purple-200 transition"
          >
            Home
          </a>
          <a
            href="/login"
            className="
              text-white
              font-medium
              bg-gradient-to-r from-green-500 to-green-400
              hover:from-green-600 hover:to-green-500
              px-4 py-2
              rounded-full
              border border-white/20
              transition-all
              duration-300
              ease-in-out
              hover:scale-105
              hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]
              animate-pulse
            "
          >
            Getting Started
          </a>
        </div>
      </div>
    </nav>
  );
}
