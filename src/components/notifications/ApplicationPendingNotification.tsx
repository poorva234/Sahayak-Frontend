import { useState, useEffect } from "react";
import { Clock, CheckCircle2, ArrowRight, X, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface PendingNotificationProps {
  schemeName: string;
  referenceNumber: string;
  onDismiss: () => void;
}

export default function ApplicationPendingNotification({
  schemeName,
  referenceNumber,
  onDismiss,
}: PendingNotificationProps) {
  const navigate = useNavigate();
  const [secondsRemaining, setSecondsRemaining] = useState(60);

  useEffect(() => {
    if (secondsRemaining <= 0) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsRemaining]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed top-20 right-6 z-50 max-w-md w-full bg-white/95 backdrop-blur-md border-2 border-amber-400 rounded-2xl shadow-2xl p-4 animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-start gap-3">
        {/* Animated Hourglass / Timer Icon */}
        <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0 text-amber-700">
          <Clock className="w-5 h-5 animate-pulse" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              Application Status: Pending
            </span>
            <button
              onClick={onDismiss}
              className="text-gray-400 hover:text-gray-600 p-0.5 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h4 className="font-serif text-sm font-bold text-[#1A1826] mt-1.5">
            Your application is pending. Wait for 1 minute.
          </h4>

          <p className="text-xs text-[#71697E] mt-0.5 truncate">
            {schemeName} · Ref: <span className="font-mono font-semibold text-[#6D3FC8]">{referenceNumber}</span>
          </p>

          {/* Countdown & Action */}
          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-amber-100 text-xs">
            <div className="flex items-center gap-1.5 font-mono font-semibold text-amber-800">
              <span className="text-[11px] text-gray-500 font-sans">Processing window:</span>
              <span className="px-1.5 py-0.5 bg-amber-50 border border-amber-200 rounded">
                {secondsRemaining > 0 ? formatTime(secondsRemaining) : "Pending Review"}
              </span>
            </div>

            <button
              onClick={() => {
                onDismiss();
                navigate("/applications");
              }}
              className="inline-flex items-center gap-1 px-3 py-1 bg-[#6D3FC8] hover:bg-[#5a33a8] text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
            >
              Track Status <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
