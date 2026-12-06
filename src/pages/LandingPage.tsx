import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Shield,
  Brain,
  FileSearch,
  CheckCircle,
  TrendingUp,
  Bell,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SchemeCard from "../components/schemes/SchemeCard";
import GovernmentSchemesNetwork from "../components/landing/GovernmentSchemesNetwork";
import { mockSchemes } from "../lib/mockData";

const steps = [
  { num: "01", title: "Create Your Profile", desc: "Share basic details about yourself — income, education, employment, location — to unlock personalised results." },
  { num: "02", title: "AI Eligibility Assessment", desc: "Our AI analyses your profile against hundreds of scheme rules and generates a preliminary eligibility report." },
  { num: "03", title: "Personalised Scheme Matching", desc: "Get a prioritised list of schemes matched to your profile, with eligibility percentages and explanations." },
  { num: "04", title: "Document & Application Assistance", desc: "Upload documents, get AI-guided help filling applications, and submit — all in one place." },
  { num: "05", title: "Track Your Application", desc: "Monitor real-time status updates and receive notifications as your application progresses." },
];

const features = [
  { icon: Brain, title: "Personalised Recommendations", desc: "Schemes matched to your unique profile, not generic lists." },
  { icon: CheckCircle, title: "Eligibility Assessment", desc: "Preliminary AI analysis of your eligibility before you apply." },
  { icon: FileSearch, title: "Document Understanding", desc: "Upload documents once; Sahayak helps verify and reuse them." },
  { icon: Sparkles, title: "Application Assistance", desc: "Step-by-step AI guidance through the application process." },
  { icon: TrendingUp, title: "Application Tracking", desc: "Live status updates for every scheme you have applied to." },
  { icon: Bell, title: "Smart Notifications", desc: "Timely alerts for deadlines, status changes, and new schemes." },
];

const stats = [
  { value: "100+", label: "Welfare Schemes", note: "Central & state" },
  { value: "AI-assisted", label: "Scheme Matching", note: "Profile-based" },
  { value: "Unified", label: "Application Journey", note: "End-to-end" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F6F5FF]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EDE9FE] border border-[#DDD6FE] rounded-full text-xs sm:text-sm text-[#6D3FC8] font-semibold mb-6 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#7C3AED]" />
              ✦ AI-Centric · Government Document Processing & Scheme Matching
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-serif text-5xl lg:text-6xl text-[#1A1826] leading-[1.15] mb-6"
            >
              Discover, Verify & Apply For Benefits{" "}
              <span className="text-[#6D3FC8] underline decoration-[#DDD6FE] underline-offset-8">
                You're Eligible For.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-lg text-[#71697E] leading-relaxed mb-8 max-w-xl"
            >
              Sahayak intelligently processes government documents, connects your citizen profile with central & state public welfare schemes, and guides you through the entire application journey.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={() => navigate("/login")}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white border border-[#DDD6FE] text-[#1A1826] rounded-xl font-semibold hover:border-[#6D3FC8] hover:bg-[#F9F8FF] transition-all shadow-md shadow-[#6D3FC8]/10"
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
              <button
                onClick={() => navigate("/dashboard")}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6D3FC8] text-white rounded-xl font-medium hover:bg-[#5a33a8] transition-all shadow-lg shadow-[#6D3FC8]/25 hover:shadow-xl hover:shadow-[#6D3FC8]/35 hover:-translate-y-0.5"
              >
                Launch Dashboard <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-8 mt-10 pt-6 border-t border-[#E4DFFA]/60"
            >
              {stats.map((s, i) => (
                <div key={i} className="text-left">
                  <p className="text-2xl font-bold text-[#1A1826] font-serif">{s.value}</p>
                  <p className="text-xs text-[#71697E] font-medium">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero visual — Dynamic Indian Government Schemes Network */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="w-full hidden lg:block"
          >
            <GovernmentSchemesNetwork />
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono uppercase tracking-widest text-[#6D3FC8] mb-3">Process</p>
            <h2 className="font-serif text-4xl text-[#1A1826]">How Sahayak Works</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px bg-[#E4DFFA] -translate-x-1/2 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-[#EDE9FE] flex items-center justify-center mb-4">
                    <span className="font-mono text-xs font-bold text-[#6D3FC8]">{step.num}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#1A1826] mb-2">{step.title}</h3>
                  <p className="text-xs text-[#71697E] leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono uppercase tracking-widest text-[#6D3FC8] mb-3">Platform</p>
            <h2 className="font-serif text-4xl text-[#1A1826]">One Platform. The Complete Journey.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-xl border border-[#E4DFFA] p-6 hover:border-[#C4B5FD] hover:shadow-md hover:shadow-[#6D3FC8]/5 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EDE9FE] flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-[#6D3FC8]" />
                </div>
                <h3 className="font-semibold text-[#1A1826] mb-2">{f.title}</h3>
                <p className="text-sm text-[#71697E] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scheme preview */}
      <section id="schemes" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#6D3FC8] mb-2">Demo Data</p>
              <h2 className="font-serif text-4xl text-[#1A1826]">Personalised Scheme Preview</h2>
              <p className="text-sm text-[#71697E] mt-2">Sample schemes matched to a demo citizen profile. Demo data only.</p>
            </div>
            <button
              onClick={() => navigate("/schemes")}
              className="hidden md:flex items-center gap-2 text-sm font-medium text-[#6D3FC8] hover:text-[#5a33a8] transition-colors"
            >
              View all schemes <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mockSchemes.slice(0, 3).map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Stats */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#6D3FC8] mb-3">Built Around the Citizen</p>
          <h2 className="font-serif text-4xl text-[#1A1826] mb-6">Serious Technology. Human Purpose.</h2>
          <p className="text-base text-[#71697E] leading-relaxed mb-10">
            Sahayak is a final-year engineering and research project demonstrating how AI can simplify access to public welfare. All eligibility assessments are preliminary — final eligibility is determined by the relevant government authority.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="font-serif text-3xl text-[#6D3FC8] mb-1">{s.value}</p>
                <p className="text-sm font-medium text-[#1A1826]">{s.label}</p>
                <p className="text-xs text-[#71697E]">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-[#6D3FC8] to-[#8B5CF6] rounded-2xl px-8 py-14 text-white shadow-xl shadow-[#6D3FC8]/20">
            <Sparkles className="w-8 h-8 mx-auto mb-4 text-white/80" />
            <h2 className="font-serif text-3xl mb-4">Find schemes that fit your profile.</h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              Create your profile in minutes and let Sahayak surface the welfare schemes you may be entitled to.
            </p>
            <button
              onClick={() => navigate("/register")}
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-[#6D3FC8] rounded-xl font-semibold hover:bg-[#F6F5FF] transition-colors"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
