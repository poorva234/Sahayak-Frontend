import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Brain, Loader2 } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getBackendBaseUrl, getActiveUser } from "../lib/api";

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
}

const suggestions = [
  "How do I apply for NVSP Form 6 Voter ID?",
  "What documents are needed for NSP Scholarship?",
  "Am I eligible for PM-KISAN Samman Nidhi?",
  "What is the status of my submitted application?",
];

export default function AssistantPage() {
  const activeUser = getActiveUser();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      text: `Namaste ${activeUser.name}! I am your Sahayak AI Assistant powered by Qwen 3:8B & Gemini. I can assist you with your NVSP Voter ID, NSP Scholarship, and PM-KISAN welfare applications. How can I help you today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    const userMsgId = Date.now();
    setMessages((m) => [...m, { id: userMsgId, role: "user", text }]);
    setInput("");
    setThinking(true);

    try {
      const baseUrl = await getBackendBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          user_id: activeUser.id,
          context: {
            name: activeUser.name,
            state: activeUser.state,
            category: activeUser.category,
            role: activeUser.role,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((m) => [
          ...m,
          { id: Date.now() + 1, role: "assistant", text: data.message || "I have processed your request." },
        ]);
      } else {
        // Fallback response tailored to the 3 schemas
        const fallbackText = getSmartFallback(text, activeUser.name);
        setMessages((m) => [
          ...m,
          { id: Date.now() + 1, role: "assistant", text: fallbackText },
        ]);
      }
    } catch {
      const fallbackText = getSmartFallback(text, activeUser.name);
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, role: "assistant", text: fallbackText },
      ]);
    } finally {
      setThinking(false);
    }
  };

  const getSmartFallback = (query: string, name: string): string => {
    const q = query.toLowerCase();
    if (q.includes("voter") || q.includes("nvsp") || q.includes("form 6")) {
      return `For NVSP Form 6 Voter ID Registration, ${name}, you must be an Indian citizen who has reached 18 years of age. You will need your Aadhaar Card and 10th Board Marksheet (for age proof). Once verified, you will receive an official digital e-EPIC card and physical Voter ID.`;
    }
    if (q.includes("nsp") || q.includes("scholarship")) {
      return `For the National Scholarship Portal (NSP) Post-Matric Higher Education scheme, you need to be enrolled in recognized undergraduate/B.Tech studies with an annual family income under Rs. 2.5 Lakhs. It provides 100% tuition reimbursement plus up to Rs. 50,000/year maintenance allowance.`;
    }
    if (q.includes("kisan") || q.includes("pm-kisan") || q.includes("farmer")) {
      return `For PM-KISAN, small and marginal landholding farmer families receive Rs. 6,000 per year directly in 3 equal installments via Aadhaar-linked DBT. You will need your Aadhaar, Land Record (7/12 extract), and active bank passbook.`;
    }
    return `I can help you review requirements, check eligibility, or track applications for our 3 official schemas: NVSP Voter ID, NSP Scholarship, and PM-KISAN. What specific question do you have?`;
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-4rem)] p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-xs font-bold text-[#6D3FC8] mb-1">
            <Brain className="w-3.5 h-3.5" /> Powered by Qwen 3:8B & Gemini
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#1A1826]">Sahayak AI Assistant</h1>
          <p className="text-xs text-[#71697E]">Ask anything about your target welfare schemes, document checks, and live application status.</p>
        </div>

        {/* Chat window */}
        <div className="flex-1 overflow-y-auto space-y-4 bg-white rounded-2xl border border-[#E4DFFA] p-5 shadow-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  msg.role === "user"
                    ? "bg-[#6D3FC8] text-white"
                    : "bg-[#EDE9FE] text-[#6D3FC8]"
                }`}
              >
                {msg.role === "user" ? "You" : <Sparkles className="w-4 h-4 text-[#6D3FC8]" />}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#6D3FC8] text-white rounded-tr-none"
                    : "bg-[#F8F7FF] text-[#1A1826] border border-[#EDE9FE] rounded-tl-none whitespace-pre-line"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex items-center gap-2 text-xs text-[#71697E] italic p-2">
              <Loader2 className="w-4 h-4 text-[#6D3FC8] animate-spin" />
              <span>Qwen 3:8B reasoning in progress...</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex gap-2 overflow-x-auto py-3">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => send(s)}
              className="px-3 py-1.5 rounded-full bg-white border border-[#DDD6FE] hover:border-[#6D3FC8] text-[11px] font-medium text-[#71697E] hover:text-[#6D3FC8] shrink-0 transition-colors shadow-2xs"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2 pt-1"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question about Voter ID, Scholarship, or PM-KISAN..."
            className="flex-1 px-4 py-3 bg-white border border-[#DDD6FE] rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#6D3FC8]/30 focus:border-[#6D3FC8]"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            className="px-5 py-3 bg-[#6D3FC8] text-white rounded-xl text-xs font-semibold hover:bg-[#5a33a8] disabled:opacity-50 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Send className="w-4 h-4" /> Send
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
