"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  FileText,
  FolderOpen,
  Lock,
  PenTool,
  Printer,
  RefreshCw,
  Send,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

interface PortalDocument {
  id?: string | number;
  title: string;
  docType: string;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

interface ChangeRequestItem {
  id?: string | number;
  category: string;
  description: string;
  status: string;
  requestedBy?: string;
  requestedAt?: string;
}

interface PortalProject {
  referenceId: string;
  company: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  attendees: string;
  eventDate: string;
  location: string;
  budget: string;
  requirements: string;
  status: string;
  eventOps: {
    venueName: string;
    city: string;
    eventStartDate: string;
    eventEndDate: string;
    eventManager: string;
    productionBrief: string;
  };
  billingDetails: {
    gstin: string;
    quotedAmountInr: number;
    advanceReceivedInr: number;
    balanceDueInr: number;
    invoiceNumber: string;
    invoiceStatus: string;
  };
  portalData: {
    proposalTitle: string;
    proposalSummary: string;
    approvalStatus: string;
    signedByName: string;
    signedByRole: string;
    signedAt: string;
    signatureImage: string;
    signatureHash: string;
    signerIp: string;
  };
  changeRequests: ChangeRequestItem[];
  documents: PortalDocument[];
  updatedAt: string;
}

const APPROVAL_BADGE: Record<string, { label: string; cls: string }> = {
  draft: { label: "Draft", cls: "bg-ivory-200 text-ink-600" },
  "pending-review": { label: "Pending Your Review", cls: "bg-amber-100 text-amber-800" },
  "changes-requested": { label: "Changes Requested", cls: "bg-blue-100 text-blue-800" },
  approved: { label: "Signed & Approved", cls: "bg-emerald-100 text-emerald-800" },
};

const INVOICE_BADGE: Record<string, string> = {
  "not-billed": "Not Billed",
  "proforma-sent": "Proforma Sent",
  "partially-paid": "Partially Paid",
  paid: "Paid",
  overdue: "Overdue",
};

export function ClientPortalWorkspace({
  initialRef = "",
  initialEmail = "",
}: {
  initialRef?: string;
  initialEmail?: string;
}) {
  const [refInput, setRefInput] = useState(initialRef);
  const [emailInput, setEmailInput] = useState(initialEmail);
  const [project, setProject] = useState<PortalProject | null>(null);
  const [loading, setLoading] = useState(Boolean(initialRef && initialEmail));
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<"sign" | "changes" | "files">("sign");

  // E-Signature state
  const [signMode, setSignMode] = useState<"draw" | "type">("draw");
  const [typedName, setTypedName] = useState("");
  const [signerName, setSignerName] = useState("");
  const [signerRole, setSignerRole] = useState("Authorized Signatory");
  const [consentChecked, setConsentChecked] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Change Request state
  const [crCategory, setCrCategory] = useState("scope");
  const [crDescription, setCrDescription] = useState("");

  // File Upload state
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDocType, setUploadDocType] = useState("client-asset");
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const loadProject = useCallback(async (ref: string, email: string) => {
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch(
        `/api/portal?ref=${encodeURIComponent(ref)}&email=${encodeURIComponent(email)}`
      );
      const data = await res.json();
      if (!res.ok || !data.project) {
        setAuthError(data.error || "Unable to access portal.");
        setProject(null);
      } else {
        setProject(data.project);
        setSignerName(data.project.name || "");
        setTypedName(data.project.name || "");
      }
    } catch {
      setAuthError("Network error while connecting to Maagoi E-Office.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialRef || !initialEmail) return;
    let cancelled = false;
    fetch(
      `/api/portal?ref=${encodeURIComponent(initialRef)}&email=${encodeURIComponent(initialEmail)}`
    )
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (!ok || !data.project) {
          setAuthError(data.error || "Unable to access portal.");
          setProject(null);
        } else {
          setProject(data.project);
          setSignerName(data.project.name || "");
          setTypedName(data.project.name || "");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAuthError("Network error while connecting to Maagoi E-Office.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [initialRef, initialEmail]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const getPointerPos = (
    e: React.PointerEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (signMode !== "draw") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const pos = getPointerPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0d2c6e";
    isDrawingRef.current = true;
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || signMode !== "draw") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getPointerPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const renderTypedSignatureToDataUrl = (text: string): string => {
    const offscreen = document.createElement("canvas");
    offscreen.width = 560;
    offscreen.height = 160;
    const ctx = offscreen.getContext("2d");
    if (!ctx) return "";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, offscreen.width, offscreen.height);
    ctx.fillStyle = "#0d2c6e";
    ctx.font = "italic 46px Georgia, 'Times New Roman', serif";
    ctx.textBaseline = "middle";
    ctx.fillText(text.trim(), 28, 84);
    return offscreen.toDataURL("image/png");
  };

  const exportDrawnSignature = (): string => {
    const canvas = canvasRef.current;
    if (!canvas) return "";
    const out = document.createElement("canvas");
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext("2d");
    if (!ctx) return "";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 0);
    return out.toDataURL("image/png");
  };

  const handleSignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setActionMessage(null);

    if (!signerName.trim()) {
      setActionMessage({ type: "err", text: "Please enter your full legal name." });
      return;
    }
    if (!consentChecked) {
      setActionMessage({
        type: "err",
        text: "Please confirm the electronic signature consent checkbox.",
      });
      return;
    }

    let signatureImage = "";
    if (signMode === "draw") {
      if (!hasDrawn) {
        setActionMessage({ type: "err", text: "Please draw your signature in the pad." });
        return;
      }
      signatureImage = exportDrawnSignature();
    } else {
      if (!typedName.trim()) {
        setActionMessage({ type: "err", text: "Please type your signature." });
        return;
      }
      signatureImage = renderTypedSignatureToDataUrl(typedName);
    }

    setActionBusy(true);
    try {
      const res = await fetch("/api/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "sign",
          referenceId: project.referenceId,
          email: project.email,
          signedByName: signerName.trim(),
          signedByRole: signerRole.trim() || "Authorized Signatory",
          signatureImage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.project) {
        setActionMessage({ type: "err", text: data.error || "Failed to record signature." });
      } else {
        setProject(data.project);
        setActionMessage({
          type: "ok",
          text: "Proposal signed & approved! Cryptographic audit certificate generated.",
        });
      }
    } catch {
      setActionMessage({ type: "err", text: "Network error while signing proposal." });
    } finally {
      setActionBusy(false);
    }
  };

  const handleChangeRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !crDescription.trim()) return;
    setActionBusy(true);
    setActionMessage(null);
    try {
      const res = await fetch("/api/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "change-request",
          referenceId: project.referenceId,
          email: project.email,
          category: crCategory,
          description: crDescription.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.project) {
        setActionMessage({ type: "err", text: data.error || "Failed to submit change request." });
      } else {
        setProject(data.project);
        setCrDescription("");
        setActionMessage({
          type: "ok",
          text: "Change request submitted to Maagoi India operations desk.",
        });
      }
    } catch {
      setActionMessage({ type: "err", text: "Network error submitting change request." });
    } finally {
      setActionBusy(false);
    }
  };

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !uploadFile) return;
    setActionBusy(true);
    setActionMessage(null);
    try {
      const fd = new FormData();
      fd.append("referenceId", project.referenceId);
      fd.append("email", project.email);
      fd.append("title", uploadTitle.trim() || uploadFile.name);
      fd.append("docType", uploadDocType);
      fd.append("file", uploadFile);

      const res = await fetch("/api/portal", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.project) {
        setActionMessage({ type: "err", text: data.error || "Upload failed." });
      } else {
        setProject(data.project);
        setUploadTitle("");
        setUploadFile(null);
        setActionMessage({
          type: "ok",
          text: "Document uploaded to your E-Office vault.",
        });
      }
    } catch {
      setActionMessage({ type: "err", text: "Network error during file upload." });
    } finally {
      setActionBusy(false);
    }
  };

  if (!project) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-ivory-300 bg-white p-7 shadow-lg sm:p-9">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-xl font-bold text-navy-900">
              Access Client E-Office
            </h2>
            <p className="text-xs text-ink-600">
              Enter your Maagoi Reference ID &amp; corporate email
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadProject(refInput, emailInput);
          }}
          className="mt-6 space-y-4"
        >
          <div>
            <label htmlFor="portal-ref" className="block text-xs font-semibold text-navy-900">
              Project / Enquiry Reference ID
            </label>
            <input
              id="portal-ref"
              type="text"
              required
              placeholder="e.g. MG-MXEKXJT5"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value.toUpperCase())}
              className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100/50 px-3.5 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="portal-email" className="block text-xs font-semibold text-navy-900">
              Corporate Email Address
            </label>
            <input
              id="portal-email"
              type="email"
              required
              placeholder="name@company.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100/50 px-3.5 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
            />
          </div>

          {authError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {authError}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Verifying Workspace..." : "Open Proposal & E-Office"}
          </Button>
        </form>
      </div>
    );
  }

  const approvalBadge =
    APPROVAL_BADGE[project.portalData.approvalStatus] || APPROVAL_BADGE["pending-review"];
  const isSigned = project.portalData.approvalStatus === "approved";

  return (
    <div className="space-y-8">
      {/* Top Project Header Card */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-ivory-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-bold tracking-wider text-white">
                {project.referenceId}
              </span>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${approvalBadge.cls}`}>
                {approvalBadge.label}
              </span>
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
              {project.portalData.proposalTitle}
            </h2>
            <p className="mt-1 text-sm text-ink-600">
              Prepared for <strong className="text-navy-900">{project.company}</strong> ({project.name})
            </p>
          </div>
          <button
            type="button"
            onClick={() => setProject(null)}
            className="self-start rounded-xl border border-ivory-300 px-3.5 py-2 text-xs font-semibold text-ink-600 transition-colors hover:border-navy-900 hover:text-navy-900"
          >
            Switch Project
          </button>
        </div>

        {/* Key Project & BillBooky Financial Summary */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-ivory-100 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              Event &amp; Venue
            </p>
            <p className="mt-1 font-heading text-sm font-bold text-navy-900">
              {project.eventType}
            </p>
            <p className="mt-0.5 text-xs text-ink-600">
              {project.eventOps.venueName || project.location} • {project.attendees} Pax
            </p>
          </div>

          <div className="rounded-xl bg-ivory-100 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              Schedule &amp; Ops Lead
            </p>
            <p className="mt-1 font-heading text-sm font-bold text-navy-900">
              {project.eventOps.eventStartDate || project.eventDate}
            </p>
            <p className="mt-0.5 text-xs text-ink-600">
              Lead: {project.eventOps.eventManager || "Maagoi Hyderabad Desk"}
            </p>
          </div>

          <div className="rounded-xl bg-ivory-100 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              Commercial Quote
            </p>
            <p className="mt-1 font-heading text-sm font-bold text-navy-900">
              {project.billingDetails.quotedAmountInr > 0
                ? `₹${project.billingDetails.quotedAmountInr.toLocaleString("en-IN")}`
                : project.budget}
            </p>
            <p className="mt-0.5 text-xs text-ink-600">
              Advance: ₹{project.billingDetails.advanceReceivedInr.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-xl bg-ivory-100 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              BillBooky Invoice
            </p>
            <p className="mt-1 font-heading text-sm font-bold text-navy-900">
              {project.billingDetails.invoiceNumber || "Pending Generation"}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-gold-600">
              {INVOICE_BADGE[project.billingDetails.invoiceStatus] || "Not Billed"}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("sign")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === "sign"
              ? "bg-navy-900 text-white shadow-sm"
              : "border border-ivory-300 bg-white text-ink-600 hover:text-navy-900"
          }`}
        >
          <PenTool className="h-4 w-4" aria-hidden="true" />
          <span>Proposal &amp; E-Signature</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("changes")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === "changes"
              ? "bg-navy-900 text-white shadow-sm"
              : "border border-ivory-300 bg-white text-ink-600 hover:text-navy-900"
          }`}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Change Requests ({project.changeRequests.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("files")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === "files"
              ? "bg-navy-900 text-white shadow-sm"
              : "border border-ivory-300 bg-white text-ink-600 hover:text-navy-900"
          }`}
        >
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          <span>E-Office Files ({project.documents.length})</span>
        </button>
      </div>

      {actionMessage && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            actionMessage.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {actionMessage.text}
        </div>
      )}

      {/* TAB 1: PROPOSAL & ADOBE-SIGN STYLE E-SIGNATURE */}
      {activeTab === "sign" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs lg:col-span-6 sm:p-7">
            <h3 className="font-heading text-lg font-bold text-navy-900">
              Scope &amp; Execution Summary
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              {project.portalData.proposalSummary}
            </p>
            <div className="mt-5 rounded-xl border border-ivory-200 bg-ivory-100/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                Client Requirements Brief
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                {project.requirements}
              </p>
            </div>
            {project.eventOps.productionBrief && (
              <div className="mt-4 rounded-xl border border-ivory-200 bg-ivory-100/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                  Production &amp; AV Notes
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                  {project.eventOps.productionBrief}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs lg:col-span-6 sm:p-7">
            {isSigned ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-emerald-700">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold">
                      Verified E-Signature Certificate
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ivory-300 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-ivory-100"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                </div>

                {project.portalData.signatureImage && (
                  <div className="rounded-xl border border-ivory-300 bg-ivory-100/50 p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.portalData.signatureImage}
                      alt={`Signature of ${project.portalData.signedByName}`}
                      className="max-h-28 w-auto object-contain"
                    />
                  </div>
                )}

                <dl className="grid grid-cols-1 gap-2.5 rounded-xl bg-ivory-100 p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-ink-400">Signed By</dt>
                    <dd className="mt-0.5 font-bold text-navy-900">
                      {project.portalData.signedByName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink-400">Designation</dt>
                    <dd className="mt-0.5 font-bold text-navy-900">
                      {project.portalData.signedByRole}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink-400">Signed At (UTC)</dt>
                    <dd className="mt-0.5 font-mono text-navy-900">
                      {project.portalData.signedAt}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink-400">Session IP</dt>
                    <dd className="mt-0.5 font-mono text-navy-900">
                      {project.portalData.signerIp}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-semibold text-ink-400">SHA-256 Audit Hash</dt>
                    <dd className="mt-0.5 break-all font-mono text-[11px] text-navy-900">
                      {project.portalData.signatureHash}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <form onSubmit={handleSignSubmit} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-navy-900">
                    Electronic Signature &amp; Approval
                  </h3>
                  <div className="inline-flex rounded-lg border border-ivory-300 bg-ivory-100 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setSignMode("draw")}
                      className={`rounded-md px-3 py-1 transition-colors ${
                        signMode === "draw" ? "bg-white text-navy-900 shadow-xs" : "text-ink-600"
                      }`}
                    >
                      Draw
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignMode("type")}
                      className={`rounded-md px-3 py-1 transition-colors ${
                        signMode === "type" ? "bg-white text-navy-900 shadow-xs" : "text-ink-600"
                      }`}
                    >
                      Type
                    </button>
                  </div>
                </div>

                {signMode === "draw" ? (
                  <div>
                    <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-ivory-300 bg-ivory-100/40">
                      <canvas
                        ref={canvasRef}
                        width={560}
                        height={160}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerLeave={handlePointerUp}
                        className="h-36 w-full cursor-crosshair touch-none"
                      />
                      {!hasDrawn && (
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-medium text-ink-400">
                          Draw your signature here with mouse or touch
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="mt-1.5 text-xs font-semibold text-ink-600 underline hover:text-navy-900"
                    >
                      Clear signature pad
                    </button>
                  </div>
                ) : (
                  <div>
                    <input
                      type="text"
                      value={typedName}
                      onChange={(e) => setTypedName(e.target.value)}
                      placeholder="Type your full signature"
                      className="w-full rounded-xl border border-ivory-300 bg-ivory-100/50 px-4 py-3 font-serif text-2xl italic text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-navy-900">
                      Legal Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-ivory-300 px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-900">
                      Title / Designation
                    </label>
                    <input
                      type="text"
                      value={signerRole}
                      onChange={(e) => setSignerRole(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-ivory-300 px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-600">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-ivory-300 text-gold-500"
                  />
                  <span>
                    I confirm I am authorized to approve this proposal on behalf of{" "}
                    <strong className="text-navy-900">{project.company}</strong> and agree to
                    bind this electronic signature with a SHA-256 timestamped audit record.
                  </span>
                </label>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={actionBusy}
                >
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span>{actionBusy ? "Signing & Locking..." : "Sign & Approve Proposal"}</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CHANGE REQUESTS */}
      {activeTab === "changes" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleChangeRequestSubmit}
            className="space-y-4 rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs lg:col-span-5"
          >
            <h3 className="font-heading text-lg font-bold text-navy-900">
              Request Scope or Logistics Change
            </h3>
            <div>
              <label className="block text-xs font-semibold text-navy-900">Category</label>
              <select
                value={crCategory}
                onChange={(e) => setCrCategory(e.target.value)}
                className="mt-1 w-full rounded-xl border border-ivory-300 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              >
                <option value="scope">Scope / Deliverables</option>
                <option value="venue">Venue / Logistics</option>
                <option value="av">AV &amp; Stage Production</option>
                <option value="headcount">Headcount / Catering</option>
                <option value="budget">Budget / Commercials</option>
                <option value="schedule">Schedule / Dates</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900">
                Change Details
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe the requested update (e.g., increase delegate seating from 250 to 320, add breakout room LED wall)..."
                value={crDescription}
                onChange={(e) => setCrDescription(e.target.value)}
                className="mt-1 w-full rounded-xl border border-ivory-300 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="md" className="w-full" disabled={actionBusy}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{actionBusy ? "Submitting..." : "Submit Change Request"}</span>
            </Button>
          </form>

          <div className="space-y-3 rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs lg:col-span-7">
            <h3 className="font-heading text-lg font-bold text-navy-900">
              Change Request History
            </h3>
            {project.changeRequests.length === 0 ? (
              <p className="rounded-xl bg-ivory-100 p-5 text-sm text-ink-600">
                No change requests submitted yet. Use the form to request any scope, venue,
                AV, or schedule revisions.
              </p>
            ) : (
              <div className="space-y-3">
                {project.changeRequests.map((cr, idx) => (
                  <div
                    key={`${cr.id || idx}`}
                    className="rounded-xl border border-ivory-200 bg-ivory-100/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-navy-900/10 px-2.5 py-0.5 text-[11px] font-bold uppercase text-navy-900">
                        {cr.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600">
                        {cr.status === "completed" || cr.status === "approved" ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {cr.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-navy-900">{cr.description}</p>
                    {cr.requestedAt && (
                      <p className="mt-1 text-[11px] text-ink-400">
                        Requested by {cr.requestedBy || project.name} • {cr.requestedAt}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: E-OFFICE FILE & DOCUMENT MANAGEMENT */}
      {activeTab === "files" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleFileUpload}
            className="space-y-4 rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs lg:col-span-5"
          >
            <h3 className="font-heading text-lg font-bold text-navy-900">
              Upload File to E-Office Vault
            </h3>
            <div>
              <label className="block text-xs font-semibold text-navy-900">Document Title</label>
              <input
                type="text"
                placeholder="e.g. Brand Logo Pack or Floor Plan"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-ivory-300 px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900">Document Type</label>
              <select
                value={uploadDocType}
                onChange={(e) => setUploadDocType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-ivory-300 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              >
                <option value="client-asset">Client Asset / Brief</option>
                <option value="proposal">Proposal / Deck</option>
                <option value="contract">Contract / MSA</option>
                <option value="invoice">GST Invoice / PO</option>
                <option value="floor-plan">Floor Plan / Run Sheet</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900">Select File</label>
              <input
                type="file"
                required
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                className="mt-1 block w-full text-xs text-ink-600 file:mr-3 file:rounded-lg file:border-0 file:bg-navy-900/10 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-navy-900 hover:file:bg-navy-900/15"
              />
            </div>
            <Button type="submit" variant="primary" size="md" className="w-full" disabled={actionBusy}>
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{actionBusy ? "Uploading..." : "Upload Document"}</span>
            </Button>
          </form>

          <div className="space-y-3 rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs lg:col-span-7">
            <h3 className="font-heading text-lg font-bold text-navy-900">
              Project Document Repository
            </h3>
            {project.documents.length === 0 ? (
              <p className="rounded-xl bg-ivory-100 p-5 text-sm text-ink-600">
                No documents uploaded yet. Upload your event brief, brand guidelines, or PO,
                and Maagoi&apos;s team will share proposals, floor plans, and GST invoices here.
              </p>
            ) : (
              <div className="space-y-2.5">
                {project.documents.map((doc, idx) => (
                  <div
                    key={`${doc.id || idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-ivory-200 bg-ivory-100/60 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold text-navy-900">{doc.title}</p>
                        <p className="text-[11px] text-ink-400">
                          {doc.docType} • {doc.uploadedBy}
                        </p>
                      </div>
                    </div>
                    {doc.url && (
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-ivory-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:border-gold-500 hover:text-gold-600"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
