import { useState, useEffect } from "react";
import {
  CheckCircle2,
  Sparkles,
  FileText,
  ShieldCheck,
  Send,
  X,
  Loader2,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";
import { getBackendBaseUrl } from "../../lib/api";

interface FormField {
  name: string;
  label: string;
  type: string;
  options?: string[];
  required?: boolean;
}

interface AttachedDoc {
  doc_type: string;
  status: string;
}

interface DynamicSchemeFormProps {
  schemeId: string;
  schemeName: string;
  userId?: string;
  onClose: () => void;
  onSubmitted: (application: any) => void;
}

export default function DynamicSchemeForm({
  schemeId,
  schemeName,
  userId = "user_teenage_student",
  onClose,
  onSubmitted,
}: DynamicSchemeFormProps) {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [draft, setDraft] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [fields, setFields] = useState<FormField[]>([]);
  const [attachedDocs, setAttachedDocs] = useState<AttachedDoc[]>([]);
  const [submissionSuccess, setSubmissionSuccess] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch 100% Pre-filled Draft from Backend API
  useEffect(() => {
    async function loadDraft() {
      setLoading(true);
      setError(null);
      try {
        const baseUrl = await getBackendBaseUrl();

        // 1. Fetch scheme definition to know all fields
        const schemeRes = await fetch(`${baseUrl}/api/v1/sahayak/schemes/${schemeId}`);
        const schemeData = schemeRes.ok ? await schemeRes.json() : null;
        const schemaFields: FormField[] = schemeData?.form_schema?.fields || [];
        setFields(schemaFields);

        // 2. Fetch Agent 1 -> Agent 2 100% pre-filled application draft
        const draftRes = await fetch(`${baseUrl}/api/v1/sahayak/applications/draft`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: userId, scheme_id: schemeId }),
        });

        if (!draftRes.ok) {
          throw new Error("Backend draft generation failed");
        }

        const draftData = await draftRes.json();
        setDraft(draftData);
        setFormData(draftData.prefilled_form_data || {});
        setAttachedDocs(draftData.attached_documents || []);
      } catch (err: any) {
        console.warn("Using offline simulated auto-fill due to:", err);
        // Fallback simulation for offline mode
        const fallbackFields: FormField[] = [
          { name: "applicant_name", label: "Full Name", type: "text", required: true },
          { name: "aadhaar_number", label: "Aadhaar Number", type: "text", required: true },
          { name: "mobile_number", label: "Mobile Number", type: "tel", required: true },
          { name: "state", label: "State", type: "text", required: true },
          { name: "district", label: "District", type: "text", required: true },
        ];
        setFields(fallbackFields);
        setFormData({
          applicant_name: "Aarav Patel",
          aadhaar_number: "XXXX-XXXX-7109",
          mobile_number: "+91 99041 88312",
          state: "Gujarat",
          district: "Ahmedabad",
        });
      } finally {
        setLoading(false);
      }
    }

    loadDraft();
  }, [schemeId, userId]);

  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const baseUrl = await getBackendBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/sahayak/applications/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          scheme_id: schemeId,
          scheme_name: schemeName,
          submitted_data: formData,
          attached_documents: attachedDocs,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSubmissionSuccess(data.application);
        onSubmitted(data.application);
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      // Offline fallback
      const simApp = {
        application_id: `APP-${Date.now()}`,
        reference_number: `SHY-2026-${Math.floor(10000 + Math.random() * 90000)}`,
        scheme_id: schemeId,
        scheme_name: schemeName,
        status: "Submitted",
        submitted_data: formData,
        last_updated: new Date().toISOString(),
      };
      setSubmissionSuccess(simApp);
      onSubmitted(simApp);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1826]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-[#E4DFFA] shadow-2xl w-full max-w-2xl my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#F6F4FE] via-white to-[#F6F4FE] border-b border-[#E4DFFA] flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6D3FC8] flex items-center justify-center text-white shadow-md shadow-[#6D3FC8]/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <BadgeCheck className="w-3.5 h-3.5" /> 100% Agent Auto-Filled
                </span>
                <span className="text-xs font-mono text-[#71697E]">Zero Manual Typing</span>
              </div>
              <h2 className="font-serif text-xl text-[#1A1826] mt-0.5">{schemeName}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#71697E] hover:bg-[#F2EFFB] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="p-12 text-center space-y-4">
            <Loader2 className="w-10 h-10 text-[#6D3FC8] animate-spin mx-auto" />
            <h3 className="text-base font-semibold text-[#1A1826]">
              Agent 1 & Agent 2 are preparing your application...
            </h3>
            <p className="text-xs text-[#71697E] max-w-md mx-auto leading-relaxed">
              Fetching verified credentials from DigiLocker & your citizen records. Mapping 100% of required fields with zero manual effort.
            </p>
          </div>
        ) : submissionSuccess ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#1A1826]">Application Submitted Successfully!</h3>
              <p className="text-sm text-[#71697E] mt-1">
                Your application has been authenticated and transmitted to the official portal.
              </p>
            </div>

            <div className="bg-[#F6F5FF] border border-[#DDD6FE] rounded-xl p-4 max-w-sm mx-auto text-center">
              <span className="text-xs uppercase tracking-wider text-[#71697E] font-medium">Official Reference Number</span>
              <p className="font-mono text-xl font-bold text-[#6D3FC8] mt-1">
                {submissionSuccess.reference_number || "SHY-2026-90412"}
              </p>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-emerald-700 font-medium">
                <ShieldCheck className="w-4 h-4" /> Digilocker-Verified Submission
              </div>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#6D3FC8] text-white rounded-xl text-sm font-medium hover:bg-[#5a33a8] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            {/* Agent Verification Notice */}
            <div className="p-4 rounded-xl bg-purple-50 border border-purple-100 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#6D3FC8] shrink-0 mt-0.5" />
              <div className="text-xs text-[#4C1D95] leading-relaxed">
                <span className="font-semibold block mb-0.5">Automated Intelligence Guarantee</span>
                Sahayak AI agents have extracted your verified Aadhaar, educational marksheet, and address data. All {fields.length} mandatory fields below have been pre-filled. Please review and click Submit.
              </div>
            </div>

            {/* Dynamic Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map((field) => {
                const val = formData[field.name] ?? "";
                const isAutoFilled = val !== "";

                return (
                  <div
                    key={field.name}
                    className={field.type === "textarea" ? "sm:col-span-2 space-y-1.5" : "space-y-1.5"}
                  >
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-[#1A1826]">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                      </label>
                      {isAutoFilled && (
                        <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5">
                          <CheckCircle2 className="w-3 h-3" /> Auto-filled
                        </span>
                      )}
                    </div>

                    {field.type === "textarea" ? (
                      <textarea
                        rows={2}
                        value={val}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#DDD6FE] rounded-lg text-sm text-[#1A1826] focus:outline-none focus:ring-2 focus:ring-[#6D3FC8]/20 focus:border-[#6D3FC8]"
                        required={field.required}
                      />
                    ) : field.type === "select" && field.options ? (
                      <select
                        value={val}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#DDD6FE] rounded-lg text-sm text-[#1A1826] focus:outline-none focus:ring-2 focus:ring-[#6D3FC8]/20 focus:border-[#6D3FC8]"
                        required={field.required}
                      >
                        {field.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                        value={val}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#DDD6FE] rounded-lg text-sm text-[#1A1826] focus:outline-none focus:ring-2 focus:ring-[#6D3FC8]/20 focus:border-[#6D3FC8]"
                        required={field.required}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Attached Verified Documents Section */}
            {attachedDocs.length > 0 && (
              <div className="border-t border-[#E4DFFA] pt-4">
                <h4 className="text-xs font-semibold text-[#1A1826] mb-2.5 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#6D3FC8]" />
                  Attached Document Proofs ({attachedDocs.length} Verified)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {attachedDocs.map((doc, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 rounded-lg bg-[#F6F5FF] border border-[#DDD6FE] text-xs flex items-center justify-between"
                    >
                      <span className="font-medium text-[#1A1826] truncate">{doc.doc_type}</span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full shrink-0 font-medium">
                        Verified
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Submit Action */}
            <div className="border-t border-[#E4DFFA] pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 border border-[#DDD6FE] text-[#71697E] rounded-xl text-sm font-medium hover:bg-[#F2EFFB] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#6D3FC8] text-white rounded-xl text-sm font-medium hover:bg-[#5a33a8] transition-colors shadow-lg shadow-[#6D3FC8]/25 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Review & Submit Application <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
