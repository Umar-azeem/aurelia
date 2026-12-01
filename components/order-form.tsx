"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  ShieldCheck,
  Upload,
  X,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import { Eyebrow } from "@/components/site-shell";

const CONTACT_EMAIL = "irina.notary@gmail.com";
const CONTACT_PHONE = "(650) 291-1514";
const CONTACT_PHONE_HREF = "tel:6502911514";

const steps = ["Service", "Your details", "Service details", "Documents", "Review"];

type FormValues = {
  service: string;
  name: string;
  email: string;
  phone: string;
  language: string;
  location: string;
  date: string;
  time: string;
  signatures: string;
  documents: string;
  country: string;
  docType: string;
  pickup: string;
  delivery: string;
  notes: string;
};

type UploadedFile = {
  name: string;
  url: string;
};

const initial: FormValues = {
  service: "",
  name: "",
  email: "",
  phone: "",
  language: "English",
  location: "",
  date: "",
  time: "",
  signatures: "1",
  documents: "1",
  country: "",
  docType: "",
  pickup: "",
  delivery: "",
  notes: "",
};

export function OrderForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initial);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = (key: keyof FormValues, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleUploadSuccess = (result: any) => {
    console.log("Cloudinary upload result:", result); // Check your browser console!
    
    if (result?.info && typeof result.info !== "string") {
      const newFile: UploadedFile = {
        name: result.info.original_filename || "document",
        url: result.info.secure_url,
      };
      setFiles((current) => [...current, newFile].slice(0, 5));
      setUploading(false);
      setError("");
    }
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, i) => i !== index));
  };

  const canContinue = () => {
    if (step === 0 && !form.service) return false;
    if (
      step === 1 &&
      (!form.name || !form.email || !form.phone || !form.location)
    )
      return false;
    if (
      step === 2 &&
      (form.service === "Mobile Notary"
        ? !form.date || !form.time
        : !form.country || !form.docType || !form.pickup || !form.delivery)
    )
      return false;
    
    // If Apostille, they MUST upload a file
    if (step === 3 && form.service === "Apostille" && files.length === 0)
      return false;
      
    return true;
  };

  const next = () => {
    if (!canContinue()) {
      setError(
        step === 3 && form.service === "Apostille"
          ? "Please upload the signature page before continuing."
          : "Please complete the required fields before continuing.",
      );
      return;
    }
    setError("");
    setStep((value) => Math.min(4, value + 1));
  };

  const price =
    form.service === "Apostille"
      ? 400 + Math.max(0, Number(form.documents) - 2) * 20
      : Number(form.signatures) > 8
        ? 200
        : 100;

  const submit = () => {
    // 1. Check if files exist. If they do, create a list of links.
    const fileLinks =
      files.length > 0
        ? files.map((f) => `- ${f.name}: ${f.url}`).join("\n")
        : "None";

    // 2. Inject the links into the email body
    const emailBody = `
New Order Request
---------------------------------
Service: ${form.service}
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Language: ${form.language}

Location: ${form.service === "Apostille" ? form.pickup : form.location}
${
  form.service === "Mobile Notary"
    ? `Date: ${form.date} at ${form.time}\nSignatures: ${form.signatures}`
    : `Documents: ${form.documents} (${form.docType})\nDestination: ${form.country}\nDelivery: ${form.delivery}`
}

Notes: ${form.notes || "None"}

--- ATTACHED DOCUMENT LINKS ---
${fileLinks}

Estimated Price: $${price}
---------------------------------
    `.trim();

    // 3. Open the email app
    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=New Order: ${
      form.service
    } for ${form.name}&body=${encodeURIComponent(emailBody)}`;
    
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  if (submitted)
    return (
      <section className="order-card success-card reveal">
        <div className="success-icon">
          <Check />
        </div>
        <p className="eyebrow">
          <span /> REQUEST PREPARED
        </p>
        <h2>Thank you, {form.name.split(" ")[0]}.</h2>
        <p>
          Your email client has been opened with your order details and document links addressed to{" "}
          <strong>{CONTACT_EMAIL}</strong>.
          <br />
          <br />
          If it did not open automatically, please send your request to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-bold">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <div className="notice mt-6">
          <ShieldCheck size={18} />
          <span>
            <strong>Note:</strong> Your document links have been included in the email body. Just click <strong>Send</strong> in your email app.
          </span>
        </div>
        <Link className="button button-dark mt-6" href="/">
          Return home <ArrowRight size={16} />
        </Link>
      </section>
    );

  return (
    <>
      <section className="order-layout reveal">
        <aside className="order-aside">
          <p className="eyebrow">
            <span /> A MORE CONSIDERED WAY
          </p>
          <h2>Clarity, from the very first step.</h2>
          <p>
            Tell us what you need. We&apos;ll help you understand the next steps
            and confirm availability.
          </p>
          <div className="order-aside-note">
            <ShieldCheck size={18} />
            <span>
              Your information and document links will be compiled into an email draft sent securely to our team.
            </span>
          </div>
          <p className="aside-contact">
            Questions? <a href={`mailto:${CONTACT_EMAIL}`}>Get in touch</a>
          </p>
        </aside>

        <div className="order-card">
          <div className="stepper" aria-label={`Step ${step + 1} of 5`}>
            {steps.map((label, index) => (
              <div
                className={`step ${index <= step ? "active" : ""}`}
                key={label}
              >
                <span>
                  {index < step ? <Check size={13} /> : `0${index + 1}`}
                </span>
                <small>{label}</small>
              </div>
            ))}
          </div>
          <div className="progress-track">
            <i style={{ width: `${(step + 1) * 20}%` }} />
          </div>

          {/* STEP 0 */}
          {step === 0 && (
            <div className="form-step">
              <p className="eyebrow">
                <span /> STEP 01
              </p>
              <h2>How can we help?</h2>
              <p className="form-intro">
                Choose the service that best fits your needs.
              </p>
              <div className="choice-grid">
                <button
                  type="button"
                  className={`choice-card ${
                    form.service === "Mobile Notary" ? "selected" : ""
                  }`}
                  onClick={() => set("service", "Mobile Notary")}
                >
                  <span className="choice-icon">
                    <FileText />
                  </span>
                  <strong>Mobile Notary</strong>
                  <small>We meet you, wherever you are.</small>
                  <b>From $100</b>
                </button>
                <button
                  type="button"
                  className={`choice-card ${
                    form.service === "Apostille" ? "selected" : ""
                  }`}
                  onClick={() => set("service", "Apostille")}
                >
                  <span className="choice-icon">
                    <ShieldCheck />
                  </span>
                  <strong>Apostille</strong>
                  <small>Document authentication, handled.</small>
                  <b>From $400</b>
                </button>
              </div>
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="form-step">
              <p className="eyebrow">
                <span /> STEP 02
              </p>
              <h2>First, a little about you.</h2>
              <p className="form-intro">
                We use these details to coordinate your service.
              </p>
              <div className="field-grid">
                <Field label="Full name" required>
                  <input
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Your full name"
                  />
                </Field>
                <Field label="Email address" required>
                  <input
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label="Phone number" required>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="(415) 555-0123"
                  />
                </Field>
                <Field label="Preferred language">
                  <select
                    value={form.language}
                    onChange={(e) => set("language", e.target.value)}
                  >
                    <option>English</option>
                    <option>Español</option>
                    <option>Русский</option>
                  </select>
                </Field>
                <Field label="Service location" required wide>
                  <input
                    autoComplete="street-address"
                    value={form.location}
                    onChange={(e) => set("location", e.target.value)}
                    placeholder="City or service address"
                  />
                </Field>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="form-step">
              <p className="eyebrow">
                <span /> STEP 03
              </p>
              <h2>
                {form.service === "Mobile Notary"
                  ? "Let's find a time."
                  : "Tell us about your documents."}
              </h2>
              <p className="form-intro">
                A few details help us prepare for your service.
              </p>
              {form.service === "Mobile Notary" ? (
                <div className="field-grid">
                  <Field label="Preferred date" required>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => set("date", e.target.value)}
                    />
                  </Field>
                  <Field label="Preferred time" required>
                    <select
                      value={form.time}
                      onChange={(e) => set("time", e.target.value)}
                    >
                      <option value="">Select a time</option>
                      {[
                        "6:00 AM",
                        "8:00 AM",
                        "10:00 AM",
                        "12:00 PM",
                        "2:00 PM",
                        "4:00 PM",
                        "6:00 PM",
                        "8:00 PM",
                        "10:00 PM",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Number of signatures">
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={form.signatures}
                      onChange={(e) => set("signatures", e.target.value)}
                    />
                  </Field>
                  <Field label="Service address">
                    <input
                      value={form.location}
                      onChange={(e) => set("location", e.target.value)}
                      placeholder="Address for appointment"
                    />
                  </Field>
                  <Field label="Additional instructions" wide>
                    <textarea
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      placeholder="Anything we should know?"
                      rows={3}
                    />
                  </Field>
                </div>
              ) : (
                <div className="field-grid">
                  <Field label="Number of documents" required>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={form.documents}
                      onChange={(e) => set("documents", e.target.value)}
                    />
                  </Field>
                  <Field label="Destination country" required>
                    <input
                      value={form.country}
                      onChange={(e) => set("country", e.target.value)}
                      placeholder="Country of use"
                    />
                  </Field>
                  <Field label="Document type" required>
                    <select
                      value={form.docType}
                      onChange={(e) => set("docType", e.target.value)}
                    >
                      <option value="">Select a document</option>
                      {[
                        "Birth certificate",
                        "Marriage certificate",
                        "Power of attorney",
                        "Diploma or transcript",
                        "Business document",
                        "Other",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Pickup address" required>
                    <input
                      value={form.pickup}
                      onChange={(e) => set("pickup", e.target.value)}
                      placeholder="Street address"
                    />
                  </Field>
                  <Field label="Delivery address" required>
                    <input
                      value={form.delivery}
                      onChange={(e) => set("delivery", e.target.value)}
                      placeholder="Street address"
                    />
                  </Field>
                  <Field label="Additional instructions" wide>
                    <textarea
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      placeholder="Anything we should know?"
                      rows={3}
                    />
                  </Field>
                </div>
              )}
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="form-step">
              <p className="eyebrow">
                <span /> STEP 04
              </p>
              <h2>
                {form.service === "Apostille"
                  ? "Upload your signature page."
                  : "A note about your documents."}
              </h2>
              <p className="upload-copy">
                {form.service === "Apostille" ? (
                  <>
                    Please upload an image of the signature page only, so your
                    Apostille can be properly processed.
                    <br />
                    <br />
                    For privacy reasons, you may omit personal information and
                    upload only the portion of the document containing the
                    signature line that requires notarization.
                  </>
                ) : (
                  <>
                    Upload any documents you'd like us to review ahead of your
                    appointment. A scanned copy or clear photo is fine.
                  </>
                )}
              </p>

              <div className="upload-box">
                <CldUploadWidget
                  uploadPreset="aurelia_unsigned"
                  onSuccess={handleUploadSuccess}
                  onOpen={() => setUploading(true)}
                  onClose={() => setUploading(false)}
                >
                  {({ open }) => (
                    <button
                      type="button"
                      onClick={() => open()}
                      disabled={uploading}
                      className="flex flex-col items-center gap-1 bg-transparent border-0 cursor-pointer p-0"
                    >
                      <span className="upload-icon">
                        <Upload />
                      </span>
                      <strong>
                        {uploading
                          ? "Uploading..."
                          : form.service === "Apostille"
                            ? "Upload the signature page"
                            : "Upload files"}
                      </strong>
                      <small>PDF, JPG, PNG, WEBP · up to 5 files</small>
                    </button>
                  )}
                </CldUploadWidget>
              </div>

              {files.length > 0 && (
                <ul className="file-list">
                  {files.map((file, index) => (
                    <li key={`${file.url}-${index}`}>
                      <FileText size={16} />
                      <span>{file.name}</span>
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--burgundy)] underline text-xs"
                      >
                        View
                      </a>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => removeFile(index)}
                      >
                        <X size={15} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="notice">
                <ShieldCheck size={18} />
                <span>
                  <strong>Note:</strong> Your files are uploaded securely. The links will be included in the email.
                </span>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="form-step">
              <p className="eyebrow">
                <span /> STEP 05
              </p>
              <h2>Review your request.</h2>
              <p className="form-intro">
                Please check the details before preparing your request.
              </p>
              <div className="review-list">
                <Review label="Service" value={form.service} />
                <Review label="Name" value={form.name} />
                <Review label="Email" value={form.email} />
                <Review label="Phone" value={form.phone} />
                <Review label="Language" value={form.language} />
                <Review
                  label="Location"
                  value={
                    form.service === "Apostille" ? form.pickup : form.location
                  }
                />
                <Review
                  label={
                    form.service === "Apostille" ? "Documents" : "Signatures"
                  }
                  value={
                    form.service === "Apostille"
                      ? `${form.documents} · ${form.country}`
                      : `${form.signatures} signatures · ${form.date} at ${form.time}`
                  }
                />
                <Review
                  label="Attachments"
                  value={files.length ? `${files.length} file(s) uploaded` : "None"}
                />
                <div className="review-total">
                  <span>Estimated service price</span>
                  <strong>${price}</strong>
                </div>
              </div>
              <p className="fine-print">
                Final availability and pricing are confirmed by the provider.
                Apostille processing times depend on document eligibility and
                public agency processing. The advertised 24-hour turnaround is
                not guaranteed and depends on eligibility and government
                processing.
              </p>
            </div>
          )}

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-actions">
            {step > 0 && (
              <button
                type="button"
                className="button button-light"
                onClick={() => {
                  setError("");
                  setStep((value) => value - 1);
                }}
              >
                <ArrowLeft size={15} /> Back
              </button>
            )}
            {step < 4 ? (
              <button
                type="button"
                className="button button-dark"
                onClick={next}
              >
                Continue <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="button button-dark"
                onClick={submit}
              >
                Prepare My Request <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT & LOCATION SECTION */}
      <section className="max-w-[1080px] mx-auto mt-20 reveal">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-[#fdfbf7] border border-[#e9e2d7] p-8 md:p-12">
          <div>
            <Eyebrow>GET IN TOUCH</Eyebrow>
            <h2 className="mb-6 font-serif text-3xl">San Francisco</h2>

            <ul className="space-y-4 text-sm text-[var(--muted)]">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-[var(--burgundy)]" />
                <span>San Francisco Bay Area, CA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[var(--burgundy)]" />
                <a
                  href={CONTACT_PHONE_HREF}
                  className="hover:text-[var(--burgundy)] transition-colors"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[var(--burgundy)]" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[var(--burgundy)] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-[var(--paper-deep)] border border-[var(--line)] flex flex-col items-center justify-center p-8 text-center min-h-[250px] anim-fade-left">
            <MapPin size={32} className="text-[var(--gold)] mb-4" />
            <h3 className="text-xl mb-2">Serving the Bay Area</h3>
            <p className="text-xs text-[var(--muted)] max-w-[200px]">
              Mobile notary services available across San Francisco, San Mateo,
              and nearby counties.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  wide,
  children,
}: {
  label: string;
  required?: boolean;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`field ${wide ? "field-wide" : ""}`}>
      <span>
        {label}
        {required && <i> *</i>}
      </span>
      {children}
    </label>
  );
}

function Review({ label, value }: { label: string; value: string }) {
  return (
    <div className="review-row">
      <span>{label}</span>
      <strong>{value || "—"}</strong>
    </div>
  );
}