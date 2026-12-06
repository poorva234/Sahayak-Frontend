import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles, Eye, EyeOff, LogIn, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PRESET_USERS, setActiveUser } from "../lib/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(PRESET_USERS[0]);

  const handleStandardLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setActiveUser(selectedUser);
    await new Promise((r) => setTimeout(r, 600));
    navigate("/dashboard");
  };

  const handleOAuthLogin = async (provider: "google" | "digilocker") => {
    setLoading(true);
    setActiveUser(selectedUser);
    await new Promise((r) => setTimeout(r, 600));
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#6D3FC8] via-[#7C3AED] to-[#9B6DFF] p-12 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute -bottom-32 -right-16 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg">
            <Sparkles className="w-5 h-5 text-yellow-300" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight">Sahayak</span>
            <span className="block text-[10px] text-purple-200 uppercase tracking-widest font-mono">Government AI Platform</span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-medium border border-white/20">
            <ShieldCheck className="w-4 h-4 text-emerald-300" /> DigiLocker & Google OAuth Integrated
          </div>

          <h2 className="font-serif text-4xl leading-tight">
            Apply for Indian Government Schemes with 100% Agent Auto-Fill.
          </h2>
          <p className="text-white/80 text-base leading-relaxed max-w-md">
            Sign in with Google or DigiLocker to automatically verify documents, assess eligibility, and submit applications with zero manual paperwork.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { val: "5,200+", lbl: "Central & State Schemes" },
              { val: "100%", lbl: "Agent Auto-Fill" },
              { val: "Instant", lbl: "DigiLocker Verification" },
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/15 text-center">
                <p className="font-serif text-xl font-bold">{stat.val}</p>
                <p className="text-[10px] text-white/75 mt-0.5">{stat.lbl}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          Official Prototype · Built for National Public Welfare Schemes
        </p>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-6 sm:p-10 bg-[#F6F5FF]">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
          <div>
            <h1 className="font-serif text-3xl text-[#1A1826]">Welcome to Sahayak</h1>
            <p className="text-sm text-[#71697E] mt-1">Sign in with Google or select your test persona</p>
          </div>

          {/* Social Sign In Buttons */}
          <div className="space-y-3">
            {/* Google Login Button */}
            <button
              type="button"
              onClick={() => handleOAuthLogin("google")}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-[#DDD6FE] hover:border-[#6D3FC8] rounded-xl text-sm font-semibold text-[#1A1826] hover:bg-[#F9F8FF] transition-all shadow-sm hover:shadow"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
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
              Continue with Google
            </button>

            {/* DigiLocker Login Button */}
            <button
              type="button"
              onClick={() => handleOAuthLogin("digilocker")}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-[#0F3E7D] text-white rounded-xl text-sm font-semibold hover:bg-[#0B2E5E] transition-all shadow-md shadow-[#0F3E7D]/20"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Sign in with DigiLocker Sandbox
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#E4DFFA] w-full" />
            <span className="bg-[#F6F5FF] px-3 text-xs text-[#71697E] uppercase font-mono tracking-wider">
              Or Choose Profile
            </span>
          </div>

          {/* 1-Click Profile Persona Switcher */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-[#1A1826]">
              Select Active Persona for Scheme Applications:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {PRESET_USERS.map((user) => {
                const isSelected = selectedUser.id === user.id;
                return (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => setSelectedUser(user)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-white border-[#6D3FC8] shadow-md ring-2 ring-[#6D3FC8]/20"
                        : "bg-white/80 border-[#E4DFFA] hover:border-[#C4B5FD]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{user.avatar}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#1A1826]">{user.name}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-100 text-purple-700">
                            {user.state}
                          </span>
                        </div>
                        <span className="text-xs text-[#71697E]">{user.role}</span>
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-[#6D3FC8]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Sign-In Action */}
          <form onSubmit={handleStandardLogin} className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#6D3FC8] text-white rounded-xl font-semibold hover:bg-[#5a33a8] disabled:opacity-60 transition-all shadow-lg shadow-[#6D3FC8]/25"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" /> Enter as {selectedUser.name}
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-[#71697E]">
            Selected: <span className="font-semibold text-[#1A1826]">{selectedUser.name}</span> · Ready to apply for NVSP, NSP & PM schemes.
          </p>
        </div>
      </div>
    </div>
  );
}
