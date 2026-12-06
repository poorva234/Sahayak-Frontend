// Sahayak Frontend API Service Layer
// Automatically probes backend on port 8000 (default) and port 8003

import {
  mockSchemes,
  mockProfile,
  mockDocuments,
  mockApplications,
  mockNotifications,
} from "./mockData";
import type { Scheme } from "../types/scheme";
import type { CitizenProfile } from "../types/citizen";
import type { CitizenDocument } from "../types/document";
import type { Application } from "../types/application";
import type { Notification } from "../types/notification";

let cachedBackendUrl: string | null = null;
let lastDetectedPort: number = 8000;

export async function getBackendBaseUrl(): Promise<string> {
  if (cachedBackendUrl) return cachedBackendUrl;

  const candidatePorts = [8000, 8003, 8080];
  for (const port of candidatePorts) {
    try {
      const res = await fetch(`http://localhost:${port}/api/v1/sahayak/schemes`, {
        method: "GET",
        signal: AbortSignal.timeout(1500),
      });
      if (res.ok) {
        cachedBackendUrl = `http://localhost:${port}`;
        lastDetectedPort = port;
        console.log(`[Sahayak API] Connected to live backend at ${cachedBackendUrl} (port ${port})`);
        return cachedBackendUrl;
      }
    } catch {
      // Continue probing next port
    }
  }

  // Fallback
  cachedBackendUrl = "http://localhost:8000";
  lastDetectedPort = 8000;
  return cachedBackendUrl;
}

export async function checkBackendConnection(): Promise<{ connected: boolean; url: string; port: number }> {
  const candidatePorts = [8000, 8003, 8080];
  for (const port of candidatePorts) {
    try {
      const res = await fetch(`http://localhost:${port}/api/v1/sahayak/schemes`, {
        method: "GET",
        signal: AbortSignal.timeout(1000),
      });
      if (res.ok) {
        cachedBackendUrl = `http://localhost:${port}`;
        lastDetectedPort = port;
        return { connected: true, url: cachedBackendUrl, port };
      }
    } catch {
      // Continue probing
    }
  }
  return { connected: false, url: "http://localhost:8000", port: lastDetectedPort };
}

export function resetBackendCache() {
  cachedBackendUrl = null;
}

// ── Active User State Management ────────────────────────────────

export interface ActiveUser {
  id: string;
  name: string;
  role: string;
  avatar: string;
  state: string;
  district: string;
  category: string;
  occupation: string;
}

export const PRESET_USERS: ActiveUser[] = [
  {
    id: "user_teenage_student",
    name: "Aarav Patel",
    role: "Student (18+ College Citizen)",
    avatar: "🎓",
    state: "Gujarat",
    district: "Ahmedabad",
    category: "SC",
    occupation: "Undergraduate B.Tech Student",
  },
  {
    id: "user_male_farmer",
    name: "Ramesh Kumar",
    role: "Farmer / Landholder",
    avatar: "🌾",
    state: "Uttar Pradesh",
    district: "Varanasi",
    category: "OBC",
    occupation: "Farmer / Agriculture",
  },
  {
    id: "user_female_artisan",
    name: "Sunita Sharma",
    role: "Artisan / Weaver",
    avatar: "🧵",
    state: "Rajasthan",
    district: "Jaipur",
    category: "EWS",
    occupation: "Self-Employed Weaver",
  },
];

export function getActiveUser(): ActiveUser {
  try {
    const saved = localStorage.getItem("sahayak_active_user");
    if (saved) return JSON.parse(saved);
  } catch {}
  return PRESET_USERS[0]; // Default: Aarav Patel (Student 18+)
}

export function setActiveUser(user: ActiveUser) {
  localStorage.setItem("sahayak_active_user", JSON.stringify(user));
}

// ── Application & Scheme API Calls ──────────────────────────────

export async function generateApplicationDraft(userId: string, schemeId: string) {
  const baseUrl = await getBackendBaseUrl();
  const res = await fetch(`${baseUrl}/api/v1/sahayak/applications/draft`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, scheme_id: schemeId }),
  });
  if (!res.ok) {
    throw new Error(`Draft generation failed on ${baseUrl}`);
  }
  return await res.json();
}

export async function submitSchemeApplication(payload: {
  userId: string;
  schemeId: string;
  schemeName: string;
  submittedData: Record<string, any>;
  attachedDocs?: any[];
}) {
  const baseUrl = await getBackendBaseUrl();
  const res = await fetch(`${baseUrl}/api/v1/sahayak/applications/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: payload.userId,
      scheme_id: payload.schemeId,
      scheme_name: payload.schemeName,
      submitted_data: payload.submittedData,
      attached_documents: payload.attachedDocs || [],
    }),
  });
  if (!res.ok) {
    throw new Error(`Application submission failed on ${baseUrl}`);
  }
  return await res.json();
}

export async function fetchLiveUserApplications(userId: string): Promise<Application[]> {
  try {
    const baseUrl = await getBackendBaseUrl();
    const res = await fetch(`${baseUrl}/api/v1/sahayak/applications/user/${userId}`);
    if (res.ok) {
      const liveApps = await res.json();
      if (Array.isArray(liveApps) && liveApps.length > 0) {
        return liveApps.map((a: any) => ({
          id: a.application_id,
          schemeId: a.scheme_id,
          schemeName: a.scheme_name,
          department: "Government Portal",
          referenceNumber: a.reference_number,
          lastUpdated: a.last_updated || new Date().toISOString(),
          status: a.status || "Submitted",
          timeline: (a.timeline || []).map((t: any) => ({
            date: t.date ? t.date.split("T")[0] : "—",
            label: t.title,
            description: t.note,
            done: t.done,
            active: t.active,
          })),
          attachedDocuments: a.attached_documents || [],
        }));
      }
    }
  } catch (err) {
    console.warn("Could not fetch live applications:", err);
  }
  return mockApplications;
}

export async function fetchSchemes(): Promise<Scheme[]> {
  return mockSchemes;
}

export async function fetchSchemeById(id: string): Promise<Scheme | undefined> {
  return mockSchemes.find((s) => s.id === id);
}

export async function fetchProfile(): Promise<CitizenProfile> {
  const active = getActiveUser();
  return {
    ...mockProfile,
    id: active.id,
    name: active.name,
    occupation: active.occupation,
    state: active.state,
    district: active.district,
    category: active.category as any,
  };
}

export async function updateProfile(data: Partial<CitizenProfile>): Promise<CitizenProfile> {
  return { ...mockProfile, ...data };
}

export async function fetchDocuments(): Promise<CitizenDocument[]> {
  return mockDocuments;
}

export async function uploadDocument(file: File, type: string): Promise<CitizenDocument> {
  return {
    id: `doc-${Date.now()}`,
    name: file.name,
    type: type as CitizenDocument["type"],
    uploadDate: new Date().toISOString().split("T")[0],
    status: "Verified",
    fileSize: `${(file.size / 1024).toFixed(0)} KB`,
    fileType: file.name.endsWith(".pdf") ? "PDF" : "JPG",
  };
}

export async function fetchApplications(): Promise<Application[]> {
  const user = getActiveUser();
  return await fetchLiveUserApplications(user.id);
}

export async function fetchApplicationById(id: string): Promise<Application | undefined> {
  const apps = await fetchApplications();
  return apps.find((a) => a.id === id);
}

export async function fetchNotifications(): Promise<Notification[]> {
  return mockNotifications;
}
