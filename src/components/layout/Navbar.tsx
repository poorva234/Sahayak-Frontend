import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E4DFFA]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6D3FC8] via-[#7C3AED] to-[#9B6DFF] p-0.5 shadow-md shadow-[#6D3FC8]/20 flex items-center justify-center transition-transform group-hover:scale-105">
            {/* If custom logo image logo.svg or logo.png is present in public/ or assets, render image. Otherwise render Ashoka Chakra / Sahayak Emblem */}
            <div className="w-full h-full rounded-[10px] bg-[#6D3FC8] flex items-center justify-center overflow-hidden">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" fillOpacity="0.2" />
                <circle cx="12" cy="12" r="3" fill="white" />
                <path d="M12 5V7M12 17V19M5 12H7M17 12H19" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-lg text-[#1A1826] tracking-tight group-hover:text-[#6D3FC8] transition-colors">
              Sahayak
            </span>
            <span className="text-[9px] font-semibold tracking-widest text-[#71697E] uppercase">
              Govt Welfare AI
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#71697E]">
          <a href="#how-it-works" className="hover:text-[#6D3FC8] transition-colors">How It Works</a>
          <a href="#schemes" className="hover:text-[#6D3FC8] transition-colors">Schemes</a>
          
          {/* Google Sign In Button */}
          <button
            onClick={() => {
              navigate("/login");
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#DDD6FE] hover:border-[#6D3FC8] text-[#1A1826] rounded-xl text-xs font-semibold shadow-xs hover:shadow transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            Sign in with Google
          </button>

          <Link to="/login" className="hover:text-[#6D3FC8] transition-colors">Login</Link>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 bg-[#6D3FC8] text-white rounded-lg text-sm font-medium hover:bg-[#5a33a8] transition-colors shadow-sm"
          >
            Launch App
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-[#71697E]" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#E4DFFA] px-6 py-4 flex flex-col gap-4 text-sm font-medium text-[#71697E]">
          <a href="#how-it-works" onClick={() => setOpen(false)}>How It Works</a>
          <a href="#schemes" onClick={() => setOpen(false)}>Schemes</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          <button
            onClick={() => { setOpen(false); navigate("/register"); }}
            className="w-full py-2.5 bg-[#6D3FC8] text-white rounded-lg font-medium"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
