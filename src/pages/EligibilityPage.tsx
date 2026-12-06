import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Loader2,
  Sparkles,
  Brain,
  ShieldCheck,
  ArrowRight,
  Terminal,
  FileText
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getBackendBaseUrl, getActiveUser } from "../lib/api";
import { matchColor } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export default function EligibilityPage() {
  const navigate = useNavigate();
  const activeUser = getActiveUser();

  const [running, setRunning] = useState(false);
  const [currentStepText, setCurrentStepText] = useState("");
  const [reasoningResult, setReasoningResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const runAssessment = async () => {
    setRunning(true);
    setErrorMsg(null);
    setReasoningResult(null);

    try {
      setCurrentStepText("1. Reading verified citizen credentials from profile...");
      await new Promise((r) => setTimeout(r, 600));

      setCurrentStepText("2. Loading target government schemas (NVSP, NSP, PM-KISAN)...");
      await new Promise((r) => setTimeout(r, 700));

      setCurrentStepText("3. Invoking local Qwen 3:8B reasoning agent (http://localhost:11434)...");

      const baseUrl = await getBackendBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/sahayak/eligibility/reason/${activeUser.id}`, {
        method: "POST",
      });

      if (!res.ok) {
        throw new Error(`Reasoning failed on backend: HTTP ${res.status}`);
      }

      const data = await res.json();
      setCurrentStepText("4. Synthesizing chain-of-thought proofs and official benefits...");
      await new Promise((r) => setTimeout(r, 500));

      setReasoningResult(data);
    } catch (err: any) {
      console.error("Eligibility assessment error:", err);
      setErrorMsg(err.message || "Failed to execute AI reasoning engine.");
    } finally {
      setRunning(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-xs font-bold text-[#6D3FC8] mb-2">
            <Brain className="w-3.5 h-3.5" /> Powered by Qwen 3:8B (Local Ollama Engine)
          </div>
          <h1 className="font-serif text-3xl text-[#1A1826] font-bold">
            AI Eligibility Reasoning Engine
          </h1>
          <p className="text-sm text-[#71697E] mt-1">
            Our multi-agent reasoning model analyzes your verified credentials step-by-step, cites constitutional rules, and provides verified proof of eligibility.
          </p>
        </div>

        {/* Profile summary */}
        <div className="bg-white rounded-2xl border border-[#E4DFFA] p-5 shadow-xs">
          <h2 className="text-xs font-bold text-[#1A1826] uppercase tracking-wider mb-3">
            Active Citizen Profile Facts
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-[#F8F7FF] rounded-xl p-3 border border-[#EDE9FE]">
              <span className="text-[#71697E] block text-[10px] uppercase">Applicant</span>
              <span className="font-bold text-[#1A1826] text-sm mt-0.5 block">{activeUser.name}</span>
            </div>
            <div className="bg-[#F8F7FF] rounded-xl p-3 border border-[#EDE9FE]">
              <span className="text-[#71697E] block text-[10px] uppercase">Category</span>
              <span className="font-bold text-[#1A1826] text-sm mt-0.5 block">{activeUser.category}</span>
            </div>
            <div className="bg-[#F8F7FF] rounded-xl p-3 border border-[#EDE9FE]">
              <span className="text-[#71697E] block text-[10px] uppercase">State / District</span>
              <span className="font-bold text-[#1A1826] text-sm mt-0.5 block">{activeUser.state}</span>
            </div>
            <div className="bg-[#F8F7FF] rounded-xl p-3 border border-[#EDE9FE]">
              <span className="text-[#71697E] block text-[10px] uppercase">Role / Occupation</span>
              <span className="font-bold text-[#1A1826] text-sm mt-0.5 block">{activeUser.role}</span>
            </div>
          </div>
        </div>

        {/* Assessment Action Button */}
        {!running && (
          <button
            onClick={runAssessment}
            className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#6D3FC8] via-[#7C3AED] to-[#8B5CF6] text-white rounded-xl font-bold hover:shadow-lg shadow-md shadow-[#6D3FC8]/25 transition-all text-sm"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            Run AI Eligibility Assessment with Qwen 3:8B
          </button>
        )}

        {/* Running State */}
        {running && (
          <div className="bg-[#1A1826] rounded-2xl p-5 text-emerald-400 font-mono text-xs shadow-lg space-y-3">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
              <span className="flex items-center gap-2 text-white font-semibold">
                <Loader2 className="w-4 h-4 animate-spin text-[#6D3FC8]" />
                Ollama Qwen 3:8B Telemetry Stream
              </span>
              <span className="text-yellow-400 animate-pulse text-[11px]">● REASONING ACTIVE</span>
            </div>
            <p className="text-emerald-300">{currentStepText}</p>
          </div>
        )}

        {/* Error State */}
        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Results with Chain-of-Thought Proofs */}
        {reasoningResult && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-emerald-900">
                  Eligibility Assessment Complete
                </h3>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Model Engine: <strong>{reasoningResult.model_used}</strong> · Evaluated for{" "}
                  <strong>{reasoningResult.applicant_name}</strong>
                </p>
              </div>
              <span className="px-3 py-1 bg-emerald-600 text-white rounded-full text-xs font-semibold">
                {reasoningResult.schemes?.length || 0} Target Schemas Evaluated
              </span>
            </div>

            {/* Scheme Cards with Proofs */}
            <div className="space-y-4">
              {reasoningResult.schemes?.map((s: any) => (
                <div
                  key={s.scheme_id}
                  className="bg-white rounded-2xl border-2 border-[#E4DFFA] p-5 shadow-sm space-y-3 hover:border-[#6D3FC8] transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EDE9FE] text-[#6D3FC8] uppercase">
                          {s.category}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-700">
                          Eligible to Apply
                        </span>
                      </div>
                      <h4 className="font-serif text-lg font-bold text-[#1A1826]">{s.name}</h4>
                      <p className="text-xs text-[#71697E]">{s.department}</p>
                    </div>

                    <button
                      onClick={() => navigate("/dashboard")}
                      className="px-3.5 py-2 bg-[#6D3FC8] hover:bg-[#5a33a8] text-white text-xs font-semibold rounded-xl shrink-0 transition-colors flex items-center gap-1.5"
                    >
                      Apply Now <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* AI Reasoning Proof Box */}
                  <div className="bg-[#F8F7FF] border border-[#DDD6FE] rounded-xl p-3.5 text-xs">
                    <p className="font-bold text-[#6D3FC8] mb-1 flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5" /> AI Reasoning Proof & Rule Citation (Qwen 3:8B):
                    </p>
                    <p className="text-[#1A1826] leading-relaxed whitespace-pre-line">
                      {s.reasoning_proof}
                    </p>
                  </div>

                  {/* Key Benefits */}
                  <div className="grid sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div className="bg-[#F6F5FF] p-2.5 rounded-lg border border-[#EDE9FE]">
                      <span className="font-bold text-[#1A1826] block text-[11px] mb-1">🎁 Official Benefits:</span>
                      <ul className="list-disc list-inside text-gray-700 space-y-0.5 text-[11px]">
                        {s.benefits?.map((b: string, i: number) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#F6F5FF] p-2.5 rounded-lg border border-[#EDE9FE]">
                      <span className="font-bold text-[#1A1826] block text-[11px] mb-1">📑 Required Documents:</span>
                      <ul className="list-disc list-inside text-gray-700 space-y-0.5 text-[11px]">
                        {s.required_documents?.map((d: string, i: number) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
