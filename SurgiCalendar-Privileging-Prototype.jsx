import { useState, useEffect, useMemo } from "react";
import {
  ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Calendar, Clock, User, Users, Bell, Settings,
  LogOut, Search, Plus, MoreVertical, AlertCircle,
  Building2, Mail, Home, TrendingUp, MapPin, Phone,
  X, ArrowRight, ArrowLeft, FileText, BarChart3,
  Shield, ShieldCheck, ShieldAlert, Zap, CheckCircle,
  XCircle, Upload, Download, Eye, Lock, Unlock,
  Globe, Award, Briefcase, Activity, Timer,
  ClipboardCheck, ClipboardList, Send, RefreshCw,
  Star, StarOff, Filter, ExternalLink, PenTool,
  AlertTriangle, Info, Hash, Fingerprint,
} from "lucide-react";

// =============================================================================
// COLORS — Teal/Cyan accent matching SurgiCalendar production
// =============================================================================

const colors = {
  // Primary teal accent (matches production app)
  primary: "#0891B2",
  primaryDark: "#0E7490",
  primaryLight: "#22D3EE",
  primaryBg: "#ECFEFF",

  // Sidebar dark navy
  sidebarBg: "#0F2A3C",
  sidebarHover: "#163B52",
  sidebarActive: "rgba(8, 145, 178, 0.2)",
  sidebarBorder: "#1A3A4F",

  // Status colors
  success: "#059669",
  successBg: "#ECFDF5",
  warning: "#D97706",
  warningBg: "#FFFBEB",
  danger: "#DC2626",
  dangerBg: "#FEF2F2",
  purple: "#7C3AED",
  purpleBg: "#F5F3FF",

  // KPI cream background (matches dashboard cards)
  kpiBg: "#FFF8E7",

  // Neutrals
  slate50: "#F8FAFC",
  slate100: "#F1F5F9",
  slate200: "#E2E8F0",
  slate300: "#CBD5E1",
  slate400: "#94A3B8",
  slate500: "#64748B",
  slate600: "#475569",
  slate700: "#334155",
  slate800: "#1E293B",
  slate900: "#0F172A",

  // Page
  pageBg: "#F0F4F8",
  cardBg: "#FFFFFF",
};

const privilegeStatusColors = {
  Privileged: { bg: colors.successBg, text: colors.success, label: "Privileged", icon: "check" },
  TempAvailable: { bg: colors.warningBg, text: colors.warning, label: "Temp Available (24hr)", icon: "bolt" },
  Pending: { bg: colors.primaryBg, text: colors.primary, label: "Pending Review", icon: "clock" },
  Submitted: { bg: colors.purpleBg, text: colors.purple, label: "Submitted", icon: "send" },
  Expired: { bg: colors.dangerBg, text: colors.danger, label: "Expired", icon: "alert" },
  Denied: { bg: "#F3F4F6", text: "#6B7280", label: "Denied", icon: "x" },
  ActionRequired: { bg: "#FEF3C7", text: "#92400E", label: "Action Required", icon: "alert" },
};

// =============================================================================
// MOCK DATA
// =============================================================================

const currentProvider = {
  providerId: 101,
  firstName: "Ikemefuna",
  lastName: "Onyekwelu",
  credential: "MD",
  specialty: "Orthopaedic Surgery",
  npi: "1234567890",
  deaNumber: "AO1234567",
  stateLicense: "MD-2024-88912",
  stateLicenseExpiry: "12/15/2027",
  boardCertification: "American Board of Orthopaedic Surgery",
  boardCertExpiry: "06/30/2028",
  coiCarrier: "MedPro Group",
  coiPolicyNumber: "MPG-2026-445512",
  coiExpiry: "04/18/2026",
  coiCoverageAmount: "$1M / $3M",
  email: "i.onyekwelu@surgicalpractice.com",
  phone: "(404) 555-0192",
  practiceGroup: "Atlanta Orthopaedic Partners",
  clinicName: "Atlanta Orthopaedic Partners",
  privilegedFacilities: [1, 2, 5],
  pendingPrivileges: [3],
};

const marketplaceBlocks = [
  { blockId: "BLK-001", facilityId: 1, facilityName: "Peachtree Surgical Center", facilityType: "Ambulatory Surgical Center", facilityCity: "Atlanta", facilityState: "GA", orRoom: "OR 02", date: "04/20/2026", startTime: "07:30 AM", endTime: "11:30 AM", duration: 240, specialties: ["Orthopaedic Surgery", "Sports Medicine"], equipmentAvailable: ["C-Arm", "Arthroscopy Tower"], privilegeStatus: "Privileged", blockType: "Open", operatingDays: "Mon - Fri", phone: "(404) 555-0100", email: "scheduling@peachtreesurgical.com" },
  { blockId: "BLK-002", facilityId: 3, facilityName: "Saint Jude Medical Center", facilityType: "Hospital", facilityCity: "Sandy Springs", facilityState: "GA", orRoom: "OR 05", date: "04/21/2026", startTime: "08:00 AM", endTime: "12:00 PM", duration: 240, specialties: ["Orthopaedic Surgery", "General Surgery"], equipmentAvailable: ["C-Arm", "Robot (Mako)"], privilegeStatus: "TempAvailable", blockType: "Open", operatingDays: "Mon - Fri", phone: "(770) 555-0300", email: "mso@saintjudemc.org" },
  { blockId: "BLK-003", facilityId: 4, facilityName: "Northside Ambulatory Surgery", facilityType: "Ambulatory Surgical Center", facilityCity: "Roswell", facilityState: "GA", orRoom: "OR 01", date: "04/22/2026", startTime: "10:00 AM", endTime: "02:00 PM", duration: 240, specialties: ["Orthopaedic Surgery", "Spine"], equipmentAvailable: ["C-Arm", "Fluoroscopy"], privilegeStatus: "TempAvailable", blockType: "Open", operatingDays: "Mon - Sat", phone: "(770) 555-0400", email: "or@northside.com" },
  { blockId: "BLK-004", facilityId: 2, facilityName: "Emory Midtown Surgical Pavilion", facilityType: "Hospital", facilityCity: "Atlanta", facilityState: "GA", orRoom: "OR 03", date: "04/23/2026", startTime: "07:00 AM", endTime: "11:00 AM", duration: 240, specialties: ["Orthopaedic Surgery", "Joint Replacement"], equipmentAvailable: ["Robot (Mako)", "Navigation System"], privilegeStatus: "Privileged", blockType: "Open", operatingDays: "Mon - Fri", phone: "(404) 555-0200", email: "surgical@emory.edu" },
  { blockId: "BLK-005", facilityId: 5, facilityName: "WellStar Kennestone Surgery Center", facilityType: "Ambulatory Surgical Center", facilityCity: "Marietta", facilityState: "GA", orRoom: "OR 04", date: "04/24/2026", startTime: "08:00 AM", endTime: "01:00 PM", duration: 300, specialties: ["Orthopaedic Surgery", "Trauma"], equipmentAvailable: ["C-Arm", "External Fixation Sets"], privilegeStatus: "Privileged", blockType: "Open", operatingDays: "Mon - Fri", phone: "(770) 555-0500", email: "surgery@wellstar.org" },
  { blockId: "BLK-006", facilityId: 6, facilityName: "Piedmont Atlanta Outpatient Center", facilityType: "Outpatient", facilityCity: "Buckhead", facilityState: "GA", orRoom: "OR 02", date: "04/25/2026", startTime: "09:00 AM", endTime: "01:00 PM", duration: 240, specialties: ["General Surgery", "Orthopaedic Surgery"], equipmentAvailable: ["C-Arm"], privilegeStatus: "TempAvailable", blockType: "Released", operatingDays: "Mon - Thu", phone: "(404) 555-0600", email: "outpatient@piedmont.org" },
];

const facilities = [
  { id: 1, name: "Peachtree Surgical Center", city: "Atlanta", state: "GA", type: "ASC" },
  { id: 2, name: "Emory Midtown Surgical Pavilion", city: "Atlanta", state: "GA", type: "Hospital" },
  { id: 3, name: "Saint Jude Medical Center", city: "Sandy Springs", state: "GA", type: "Hospital" },
  { id: 4, name: "Northside Ambulatory Surgery", city: "Roswell", state: "GA", type: "ASC" },
  { id: 5, name: "WellStar Kennestone Surgery Center", city: "Marietta", state: "GA", type: "ASC" },
  { id: 6, name: "Piedmont Atlanta Outpatient Center", city: "Buckhead", state: "GA", type: "Outpatient" },
];

const facilityRequirements = {
  3: {
    facilityName: "Saint Jude Medical Center",
    requiredDocs: [
      { id: "npi", label: "NPI Verification", required: true },
      { id: "board_cert", label: "Board Certification", required: true },
      { id: "state_license", label: "State Medical License", required: true },
      { id: "dea", label: "DEA Registration", required: true },
      { id: "coi", label: "Certificate of Insurance", required: true, minCoverage: "$1M / $3M" },
      { id: "tb_test", label: "TB Test (within 12 months)", required: true },
      { id: "flu_vaccine", label: "Flu Vaccination Record", required: false },
      { id: "privileges_letter", label: "Letter of Good Standing", required: true },
      { id: "case_log", label: "Procedure Case Log (24 mo)", required: true },
    ],
    scopeOfPractice: "Orthopaedic procedures including arthroscopy, joint replacement, fracture fixation, and sports medicine procedures.",
    tempPrivilegeDuration: "24 hours",
    approvalAuthority: "Medical Staff Office — Linda Patel, MSO Director",
  },
  4: {
    facilityName: "Northside Ambulatory Surgery",
    requiredDocs: [
      { id: "npi", label: "NPI Verification", required: true },
      { id: "board_cert", label: "Board Certification", required: true },
      { id: "state_license", label: "State Medical License", required: true },
      { id: "dea", label: "DEA Registration", required: true },
      { id: "coi", label: "Certificate of Insurance", required: true },
      { id: "case_log", label: "Procedure Case Log (24 mo)", required: true },
    ],
    scopeOfPractice: "Spine and orthopaedic procedures including decompression, fusion, and minimally invasive techniques.",
    tempPrivilegeDuration: "24 hours",
    approvalAuthority: "Medical Staff Office — David Kim, MSO Director",
  },
  6: {
    facilityName: "Piedmont Atlanta Outpatient Center",
    requiredDocs: [
      { id: "npi", label: "NPI Verification", required: true },
      { id: "board_cert", label: "Board Certification", required: true },
      { id: "state_license", label: "State Medical License", required: true },
      { id: "dea", label: "DEA Registration", required: false },
      { id: "coi", label: "Certificate of Insurance", required: true },
    ],
    scopeOfPractice: "General orthopaedic and outpatient surgical procedures.",
    tempPrivilegeDuration: "24 hours",
    approvalAuthority: "Medical Staff Office — Robert Garcia, MSO Director",
  },
};

const privilegeRequests = [
  { requestId: "PR-001", providerId: 101, facilityId: 3, facilityName: "Saint Jude Medical Center", blockId: "BLK-002", status: "Submitted", submittedAt: "2026-04-16T14:30:00", expiresAt: "2026-04-17T14:30:00", credentialsSynced: true, documentsComplete: false, missingDocs: ["coi"], npdbVerified: true, eSigned: true, facilityResponse: null, notes: "COI expires 04/18 — renewal uploaded, pending verification." },
];

const msoQueue = [
  { requestId: "PR-001", providerId: 101, providerName: "Ikemefuna Onyekwelu, MD", specialty: "Orthopaedic Surgery", npi: "1234567890", requestType: "Temporary (24hr)", submittedAt: "2026-04-16T14:30:00", expiresAt: "2026-04-17T14:30:00", urgency: "High", blockDate: "04/21/2026", blockTime: "08:00 AM - 12:00 PM", orRoom: "OR 05", credentialsScore: 8, credentialsTotal: 9, npdbClear: true, coiCurrent: false, coiNote: "Expires 04/18 — renewal uploaded, pending verification", boardCertCurrent: true, licenseCurrent: true, status: "Pending Review" },
  { requestId: "PR-002", providerId: 205, providerName: "Sarah Mitchell, DO", specialty: "General Surgery", requestType: "Temporary (24hr)", submittedAt: "2026-04-16T10:15:00", expiresAt: "2026-04-17T10:15:00", urgency: "Standard", blockDate: "04/22/2026", blockTime: "10:00 AM - 02:00 PM", orRoom: "OR 03", credentialsScore: 9, credentialsTotal: 9, npdbClear: true, coiCurrent: true, coiNote: null, boardCertCurrent: true, licenseCurrent: true, status: "Pending Review" },
  { requestId: "PR-003", providerId: 312, providerName: "James Whitfield, MD", specialty: "Spine Surgery", requestType: "Temporary (24hr)", submittedAt: "2026-04-15T16:00:00", expiresAt: "2026-04-16T16:00:00", urgency: "High", blockDate: "04/19/2026", blockTime: "07:00 AM - 11:00 AM", orRoom: "OR 01", credentialsScore: 7, credentialsTotal: 9, npdbClear: true, coiCurrent: true, coiNote: null, boardCertCurrent: true, licenseCurrent: true, status: "Approved" },
];

// =============================================================================
// HELPERS
// =============================================================================

function formatTimeRemaining(expiresAt) {
  const now = new Date();
  const exp = new Date(expiresAt);
  const diff = exp - now;
  if (diff <= 0) return "Expired";
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const p = dateStr.split("/");
  if (p.length === 3) {
    const mo = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${mo[parseInt(p[0]) - 1]} ${parseInt(p[1])}, ${p[2]}`;
  }
  return dateStr;
}

function formatDateTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const mo = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
  return `${mo[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} at ${h % 12 || 12}:${m} ${h >= 12 ? "PM" : "AM"}`;
}

function daysUntilExpiry(dateStr) {
  if (!dateStr) return Infinity;
  const p = dateStr.split("/");
  const exp = new Date(parseInt(p[2]), parseInt(p[0]) - 1, parseInt(p[1]));
  const today = new Date(); today.setHours(0,0,0,0);
  return Math.ceil((exp - today) / 86400000);
}

function getInitials(name) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

// =============================================================================
// SHARED COMPONENTS
// =============================================================================

function Card({ children, style = {}, onClick }) {
  return <div onClick={onClick} style={{ backgroundColor: colors.cardBg, borderRadius: 12, border: `1px solid ${colors.slate200}`, ...style }}>{children}</div>;
}

function SectionHeader({ title, subtitle, actions }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: colors.slate900, margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 14, color: colors.slate500, margin: "4px 0 0 0" }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: "flex", gap: 8, alignItems: "center" }}>{actions}</div>}
    </div>
  );
}

function TabBar({ tabs, active, onTabChange }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${colors.slate200}`, marginBottom: 24 }}>
      {tabs.map(tab => (
        <button key={tab} onClick={() => onTabChange(tab)} style={{ padding: "12px 24px", fontSize: 14, fontWeight: active === tab ? 600 : 400, color: active === tab ? colors.primary : colors.slate500, backgroundColor: "transparent", border: "none", borderBottom: active === tab ? `2px solid ${colors.primary}` : "2px solid transparent", marginBottom: -1, cursor: "pointer" }}>{tab}</button>
      ))}
    </div>
  );
}

function StatusBadge({ status, size = "default" }) {
  const c = privilegeStatusColors[status] || { bg: colors.slate100, text: colors.slate600, label: status, icon: null };
  const sm = size === "small";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: sm ? "2px 8px" : "4px 12px", borderRadius: 20, fontSize: sm ? 11 : 12, fontWeight: 600, backgroundColor: c.bg, color: c.text }}>
      {c.icon === "check" && <CheckCircle size={sm ? 10 : 12} />}
      {c.icon === "bolt" && <Zap size={sm ? 10 : 12} />}
      {c.icon === "clock" && <Clock size={sm ? 10 : 12} />}
      {c.icon === "send" && <Send size={sm ? 10 : 12} />}
      {c.icon === "alert" && <AlertTriangle size={sm ? 10 : 12} />}
      {c.icon === "x" && <XCircle size={sm ? 10 : 12} />}
      {c.label}
    </span>
  );
}

function KPICard({ label, value, change, trend = "up" }) {
  return (
    <Card style={{ padding: 20, backgroundColor: colors.kpiBg, border: "none" }}>
      <p style={{ fontSize: 13, color: colors.slate600, margin: 0, fontWeight: 500 }}>{label}</p>
      <p style={{ fontSize: 30, fontWeight: 700, color: colors.slate900, margin: "8px 0 0 0" }}>{value}</p>
      {change && <p style={{ fontSize: 12, color: trend === "up" ? colors.success : colors.danger, margin: "6px 0 0 0", fontWeight: 500 }}>{change}</p>}
    </Card>
  );
}

function ProgressBar({ current, total, color = colors.primary }) {
  return (
    <div style={{ width: "100%", height: 6, backgroundColor: colors.slate100, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ width: `${total > 0 ? (current / total) * 100 : 0}%`, height: "100%", backgroundColor: color, borderRadius: 3, transition: "width 0.3s ease" }} />
    </div>
  );
}

function Avatar({ name, size = 40, bg }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", backgroundColor: bg || colors.sidebarBg, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: size * 0.35, fontWeight: 600, flexShrink: 0 }}>
      {getInitials(name)}
    </div>
  );
}

function CountdownTimer({ expiresAt }) {
  const [remaining, setRemaining] = useState(formatTimeRemaining(expiresAt));
  useEffect(() => { const i = setInterval(() => setRemaining(formatTimeRemaining(expiresAt)), 1000); return () => clearInterval(i); }, [expiresAt]);
  const isUrgent = remaining !== "Expired" && parseInt(remaining.split(":")[0]) < 6;
  const isExpired = remaining === "Expired";
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 10px", borderRadius: 6, backgroundColor: isExpired ? colors.dangerBg : isUrgent ? colors.warningBg : colors.primaryBg }}>
      <Timer size={13} color={isExpired ? colors.danger : isUrgent ? colors.warning : colors.primary} />
      <span style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 700, color: isExpired ? colors.danger : isUrgent ? colors.warning : colors.primary, letterSpacing: 1.5 }}>{remaining}</span>
    </div>
  );
}

function TealButton({ children, onClick, disabled, style: s = {} }) {
  return <button onClick={onClick} disabled={disabled} style={{ padding: "10px 20px", borderRadius: 8, border: "none", backgroundColor: disabled ? colors.slate300 : colors.primary, color: "white", fontSize: 14, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.15s ease", ...s }}>{children}</button>;
}

// =============================================================================
// MARKETPLACE VIEW
// =============================================================================

function MarketplaceView({ blocks, provider, onRequestBlock }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const typeFilters = ["All", "ASC", "Hospital", "Outpatient"];

  const filteredBlocks = useMemo(() => {
    let r = [...blocks];
    if (activeFilter !== "All") r = r.filter(b => b.facilityType.toLowerCase().includes(activeFilter.toLowerCase()));
    return r.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [blocks, activeFilter]);

  return (
    <div style={{ padding: 30 }}>
      <SectionHeader title="Marketplace" subtitle={`${filteredBlocks.length} available blocks`} />

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 12 }}>
        <Search size={16} style={{ position: "absolute", left: 14, top: 12, color: colors.slate400 }} />
        <input type="text" placeholder="Search facilities, city, state, zip..." style={{ width: "100%", padding: "10px 16px 10px 40px", borderRadius: 10, border: `1px solid ${colors.slate200}`, fontSize: 14, outline: "none", backgroundColor: colors.slate50 }} />
      </div>

      {/* Filter Chips */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {typeFilters.map(f => (
          <button key={f} onClick={() => setActiveFilter(f)} style={{ padding: "6px 16px", borderRadius: 20, border: activeFilter === f ? `2px solid ${colors.primary}` : `1px solid ${colors.slate200}`, backgroundColor: activeFilter === f ? colors.primaryBg : "white", color: activeFilter === f ? colors.primary : colors.slate600, fontSize: 13, fontWeight: activeFilter === f ? 600 : 400, cursor: "pointer" }}>{f}</button>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 20, marginBottom: 20, padding: "10px 16px", backgroundColor: "white", borderRadius: 8, border: `1px solid ${colors.slate200}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><CheckCircle size={14} color={colors.success} /><span style={{ fontSize: 12, color: colors.slate600 }}>In Network</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Zap size={14} color={colors.warning} /><span style={{ fontSize: 12, color: colors.slate600 }}>Temp Available (24hr)</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Clock size={14} color={colors.primary} /><span style={{ fontSize: 12, color: colors.slate600 }}>Pending</span></div>
      </div>

      {/* Listings */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filteredBlocks.map(block => {
          const priv = block.privilegeStatus === "Privileged";
          const temp = block.privilegeStatus === "TempAvailable";
          return (
            <Card key={block.blockId}>
              <div style={{ padding: 20, display: "flex", gap: 14 }}>
                <Avatar name={block.facilityName} size={44} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.slate900, margin: 0 }}>{block.facilityName}</h3>
                      <p style={{ fontSize: 12, color: colors.primary, margin: "2px 0", fontWeight: 500 }}>{block.facilityType}</p>
                      <p style={{ fontSize: 12, color: colors.slate500, margin: 0 }}>{block.facilityCity}, {block.facilityState}</p>
                    </div>
                    {priv ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 6, border: `1px solid ${colors.success}`, backgroundColor: colors.successBg, fontSize: 12, fontWeight: 600, color: colors.success }}><CheckCircle size={13} /> In Network</span>
                    ) : temp ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 6, border: `1px solid ${colors.warning}`, backgroundColor: colors.warningBg, fontSize: 12, fontWeight: 600, color: colors.warning }}><Zap size={13} /> Expedite Access</span>
                    ) : null}
                  </div>

                  <div style={{ display: "flex", gap: 16, marginTop: 10, flexWrap: "wrap" }}>
                    {[
                      [Calendar, formatDate(block.date)],
                      [Clock, `${block.startTime} - ${block.endTime}`],
                      [Building2, block.orRoom],
                      [Calendar, block.operatingDays],
                    ].map(([Icon, txt], i) => (
                      <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, color: colors.slate700 }}><Icon size={13} color={colors.slate400} /> {txt}</span>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                    {block.specialties.map(s => <span key={s} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, backgroundColor: colors.slate100, color: colors.slate600 }}>{s}</span>)}
                    {block.equipmentAvailable.map(e => <span key={e} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, backgroundColor: colors.primaryBg, color: colors.primary }}>{e}</span>)}
                  </div>

                  <div style={{ display: "flex", gap: 8, marginTop: 14, alignItems: "center" }}>
                    <button style={{ padding: "6px 14px", borderRadius: 6, border: `1px solid ${colors.slate200}`, backgroundColor: "white", fontSize: 12, color: colors.slate600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}><Phone size={12} /> Call</button>
                    <button style={{ padding: "6px 14px", borderRadius: 6, border: `1px solid ${colors.slate200}`, backgroundColor: "white", fontSize: 12, color: colors.slate600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}><Mail size={12} /> Email</button>
                    <div style={{ flex: 1 }} />
                    <button onClick={() => onRequestBlock(block)} style={{ padding: "8px 20px", borderRadius: 8, border: "none", backgroundColor: colors.primary, color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      {priv ? "Request Block" : temp ? <><Zap size={14} /> Request + Expedite Access</> : "Connect"}
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// =============================================================================
// SURGICAL PASSPORT SLIDE-OVER
// =============================================================================

function SurgicalPassport({ block, provider, facilityReqs, onClose, onSubmit }) {
  const [step, setStep] = useState(1);
  const [synced, setSynced] = useState(false);
  const [signed, setSigned] = useState(false);

  const coiDays = daysUntilExpiry(provider.coiExpiry);
  const reqs = facilityReqs || { requiredDocs: [], scopeOfPractice: "", tempPrivilegeDuration: "24 hours", approvalAuthority: "" };

  const creds = reqs.requiredDocs.map(doc => {
    let met = false, detail = "", warning = false;
    switch (doc.id) {
      case "npi": met = !!provider.npi; detail = provider.npi ? `NPI: ${provider.npi}` : "Not on file"; break;
      case "board_cert": met = !!provider.boardCertification; detail = provider.boardCertification || "Not on file"; break;
      case "state_license": met = !!provider.stateLicense; detail = `${provider.stateLicense} (Exp: ${provider.stateLicenseExpiry})`; break;
      case "dea": met = !!provider.deaNumber; detail = provider.deaNumber || "Not on file"; break;
      case "coi": met = !!provider.coiPolicyNumber; detail = `${provider.coiCarrier} — ${provider.coiCoverageAmount}`; warning = coiDays <= 7; break;
      default: met = false; detail = doc.required ? "Upload required" : "Optional";
    }
    return { ...doc, met, detail, warning };
  });

  const reqMet = creds.filter(c => c.required && c.met).length;
  const reqTotal = creds.filter(c => c.required).length;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.4)" }} />
      <div style={{ position: "relative", width: 560, backgroundColor: "white", height: "100%", overflowY: "auto", boxShadow: "-4px 0 24px rgba(0,0,0,0.12)" }}>

        {/* Dark header */}
        <div style={{ padding: "20px 24px", backgroundColor: colors.sidebarBg, color: "white", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <span style={{ fontSize: 11, fontWeight: 600, color: colors.primaryLight, textTransform: "uppercase", letterSpacing: 1 }}>Expedited Facility Access</span>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: "6px 0 0 0" }}>{block.facilityName}</h2>
              <p style={{ fontSize: 13, color: colors.slate300, margin: "4px 0 0 0" }}>{block.orRoom} — {formatDate(block.date)}, {block.startTime} - {block.endTime}</p>
            </div>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: "50%", border: "none", backgroundColor: "rgba(255,255,255,0.15)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={16} color="white" /></button>
          </div>
          {/* Steps */}
          <div style={{ display: "flex", marginTop: 20 }}>
            {["Credentials", "Scope & Sign", "Submitted"].map((lbl, i) => {
              const sn = i + 1, active = step === sn, done = step > sn;
              return (
                <div key={lbl} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                    {i > 0 && <div style={{ flex: 1, height: 2, backgroundColor: done || active ? colors.primaryLight : "rgba(255,255,255,0.2)" }} />}
                    <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: done ? colors.success : active ? colors.primaryLight : "rgba(255,255,255,0.2)", color: done || active ? "white" : "rgba(255,255,255,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, flexShrink: 0 }}>
                      {done ? <CheckCircle size={13} /> : sn}
                    </div>
                    {i < 2 && <div style={{ flex: 1, height: 2, backgroundColor: done ? colors.primaryLight : "rgba(255,255,255,0.2)" }} />}
                  </div>
                  <span style={{ fontSize: 10, color: active ? "white" : "rgba(255,255,255,0.5)", marginTop: 4, fontWeight: active ? 600 : 400 }}>{lbl}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 24 }}>
          {step === 1 && <>
            {reqMet < reqTotal && (
              <div style={{ padding: "12px 16px", borderRadius: 10, backgroundColor: colors.warningBg, border: "1px solid #FDE68A", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 10 }}>
                <AlertTriangle size={16} color={colors.warning} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#92400E", margin: 0 }}>Action Required</p>
                  <p style={{ fontSize: 12, color: colors.slate600, margin: "2px 0 0 0" }}>{reqTotal - reqMet} document(s) needed to complete your credential package.</p>
                </div>
              </div>
            )}

            <Card style={{ padding: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: colors.slate800, margin: 0 }}>Digital Passport</p>
                  <p style={{ fontSize: 12, color: colors.slate500, margin: "2px 0 0 0" }}>Auto-fill from your SurgiCalendar profile</p>
                </div>
                <TealButton onClick={() => setSynced(true)} disabled={synced} style={{ backgroundColor: synced ? colors.success : colors.primary, padding: "8px 14px", fontSize: 13 }}>
                  {synced ? <><CheckCircle size={13} /> Synced</> : <><RefreshCw size={13} /> Sync Profile</>}
                </TealButton>
              </div>
            </Card>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: colors.slate800, margin: 0 }}>Requirements</h3>
                <span style={{ fontSize: 12, color: colors.slate500 }}>{reqMet}/{reqTotal}</span>
              </div>
              <ProgressBar current={reqMet} total={reqTotal} color={reqMet === reqTotal ? colors.success : colors.warning} />
              <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                {creds.map(c => (
                  <div key={c.id} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${c.met ? "#A7F3D0" : c.required ? "#FDE68A" : colors.slate200}`, backgroundColor: c.met ? colors.successBg : "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      {c.met ? <CheckCircle size={14} color={colors.success} style={{ marginTop: 2, flexShrink: 0 }} /> : c.required ? <AlertCircle size={14} color={colors.warning} style={{ marginTop: 2, flexShrink: 0 }} /> : <div style={{ width: 14, height: 14, borderRadius: "50%", border: `1px solid ${colors.slate300}`, marginTop: 2, flexShrink: 0 }} />}
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 500, color: colors.slate800, margin: 0 }}>{c.label}{c.required && <span style={{ color: colors.danger }}>*</span>}</p>
                        <p style={{ fontSize: 11, color: c.warning ? colors.warning : colors.slate500, margin: "1px 0 0 0" }}>{c.detail}{c.warning && ` (${coiDays} days!)`}</p>
                      </div>
                    </div>
                    {!c.met && c.required && <button style={{ padding: "3px 10px", borderRadius: 6, border: `1px solid ${colors.slate200}`, backgroundColor: "white", fontSize: 11, fontWeight: 500, color: colors.primary, cursor: "pointer", display: "flex", alignItems: "center", gap: 3 }}><Upload size={11} /> Upload</button>}
                  </div>
                ))}
              </div>
            </div>

            <Card style={{ padding: 14, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ShieldCheck size={16} color={colors.success} />
                <div><p style={{ fontSize: 13, fontWeight: 600, color: colors.success, margin: 0 }}>NPDB Verification Clear</p><p style={{ fontSize: 11, color: colors.slate500, margin: "1px 0 0 0" }}>No adverse actions found</p></div>
              </div>
            </Card>

            <TealButton onClick={() => setStep(2)} style={{ width: "100%", justifyContent: "center" }}>Continue to Scope & Sign <ArrowRight size={16} /></TealButton>
          </>}

          {step === 2 && <>
            <Card style={{ padding: 20, marginBottom: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: colors.slate800, margin: "0 0 10px 0" }}>Scope of Practice</h3>
              <div style={{ padding: 14, borderRadius: 8, backgroundColor: colors.slate50, border: `1px solid ${colors.slate200}`, marginBottom: 12 }}>
                <p style={{ fontSize: 13, color: colors.slate700, margin: 0, lineHeight: 1.6 }}>{reqs.scopeOfPractice}</p>
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                <div><p style={{ fontSize: 11, color: colors.slate500, margin: 0 }}>Duration</p><p style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, margin: "2px 0 0 0" }}>{reqs.tempPrivilegeDuration}</p></div>
                <div><p style={{ fontSize: 11, color: colors.slate500, margin: 0 }}>Approval</p><p style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, margin: "2px 0 0 0" }}>{reqs.approvalAuthority}</p></div>
              </div>
            </Card>

            <Card style={{ padding: 20, marginBottom: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: colors.slate800, margin: "0 0 10px 0" }}>Credential Summary</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["Provider", `${provider.firstName} ${provider.lastName}, ${provider.credential}`], ["NPI", provider.npi], ["Specialty", provider.specialty], ["Board Cert", provider.boardCertification], ["Insurance", `${provider.coiCarrier} — ${provider.coiCoverageAmount}`], ["DEA", provider.deaNumber]].map(([l, v]) => (
                  <div key={l}><p style={{ fontSize: 11, color: colors.slate500, margin: 0 }}>{l}</p><p style={{ fontSize: 13, fontWeight: 500, color: colors.slate800, margin: "2px 0 0 0" }}>{v}</p></div>
                ))}
              </div>
            </Card>

            <Card style={{ padding: 16, marginBottom: 20, border: signed ? `2px solid ${colors.success}` : `1px solid ${colors.slate200}` }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <button onClick={() => setSigned(!signed)} style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${signed ? colors.success : colors.slate300}`, backgroundColor: signed ? colors.success : "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                  {signed && <CheckCircle size={12} color="white" />}
                </button>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: colors.slate900, margin: 0 }}>Digital Attestation</p>
                  <p style={{ fontSize: 12, color: colors.slate600, margin: "4px 0 0 0", lineHeight: 1.5 }}>
                    I, {provider.firstName} {provider.lastName}, {provider.credential}, attest that my credentials are current and accurate. I request temporary 24-hour privileges at {block.facilityName} for {formatDate(block.date)}.
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                    <PenTool size={12} color={colors.slate400} />
                    <span style={{ fontSize: 11, color: colors.slate400 }}>{signed ? `Signed ${new Date().toLocaleDateString()}` : "Click to sign"}</span>
                  </div>
                </div>
              </div>
            </Card>

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(1)} style={{ padding: "10px 18px", borderRadius: 8, border: `1px solid ${colors.slate200}`, backgroundColor: "white", color: colors.slate700, fontSize: 14, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><ArrowLeft size={14} /> Back</button>
              <TealButton onClick={() => { if (signed) { setStep(3); onSubmit?.(block); } }} disabled={!signed} style={{ flex: 1, justifyContent: "center", backgroundColor: signed ? colors.success : colors.slate300 }}>
                <Send size={14} /> E-Sign & Submit
              </TealButton>
            </div>
          </>}

          {step === 3 && <>
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", backgroundColor: colors.successBg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}><Send size={24} color={colors.success} /></div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: colors.slate900, margin: "0 0 6px 0" }}>Submitted</h3>
              <p style={{ fontSize: 13, color: colors.slate500, margin: 0 }}>Your request has been sent to {block.facilityName}'s Medical Staff Office.</p>
            </div>

            <Card style={{ padding: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: colors.slate800, margin: 0 }}>Review Window</h3>
                <StatusBadge status="Pending" size="small" />
              </div>
              <CountdownTimer expiresAt="2026-04-17T14:30:00" />
              <p style={{ fontSize: 12, color: colors.slate500, margin: "10px 0 0 0" }}>Most requests are processed within 2-4 hours.</p>
            </Card>

            <Card style={{ padding: 16, marginBottom: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: colors.slate800, margin: "0 0 12px 0" }}>What Happens Next</h3>
              {[{i: Eye, t: "MSO reviews your credential package", d: true}, {i: ShieldCheck, t: "NPDB verification completes", d: true}, {i: ClipboardCheck, t: "Credentials compared to requirements", d: false}, {i: CheckCircle, t: "Temp privileges granted or docs requested", d: false}, {i: Calendar, t: "Block confirmed on your schedule", d: false}].map((x, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: idx < 4 ? `1px solid ${colors.slate100}` : "none" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: x.d ? colors.successBg : colors.slate100, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><x.i size={12} color={x.d ? colors.success : colors.slate400} /></div>
                  <span style={{ fontSize: 13, color: x.d ? colors.slate700 : colors.slate500, flex: 1 }}>{x.t}</span>
                  {x.d && <CheckCircle size={12} color={colors.success} />}
                </div>
              ))}
            </Card>

            <button onClick={onClose} style={{ width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${colors.slate200}`, backgroundColor: "white", color: colors.slate700, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>Return to Marketplace</button>
          </>}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// CREDENTIAL VAULT
// =============================================================================

function CredentialVaultView({ provider }) {
  return (
    <div style={{ padding: 30 }}>
      <SectionHeader title="My Credential Vault" subtitle="Your digital passport for expedited facility access" actions={<TealButton><Upload size={14} /> Upload Document</TealButton>} />

      <Card style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <Avatar name={`${provider.firstName} ${provider.lastName}`} size={64} bg={colors.primary} />
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: colors.slate900, margin: 0 }}>{provider.firstName} {provider.lastName}, {provider.credential}</h3>
            <p style={{ fontSize: 14, color: colors.primary, margin: "4px 0 8px 0", fontWeight: 500 }}>{provider.specialty}</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: colors.slate600, display: "flex", alignItems: "center", gap: 4 }}><Hash size={12} /> NPI: {provider.npi}</span>
              <span style={{ fontSize: 12, color: colors.slate600, display: "flex", alignItems: "center", gap: 4 }}><Briefcase size={12} /> {provider.practiceGroup}</span>
              <span style={{ fontSize: 12, color: colors.slate600, display: "flex", alignItems: "center", gap: 4 }}><Mail size={12} /> {provider.email}</span>
            </div>
          </div>
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { title: "Board Certification", icon: Award, value: provider.boardCertification, expiry: provider.boardCertExpiry, status: "current" },
          { title: "State Medical License", icon: FileText, value: provider.stateLicense, expiry: provider.stateLicenseExpiry, status: "current" },
          { title: "DEA Registration", icon: Shield, value: provider.deaNumber, expiry: null, status: "current" },
          { title: "Certificate of Insurance", icon: ShieldCheck, value: `${provider.coiCarrier} — ${provider.coiCoverageAmount}`, expiry: provider.coiExpiry, status: daysUntilExpiry(provider.coiExpiry) <= 7 ? "expiring" : "current" },
        ].map(cr => (
          <Card key={cr.title} style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><cr.icon size={16} color={colors.primary} /><h4 style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, margin: 0 }}>{cr.title}</h4></div>
              <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 4, backgroundColor: cr.status === "expiring" ? colors.warningBg : colors.successBg, color: cr.status === "expiring" ? colors.warning : colors.success }}>{cr.status === "expiring" ? "Expiring Soon" : "Current"}</span>
            </div>
            <p style={{ fontSize: 13, color: colors.slate700, margin: "0 0 4px 0" }}>{cr.value}</p>
            {cr.expiry && <p style={{ fontSize: 11, color: cr.status === "expiring" ? colors.warning : colors.slate400, margin: 0 }}>Expires: {cr.expiry}</p>}
          </Card>
        ))}
      </div>

      <div style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: colors.slate900, margin: "0 0 14px 0" }}>Facility Privileges</h3>
        <Card style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ backgroundColor: colors.slate50 }}>
              {["Facility", "Location", "Status", "Type", ""].map(h => <th key={h} style={{ padding: "10px 16px", fontSize: 12, fontWeight: 600, color: colors.slate500, textAlign: "left", borderBottom: `1px solid ${colors.slate200}` }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {facilities.map(f => {
                const priv = currentProvider.privilegedFacilities.includes(f.id);
                const pend = currentProvider.pendingPrivileges.includes(f.id);
                return (
                  <tr key={f.id} style={{ borderBottom: `1px solid ${colors.slate100}` }}>
                    <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 500, color: colors.slate800 }}>{f.name}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: colors.slate500 }}>{f.city}, {f.state}</td>
                    <td style={{ padding: "12px 16px" }}><StatusBadge status={priv ? "Privileged" : pend ? "Pending" : "TempAvailable"} size="small" /></td>
                    <td style={{ padding: "12px 16px", fontSize: 12, color: colors.slate500 }}>{priv ? "Full" : pend ? "Temp (24hr)" : "—"}</td>
                    <td style={{ padding: "12px 16px" }}>{!priv && !pend && <button style={{ padding: "4px 10px", borderRadius: 6, border: `1px solid ${colors.slate200}`, backgroundColor: "white", fontSize: 12, color: colors.primary, cursor: "pointer" }}>Request Access</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

// =============================================================================
// PRIVILEGE REQUESTS
// =============================================================================

function PrivilegeRequestsView({ requests }) {
  return (
    <div style={{ padding: 30 }}>
      <SectionHeader title="My Privilege Requests" subtitle="Track your active and past credentialing requests" />
      {requests.map(req => (
        <Card key={req.requestId} style={{ marginBottom: 16, overflow: "hidden" }}>
          <div style={{ padding: "10px 20px", backgroundColor: colors.warningBg, borderBottom: "1px solid #FDE68A", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Shield size={14} color={colors.warning} /><span style={{ fontSize: 13, fontWeight: 600, color: "#92400E" }}>{req.requestId}</span><StatusBadge status={req.status} size="small" /></div>
            <CountdownTimer expiresAt={req.expiresAt} />
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 14 }}>
              {[["Facility", req.facilityName], ["Block", req.blockId], ["Submitted", formatDateTime(req.submittedAt)]].map(([l,v]) => (
                <div key={l}><p style={{ fontSize: 11, color: colors.slate500, margin: 0 }}>{l}</p><p style={{ fontSize: 13, fontWeight: 500, color: colors.slate800, margin: "2px 0 0 0" }}>{v}</p></div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[["Credentials Synced", req.credentialsSynced], ["NPDB Verified", req.npdbVerified], ["Documents Complete", req.documentsComplete], ["E-Signed", req.eSigned]].map(([l, m]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 4, backgroundColor: m ? colors.successBg : colors.warningBg }}>
                  {m ? <CheckCircle size={11} color={colors.success} /> : <AlertCircle size={11} color={colors.warning} />}
                  <span style={{ fontSize: 11, fontWeight: 500, color: m ? colors.success : colors.warning }}>{l}</span>
                </div>
              ))}
            </div>
            {req.notes && <div style={{ marginTop: 10, padding: "6px 10px", borderRadius: 6, backgroundColor: colors.slate50, border: `1px solid ${colors.slate200}` }}><p style={{ fontSize: 11, color: colors.slate600, margin: 0 }}><Info size={11} style={{ verticalAlign: "middle", marginRight: 3 }} />{req.notes}</p></div>}
          </div>
        </Card>
      ))}
    </div>
  );
}

// =============================================================================
// MSO WAR ROOM
// =============================================================================

function MSOWarRoomView({ queue, onApprove, onRequestDocs }) {
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("Pending");

  const filtered = queue.filter(r => {
    if (tab === "Pending") return r.status === "Pending Review";
    if (tab === "Approved") return r.status === "Approved";
    if (tab === "Denied") return r.status === "Denied";
    return true;
  });

  const pendingCount = queue.filter(r => r.status === "Pending Review").length;

  return (
    <div style={{ padding: 30 }}>
      <SectionHeader title="Privilege Requests" subtitle="Review and approve incoming temporary credentialing requests" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard label="Pending Requests" value={pendingCount} />
        <KPICard label="Approved (30d)" value="12" change="3 this week" trend="up" />
        <KPICard label="Avg Review Time" value="3.2h" change="-0.5h" trend="up" />
        <KPICard label="NPDB Clear Rate" value="98%" />
      </div>

      <TabBar tabs={["Pending", "Approved", "Denied", "All"]} active={tab} onTabChange={setTab} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(req => {
          const urgent = req.urgency === "High" && req.status === "Pending Review";
          const open = sel?.requestId === req.requestId;
          return (
            <Card key={req.requestId} style={{ overflow: "hidden", border: urgent ? `2px solid ${colors.danger}` : open ? `2px solid ${colors.primary}` : `1px solid ${colors.slate200}`, cursor: "pointer" }}>
              {urgent && (
                <div style={{ padding: "6px 16px", backgroundColor: colors.dangerBg, display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: colors.danger, animation: "pulse 2s infinite" }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: colors.danger, textTransform: "uppercase", letterSpacing: 0.5 }}>Urgent — Surgical Block Imminent</span>
                </div>
              )}
              <div onClick={() => setSel(open ? null : req)} style={{ padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <Avatar name={req.providerName} size={40} />
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.slate900, margin: 0 }}>{req.providerName}</h3>
                        <StatusBadge status={req.status === "Pending Review" ? "Pending" : req.status === "Approved" ? "Privileged" : "Denied"} size="small" />
                      </div>
                      <p style={{ fontSize: 12, color: colors.primary, margin: "2px 0 0 0", fontWeight: 500 }}>{req.specialty}</p>
                    </div>
                  </div>
                  <CountdownTimer expiresAt={req.expiresAt} />
                </div>

                <div style={{ display: "flex", gap: 16, marginTop: 12, marginLeft: 52 }}>
                  {[[Calendar, req.blockDate], [Clock, req.blockTime], [Building2, req.orRoom]].map(([I, t], i) => (
                    <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: colors.slate700 }}><I size={12} color={colors.slate400} /> {t}</span>
                  ))}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 500, color: req.credentialsScore === req.credentialsTotal ? colors.success : colors.warning }}>
                    <ClipboardCheck size={12} /> {req.credentialsScore}/{req.credentialsTotal} credentials
                  </span>
                </div>

                {open && (
                  <div style={{ marginTop: 16, marginLeft: 52, paddingTop: 16, borderTop: `1px solid ${colors.slate200}` }}>
                    <h4 style={{ fontSize: 13, fontWeight: 600, color: colors.slate800, margin: "0 0 10px 0" }}>Credential Comparison</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 30px 1fr", marginBottom: 14 }}>
                      <div style={{ padding: 12, backgroundColor: colors.primaryBg, borderRadius: "8px 0 0 8px" }}>
                        <p style={{ fontSize: 10, fontWeight: 600, color: colors.primary, margin: "0 0 6px 0", textTransform: "uppercase" }}>Provider</p>
                        {[["NPDB", req.npdbClear], ["Board Cert", req.boardCertCurrent], ["License", req.licenseCurrent], ["COI", req.coiCurrent]].map(([l, m]) => (
                          <div key={l} style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                            {m ? <CheckCircle size={11} color={colors.success} /> : <AlertCircle size={11} color={colors.warning} />}
                            <span style={{ fontSize: 11, color: colors.slate700 }}>{l}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: colors.slate100 }}><span style={{ fontSize: 9, fontWeight: 600, color: colors.slate400 }}>VS</span></div>
                      <div style={{ padding: 12, backgroundColor: colors.slate50, borderRadius: "0 8px 8px 0" }}>
                        <p style={{ fontSize: 10, fontWeight: 600, color: colors.slate600, margin: "0 0 6px 0", textTransform: "uppercase" }}>Required</p>
                        {["NPDB Clear", "Board Certified", "Licensed in GA", "COI $1M/$3M"].map(r => (
                          <div key={r} style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                            <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: colors.slate300 }} />
                            <span style={{ fontSize: 11, color: colors.slate600 }}>{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {req.coiNote && <div style={{ padding: "8px 12px", borderRadius: 6, backgroundColor: colors.warningBg, border: "1px solid #FDE68A", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}><AlertTriangle size={12} color={colors.warning} /><span style={{ fontSize: 11, color: "#92400E" }}>{req.coiNote}</span></div>}

                    {req.status === "Pending Review" && (
                      <div style={{ display: "flex", gap: 10 }}>
                        <button onClick={e => { e.stopPropagation(); onApprove(req.requestId); }} style={{ flex: 1, padding: "9px 16px", borderRadius: 8, border: "none", backgroundColor: colors.success, color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><ShieldCheck size={14} /> Approve Temp Privileges (24h)</button>
                        <button onClick={e => { e.stopPropagation(); onRequestDocs(req.requestId); }} style={{ padding: "9px 16px", borderRadius: 8, border: `1px solid ${colors.warning}`, backgroundColor: colors.warningBg, color: "#92400E", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><FileText size={14} /> Request Docs</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// =============================================================================
// MAIN APP
// =============================================================================

export default function SurgiCalendarPrivilegingApp() {
  const [persona, setPersona] = useState("provider");
  const [activeView, setActiveView] = useState("marketplace");
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [showPassport, setShowPassport] = useState(false);
  const [requests, setRequests] = useState(privilegeRequests);
  const [queue, setQueue] = useState(msoQueue);

  const navSections = persona === "provider"
    ? [{ label: "SCHEDULING", items: [{ id: "marketplace", icon: Globe, label: "Marketplace" }] }, { label: "CREDENTIALS", items: [{ id: "vault", icon: Shield, label: "Credential Vault" }, { id: "requests", icon: ClipboardList, label: "My Requests" }] }]
    : [{ label: "ADMINISTRATION", items: [{ id: "war-room", icon: ShieldAlert, label: "Privilege Requests" }] }];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>

      {/* SIDEBAR */}
      <div style={{ width: 200, backgroundColor: colors.sidebarBg, color: "white", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${colors.sidebarBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>SC</div>
            <div>
              <span style={{ fontSize: 12, fontWeight: 700, display: "block", lineHeight: 1.2 }}>{persona === "provider" ? currentProvider.clinicName : "Saint Jude MC"}</span>
              <span style={{ fontSize: 10, color: colors.primaryLight, textTransform: "uppercase", letterSpacing: 0.5 }}>{persona === "provider" ? "PROVIDER" : "FACILITY"}</span>
            </div>
          </div>
        </div>

        {/* Persona Toggle */}
        <div style={{ padding: "10px 10px 0" }}>
          <div style={{ display: "flex", borderRadius: 6, backgroundColor: "rgba(255,255,255,0.08)", padding: 2 }}>
            {["provider", "facility"].map(p => (
              <button key={p} onClick={() => { setPersona(p); setActiveView(p === "provider" ? "marketplace" : "war-room"); }} style={{ flex: 1, padding: "5px 8px", borderRadius: 4, border: "none", backgroundColor: persona === p ? colors.primary : "transparent", color: persona === p ? "white" : "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>{p}</button>
            ))}
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 10px", overflowY: "auto" }}>
          {navSections.map(sec => (
            <div key={sec.label} style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 1, padding: "0 8px", margin: "0 0 6px 0" }}>{sec.label}</p>
              {sec.items.map(item => {
                const Icon = item.icon, active = activeView === item.id;
                return <button key={item.id} onClick={() => setActiveView(item.id)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "8px 10px", borderRadius: 6, border: "none", backgroundColor: active ? colors.sidebarActive : "transparent", color: active ? colors.primaryLight : "rgba(255,255,255,0.65)", fontSize: 13, fontWeight: active ? 600 : 400, cursor: "pointer", marginBottom: 2, textAlign: "left" }}><Icon size={16} />{item.label}</button>;
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: "12px 14px", borderTop: `1px solid ${colors.sidebarBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <Avatar name={persona === "provider" ? `${currentProvider.firstName} ${currentProvider.lastName}` : "Linda Patel"} size={28} bg={colors.primary} />
            <div>
              <p style={{ fontSize: 12, fontWeight: 500, color: "white", margin: 0 }}>{persona === "provider" ? `Dr. ${currentProvider.lastName}` : "Linda Patel"}</p>
              <p style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", margin: 0 }}>{persona === "provider" ? "Provider" : "MSO Director"}</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 14, height: 14, borderRadius: 3, background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary})`, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 5, fontWeight: 700, color: "white" }}>SC</span></div>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>SurgiCalendar v2026.04</span>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: colors.pageBg }}>
        {/* Top Bar */}
        <div style={{ padding: "10px 30px", backgroundColor: "white", borderBottom: `1px solid ${colors.slate200}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <Search size={15} style={{ position: "absolute", left: 12, top: 10, color: colors.slate400 }} />
            <input type="text" placeholder="Search patients, procedures..." style={{ padding: "8px 12px 8px 36px", borderRadius: 8, border: `1px solid ${colors.slate200}`, fontSize: 13, width: 320, outline: "none" }} />
            <span style={{ position: "absolute", right: 10, top: 8, fontSize: 10, color: colors.slate400, border: `1px solid ${colors.slate200}`, borderRadius: 4, padding: "2px 6px", backgroundColor: colors.slate50 }}>Ctrl+K</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <TealButton style={{ padding: "8px 16px", fontSize: 13 }}><Plus size={14} /> New Procedure</TealButton>
            <span style={{ fontSize: 13, color: colors.slate500, display: "flex", alignItems: "center", gap: 4 }}><Clock size={14} color={colors.slate400} />{new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</span>
            <div style={{ position: "relative" }}>
              <Bell size={18} color={colors.slate400} style={{ cursor: "pointer" }} />
              <div style={{ position: "absolute", top: -6, right: -6, minWidth: 18, height: 16, borderRadius: 8, backgroundColor: colors.danger, color: "white", fontSize: 8, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" }}>99+</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Avatar name={persona === "provider" ? `${currentProvider.firstName} ${currentProvider.lastName}` : "Linda Patel"} size={30} bg={colors.primary} />
              <span style={{ fontSize: 13, fontWeight: 500, color: colors.slate700 }}>{persona === "provider" ? `${currentProvider.firstName} ${currentProvider.lastName}` : "Linda Patel"}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {persona === "provider" && activeView === "marketplace" && <MarketplaceView blocks={marketplaceBlocks} provider={currentProvider} onRequestBlock={block => { if (block.privilegeStatus === "Privileged") alert("Block requested!"); else { setSelectedBlock(block); setShowPassport(true); } }} />}
          {persona === "provider" && activeView === "vault" && <CredentialVaultView provider={currentProvider} />}
          {persona === "provider" && activeView === "requests" && <PrivilegeRequestsView requests={requests} />}
          {persona === "facility" && activeView === "war-room" && <MSOWarRoomView queue={queue} onApprove={id => setQueue(queue.map(r => r.requestId === id ? { ...r, status: "Approved" } : r))} onRequestDocs={id => setQueue(queue.map(r => r.requestId === id ? { ...r, status: "Action Required" } : r))} />}
        </div>
      </div>

      {showPassport && selectedBlock && (
        <SurgicalPassport block={selectedBlock} provider={currentProvider} facilityReqs={facilityRequirements[selectedBlock.facilityId]}
          onClose={() => { setShowPassport(false); setSelectedBlock(null); }}
          onSubmit={block => {
            setRequests([{ requestId: `PR-${String(requests.length + 1).padStart(3, "0")}`, providerId: currentProvider.providerId, facilityId: block.facilityId, facilityName: block.facilityName, blockId: block.blockId, status: "Submitted", submittedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 86400000).toISOString(), credentialsSynced: true, documentsComplete: false, missingDocs: [], npdbVerified: true, eSigned: true, facilityResponse: null, notes: "" }, ...requests]);
          }}
        />
      )}
    </div>
  );
}
