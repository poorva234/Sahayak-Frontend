import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Search,
  FileUp,
  ClipboardList,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Upload,
  Clock,
  ExternalLink,
  RefreshCw,
  Server,
  FileText
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import AgentProcessingModal from "../components/agents/AgentProcessingModal";
import ApplicationPendingNotification from "../components/notifications/ApplicationPendingNotification";
import Progress from "../components/ui/Progress";
import {
  getActiveUser,
  PRESET_USERS,
  setActiveUser,
  checkBackendConnection,
  getBackendBaseUrl,
  fetchLiveUserApplications,
} from "../lib/api";
import { statusColor } from "../lib/utils";

interface TargetScheme {
  id: string;
  name: string;
  category: string;
  department: string;
  description: string;
  benefit: string;
  requiredDocuments: {
    doc_type: string;
    mandatory: boolean;
    digilocker_fetchable: boolean;
  }[];
}

const THREE_FLAGSHIP_SCHEMES: TargetScheme[] = [
  {
    id: "nvsp-voter-id",
    name: "NVSP Form 6 – New Voter ID Card Registration",
    category: "Civic & Identity",
    department: "Election Commission of India (ECI)",
    description: "Official constitutional identity & voting rights registration with digital e-EPIC and physical Voter ID.",
    benefit: "Official Voter ID + Right to Vote in all Indian elections",
    requiredDocuments: [
      { doc_type: "Aadhaar Card", mandatory: true, digilocker_fetchable: true },
      { doc_type: "10th Board Marksheet (Age Proof)", mandatory: true, digilocker_fetchable: true },
    ],
  },
  {
    id: "nsp-scholarship",
    name: "National Scholarship Portal – Higher Technical Education",
    category: "Education",
    department: "Ministry of Education / Social Justice",
    description: "Direct financial grant for college, diploma, and B.Tech engineering students from SC/ST/OBC families.",
    benefit: "100% Tuition Waiver + Rs. 50,000/year annual maintenance allowance",
    requiredDocuments: [
      { doc_type: "Aadhaar Card", mandatory: true, digilocker_fetchable: true },
      { doc_type: "12th Board Marksheet", mandatory: true, digilocker_fetchable: true },
      { doc_type: "College Enrollment ID", mandatory: true, digilocker_fetchable: true },
      { doc_type: "Caste Certificate", mandatory: true, digilocker_fetchable: true },
    ],
  },
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    category: "Agriculture & MSME",
    department: "Ministry of Agriculture & Farmers Welfare",
    description: "Income support and direct benefit transfer (DBT) deposited straight to Aadhaar-linked bank accounts.",
    benefit: "Rs. 6,000 Direct Bank Transfer per year + Priority Kisan Credit Card",
    requiredDocuments: [
      { doc_type: "Aadhaar Card", mandatory: true, digilocker_fetchable: true },
      { doc_type: "Land Record (7/12 Khasra Khatoni)", mandatory: true, digilocker_fetchable: true },
      { doc_type: "Bank Passbook", mandatory: true, digilocker_fetchable: false },
    ],
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const activeUser = getActiveUser();

  // Backend connection state
  const [backendState, setBackendState] = useState<{ connected: boolean; url: string; port: number }>({
    connected: true,
    url: "http://localhost:8000",
    port: 8000,
  });
  const [checkingBackend, setCheckingBackend] = useState<boolean>(false);

  // Document attachments state per scheme
  const [schemeDocuments, setSchemeDocuments] = useState<Record<string, { doc_type: string; status: string; fileName?: string }[]>>({
    "nvsp-voter-id": [
      { doc_type: "Aadhaar Card", status: "Verified (DigiLocker)", fileName: "aadhaar_card_aarav.pdf" },
      { doc_type: "10th Board Marksheet (Age Proof)", status: "Verified (DigiLocker)", fileName: "10th_marksheet_cbse.pdf" },
    ],
    "nsp-scholarship": [
      { doc_type: "Aadhaar Card", status: "Verified (DigiLocker)", fileName: "aadhaar_card_aarav.pdf" },
      { doc_type: "12th Board Marksheet", status: "Verified (DigiLocker)", fileName: "12th_science_marksheet.pdf" },
      { doc_type: "College Enrollment ID", status: "Verified", fileName: "college_id_card.pdf" },
      { doc_type: "Caste Certificate", status: "Verified (Govt)", fileName: "sc_caste_cert.pdf" },
    ],
    "pm-kisan": [
      { doc_type: "Aadhaar Card", status: "Verified (DigiLocker)", fileName: "aadhaar_card.pdf" },
      { doc_type: "Land Record (7/12 Khasra Khatoni)", status: "Verified (State Portal)", fileName: "land_record_712.pdf" },
      { doc_type: "Bank Passbook", status: "Verified (NPCI)", fileName: "sbi_passbook.pdf" },
    ],
  });

  // Modal & Notification states
  const [activeModalScheme, setActiveModalScheme] = useState<TargetScheme | null>(null);
  const [pendingNotification, setPendingNotification] = useState<{
    schemeName: string;
    referenceNumber: string;
  } | null>(null);

  // Applications list
  const [applications, setApplications] = useState<any[]>([]);

  // Check Backend Status
  const testBackend = async () => {
    setCheckingBackend(true);
    const status = await checkBackendConnection();
    setBackendState(status);
    setCheckingBackend(false);
  };

  useEffect(() => {
    testBackend();
    loadLiveApps();
  }, [activeUser.id]);

  const loadLiveApps = async () => {
    try {
      const apps = await fetchLiveUserApplications(activeUser.id);
      setApplications(apps);
    } catch {
      // ignore
    }
  };

  // Upload handler for adding documents
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const handleFileUpload = (schemeId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newDoc = {
      doc_type: file.name.replace(/\.[^/.]+$/, ""),
      status: "Uploaded & Verified",
      fileName: file.name,
    };

    setSchemeDocuments((prev) => ({
      ...prev,
      [schemeId]: [...(prev[schemeId] || []), newDoc],
    }));
  };

  const handleApplicationCompleted = (app: any) => {
    setActiveModalScheme(null);
    setPendingNotification({
      schemeName: app.scheme_name,
      referenceNumber: app.reference_number,
    });
    loadLiveApps();
  };

  return (
    <DashboardLayout>
      {/* Floating Application Pending Notification */}
      {pendingNotification && (
        <ApplicationPendingNotification
          schemeName={pendingNotification.schemeName}
          referenceNumber={pendingNotification.referenceNumber}
          onDismiss={() => setPendingNotification(null)}
        />
      )}

      {/* Agent Execution HUD Modal */}
      {activeModalScheme && (
        <AgentProcessingModal
          isOpen={true}
          onClose={() => setActiveModalScheme(null)}
          schemeId={activeModalScheme.id}
          schemeName={activeModalScheme.name}
          department={activeModalScheme.department}
          userId={activeUser.id}
          attachedDocs={schemeDocuments[activeModalScheme.id] || []}
          onApplicationSubmitted={handleApplicationCompleted}
        />
      )}

      <div className="p-6 max-w-6xl mx-auto space-y-8">
        {/* Header Banner & Backend Status */}
        <div className="bg-white rounded-2xl border border-[#E4DFFA] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{activeUser.avatar}</span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1826]">
                Welcome back, {activeUser.name}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#71697E]">
              Active Persona: <strong className="text-[#6D3FC8]">{activeUser.role}</strong> · State:{" "}
              <strong>{activeUser.state}</strong> ({activeUser.district}) · Category: <strong>{activeUser.category}</strong>
            </p>
          </div>
        </div>

        {/* ── FLAGSHIP SCHEME APPLICATION WORKSPACE (WHERE TO RUN AGENTS) ── */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-xs font-bold text-[#6D3FC8] mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Direct AI Multi-Agent Application Workspace
              </div>
              <h2 className="font-serif text-xl sm:text-2xl text-[#1A1826] font-bold">
                Apply For Government Schemes
              </h2>
              <p className="text-xs text-[#71697E]">
                Select a scheme below, verify or upload your documents, and launch our multi-agent swarm to auto-fill and submit.
              </p>
            </div>
          </div>

          {/* The 3 Priority Flagship Schemes */}
          <div className="grid md:grid-cols-3 gap-5">
            {THREE_FLAGSHIP_SCHEMES.map((scheme) => {
              const currentDocs = schemeDocuments[scheme.id] || [];
              return (
                <div
                  key={scheme.id}
                  className="bg-white rounded-2xl border-2 border-[#E4DFFA] hover:border-[#6D3FC8] transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between p-5 relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#EDE9FE] text-[#6D3FC8] uppercase tracking-wider">
                        {scheme.category}
                      </span>
                      <span className="text-[10px] font-mono font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        100% Eligible
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#1A1826] leading-tight">
                        {scheme.name}
                      </h3>
                      <p className="text-[11px] text-[#71697E] mt-0.5">{scheme.department}</p>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed">{scheme.description}</p>

                    <div className="p-2.5 bg-[#F8F7FF] rounded-xl border border-[#EDE9FE] text-xs text-[#6D3FC8] font-medium">
                      🎁 <strong>Benefit:</strong> {scheme.benefit}
                    </div>

                    {/* Required Documents Section */}
                    <div className="space-y-2 pt-2 border-t border-[#F2EFFB]">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-bold text-[#1A1826] uppercase tracking-wider flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#6D3FC8]" />
                          Required Documents ({currentDocs.length})
                        </label>
                        {/* Hidden file input */}
                        <input
                          type="file"
                          ref={(el) => {
                            fileInputRefs.current[scheme.id] = el;
                          }}
                          className="hidden"
                          onChange={(e) => handleFileUpload(scheme.id, e)}
                        />
                        <button
                          onClick={() => fileInputRefs.current[scheme.id]?.click()}
                          className="text-[11px] font-semibold text-[#6D3FC8] hover:text-[#5a33a8] flex items-center gap-1 hover:underline"
                        >
                          <Upload className="w-3 h-3" /> Upload Extra
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {currentDocs.map((doc, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-2 rounded-lg bg-emerald-50/60 border border-emerald-200 text-xs"
                          >
                            <span className="font-medium text-emerald-950 truncate max-w-[170px]">
                              {doc.doc_type}
                            </span>
                            <span className="text-[10px] font-semibold text-emerald-700 bg-white px-1.5 py-0.5 rounded shadow-2xs">
                              {doc.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Apply with AI Agent CTA */}
                  <div className="pt-5 mt-4 border-t border-[#F2EFFB]">
                    <button
                      onClick={() => setActiveModalScheme(scheme)}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#6D3FC8] to-[#8B5CF6] hover:from-[#5a33a8] hover:to-[#7C3AED] text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-[#6D3FC8]/25 hover:shadow-lg transition-all"
                    >
                      <Sparkles className="w-4 h-4 text-yellow-300" />
                      Run AI Agents & Apply
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RECENT APPLICATIONS TABLE / STATUS ── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#1A1826] flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-[#6D3FC8]" />
              My Submitted Applications (Live Backend Data)
            </h2>
            <button
              onClick={() => navigate("/applications")}
              className="text-xs text-[#6D3FC8] hover:underline font-medium"
            >
              View Full History →
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#E4DFFA] divide-y divide-[#F2EFFB] overflow-hidden shadow-xs">
            {applications.length > 0 ? (
              applications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 hover:bg-[#F6F5FF] transition-colors gap-3 cursor-pointer"
                  onClick={() => navigate("/applications")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center text-[#6D3FC8] shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1A1826]">{app.schemeName}</p>
                      <p className="text-xs text-[#71697E] font-mono">
                        Ref: <strong className="text-[#6D3FC8]">{app.referenceNumber}</strong> · Updated{" "}
                        {app.lastUpdated ? app.lastUpdated.split("T")[0] : "Today"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span
                      className={`text-xs font-mono px-3 py-1 rounded-full font-semibold ${statusColor(
                        app.status
                      )}`}
                    >
                      ● {app.status}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-[#71697E]">
                No applications submitted yet. Click <strong>"Run AI Agents & Apply"</strong> above to test!
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
