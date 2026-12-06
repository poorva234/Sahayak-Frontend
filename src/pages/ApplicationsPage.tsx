import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ClipboardList,
  CheckCircle2,
  Clock,
  Bell,
  ShieldCheck,
  FileText
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { statusColor } from "../lib/utils";
import { getBackendBaseUrl, getActiveUser } from "../lib/api";

export default function ApplicationsPage() {
  const navigate = useNavigate();
  const [appsList, setAppsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const activeUser = getActiveUser();

  useEffect(() => {
    async function loadLiveApps() {
      setLoading(true);
      try {
        const baseUrl = await getBackendBaseUrl();
        const res = await fetch(`${baseUrl}/api/v1/sahayak/applications/user/${activeUser.id}`);
        if (res.ok) {
          const liveApps = await res.json();
          if (Array.isArray(liveApps)) {
            const formatted = liveApps.map((a: any) => ({
              id: a.application_id,
              schemeName: a.scheme_name,
              department: "Official Government Portal",
              referenceNumber: a.reference_number,
              status: a.status || "Submitted",
              submittedAt: a.submitted_at || a.last_updated || new Date().toISOString(),
              lastUpdated: a.last_updated || new Date().toISOString(),
              whatIsHappening: a.what_is_happening || "Application submitted. Departmental verification and document scrutiny in progress.",
              notification: a.notification?.message || `Your application for '${a.scheme_name}' has been submitted with Ref: ${a.reference_number}`,
              attachedDocs: a.attached_documents || [],
              timeline: a.timeline || [],
            }));
            setAppsList(formatted);
          }
        }
      } catch (err) {
        console.warn("Could not fetch live applications from backend:", err);
      } finally {
        setLoading(false);
      }
    }
    loadLiveApps();
  }, [activeUser.id]);

  const statusCounts = {
    Submitted: appsList.filter((a) => a.status === "Submitted").length,
    "Under Verification": appsList.filter((a) => a.status === "Under Review" || a.status === "Under Verification").length,
    Approved: appsList.filter((a) => a.status === "Approved").length,
    Total: appsList.length,
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#1A1826] font-bold">My Applications</h1>
            <p className="text-sm text-[#71697E] mt-1">
              Live status, reference IDs, and departmental tracking for all your submitted government schemes.
            </p>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#6D3FC8] text-white rounded-xl text-sm font-semibold hover:bg-[#5a33a8] transition-colors shadow-sm"
          >
            Apply with AI Agents <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Live Status Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Applications", count: statusCounts.Total, color: "text-[#1A1826]" },
            { label: "Submitted", count: statusCounts.Submitted, color: "text-blue-600" },
            { label: "Under Verification", count: statusCounts["Under Verification"], color: "text-amber-600" },
            { label: "Approved & Sanctioned", count: statusCounts.Approved, color: "text-emerald-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-[#E4DFFA] p-4 text-center shadow-xs">
              <p className={`text-2xl font-bold font-mono ${s.color}`}>{s.count}</p>
              <p className="text-xs text-[#71697E] mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {loading ? (
            <div className="p-12 text-center text-sm text-[#71697E] bg-white rounded-2xl border border-[#E4DFFA]">
              Loading your submitted applications...
            </div>
          ) : appsList.length > 0 ? (
            appsList.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-2xl border-2 border-[#E4DFFA] p-5 hover:border-[#6D3FC8] transition-all shadow-xs space-y-3.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] flex items-center justify-center text-[#6D3FC8] shrink-0">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#1A1826]">{app.schemeName}</h3>
                      <p className="text-xs text-[#71697E]">{app.department}</p>
                      <p className="text-xs font-mono font-bold text-[#6D3FC8] mt-1">
                        Official Ref ID: {app.referenceNumber}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <span className={`text-xs font-mono px-3 py-1 rounded-full font-bold ${statusColor(app.status)}`}>
                      ● {app.status}
                    </span>
                    <span className="text-[11px] text-[#71697E] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Submitted: {app.submittedAt.split("T")[0]}
                    </span>
                  </div>
                </div>

                {/* What is happening block */}
                <div className="bg-[#F8F7FF] rounded-xl p-3 border border-[#EDE9FE] text-xs">
                  <p className="font-semibold text-[#1A1826] flex items-center gap-1.5 mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#6D3FC8]" />
                    Current Application Progress:
                  </p>
                  <p className="text-[#71697E]">{app.whatIsHappening}</p>
                </div>

                {/* Notification Banner */}
                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
                  <Bell className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Latest Citizen Notification:</span>
                    <span>{app.notification}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl border border-[#E4DFFA] p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6D3FC8] flex items-center justify-center mx-auto">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1A1826]">No Submitted Applications Yet</h3>
                <p className="text-xs text-[#71697E] mt-1 max-w-sm mx-auto">
                  You haven't submitted any scheme applications. Head to your Dashboard to launch our AI Agents and apply.
                </p>
              </div>
              <button
                onClick={() => navigate("/dashboard")}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6D3FC8] text-white rounded-xl text-xs font-semibold hover:bg-[#5a33a8] transition-colors shadow-sm"
              >
                Go to Dashboard & Apply <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
