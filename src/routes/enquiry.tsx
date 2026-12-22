import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PRODUCTS } from "@/lib/products";
import { supabase } from "@/lib/supabase";
import {
  Send,
  CheckCircle2,
  Building2,
  ClipboardList,
  Package,
  ArrowLeft,
  ShieldCheck,
  Clock,
  Globe2,
  MessageCircle,
} from "lucide-react";
import { z } from "zod";

export const Route = createFileRoute("/enquiry")({
  validateSearch: (search) =>
    z
      .object({
        product: z.string().optional(),
      })
      .parse(search),
  head: () => ({
    meta: [
      { title: "Bulk Enquiry & RFQ — Vel Trading Agency" },
      {
        name: "description",
        content:
          "Submit a Request for Quotation (RFQ) for wholesale or export orders.",
      },
    ],
  }),
  component: Enquiry,
});

const INITIAL_FORM = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  qty: "",
  incoterm: "FOB",
  packaging: "Standard Export (PP / Jute)",
  message: "",
  destination: "",
};

function Enquiry() {
  const { product: preselectedProduct } = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    product: preselectedProduct || "",
  });

  const onChange =
    (k: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (supabase) {
        const { error: insertError } = await supabase.from("enquiries").insert({
          name: form.name.trim(),
          company: form.company.trim() || null,
          email: form.email.trim(),
          phone: form.phone.trim(),
          destination: form.destination.trim() || null,
          product: form.product,
          qty: form.qty.trim(),
          message:
            [
              `Incoterm: ${form.incoterm}`,
              `Packaging: ${form.packaging}`,
              form.message.trim(),
            ]
              .filter(Boolean)
              .join("\n") || null,
        });

        if (insertError) {
          throw new Error(insertError.message || "Failed to submit enquiry.");
        }
      }

      const text =
        `*BULK ENQUIRY / RFQ*\n\n` +
        `*Business Details:*\n` +
        `Name: ${form.name}\n` +
        `Company: ${form.company || "N/A"}\n` +
        `Email: ${form.email}\n` +
        `Phone: ${form.phone}\n` +
        `Location: ${form.destination || "N/A"}\n\n` +
        `*Requirement:*\n` +
        `Product: ${form.product}\n` +
        `Quantity: ${form.qty}\n` +
        `Incoterm: ${form.incoterm}\n` +
        `Packaging: ${form.packaging}\n\n` +
        `*Notes:*\n${form.message || "None"}`;

      window.open(
        `https://wa.me/918124675463?text=${encodeURIComponent(text)}`,
        "_blank",
      );
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit enquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary/30 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-8 hover:opacity-80 transition-opacity"
        >
          <ArrowLeft className="size-4" /> Return to Catalogue
        </Link>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Globe2 className="size-3.5" /> Global Trading Portal
          </div>
          <h1 className="text-display text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
            Bulk Enquiry &amp; RFQ
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Submit a Request for Quotation for wholesale or export orders. Our
            export specialists respond with a custom commercial offer within 24
            hours.
          </p>
        </header>

        {sent ? (
          <div className="bg-card border-2 border-primary/20 rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden max-w-2xl mx-auto">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <CheckCircle2 className="size-64" />
            </div>
            <div className="relative z-10">
              <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="size-10 text-primary" />
              </div>
              <h2 className="text-display text-3xl font-bold mb-3">
                RFQ Successfully Generated
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Your enquiry for{" "}
                <span className="text-foreground font-bold">
                  {form.product}
                </span>{" "}
                has been prepared and forwarded to our trade desk.
              </p>

              <div className="bg-secondary/50 rounded-2xl p-6 text-left mb-8 max-w-md mx-auto border border-border">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                  Enquiry Summary
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Product:</span>
                    <span className="font-semibold text-right">
                      {form.product}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Quantity:</span>
                    <span className="font-semibold text-right">
                      {form.qty || "Not specified"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Incoterm:</span>
                    <span className="font-semibold text-right">
                      {form.incoterm}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">Destination:</span>
                    <span className="font-semibold text-right">
                      {form.destination || "Not specified"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSent(false);
                  setForm(INITIAL_FORM);
                }}
                className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold hover:opacity-90 shadow-xl shadow-primary/20 transition-all cursor-pointer"
              >
                Create New Requirement
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Main Form */}
            <form
              onSubmit={submit}
              className="lg:col-span-2 bg-card border border-border rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="p-6 sm:p-8 border-b border-border bg-secondary/40 flex items-center gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <ClipboardList className="size-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-bold text-lg">
                    Request for Quotation Form
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Fields marked * are mandatory for trade verification.
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-10 space-y-10">
                {/* Business Section */}
                <section>
                  <div className="flex items-center gap-2 mb-5 text-primary font-bold text-xs uppercase tracking-widest">
                    <Building2 className="size-4" /> 01. Business Information
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field
                      label="Contact Person *"
                      required
                      value={form.name}
                      onChange={onChange("name")}
                      placeholder="Your full name"
                    />
                    <Field
                      label="Company / Entity Name"
                      value={form.company}
                      onChange={onChange("company")}
                      placeholder="Business name"
                    />
                    <Field
                      label="Corporate Email *"
                      type="email"
                      required
                      value={form.email}
                      onChange={onChange("email")}
                      placeholder="email@company.com"
                    />
                    <Field
                      label="Phone / WhatsApp *"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={onChange("phone")}
                      placeholder="+91 ..."
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Delivery Destination / Port"
                        value={form.destination}
                        onChange={onChange("destination")}
                        placeholder="City, Country or Nearest Port (e.g., Jebel Ali, Rotterdam)"
                      />
                    </div>
                  </div>
                </section>

                {/* Requirement Section */}
                <section>
                  <div className="flex items-center gap-2 mb-5 text-primary font-bold text-xs uppercase tracking-widest">
                    <Package className="size-4" /> 02. Requirement Details
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <label className="block text-sm">
                      <span className="font-bold text-foreground/80 mb-2 block">
                        Product Selection *
                      </span>
                      <select
                        required
                        value={form.product}
                        onChange={onChange("product")}
                        className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                      >
                        <option value="">Choose a product catalogue item</option>
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Custom / Multiple Blends">
                          Custom / Multiple Blends
                        </option>
                      </select>
                    </label>

                    <Field
                      label="Target Quantity (Kg / Tons) *"
                      required
                      value={form.qty}
                      onChange={onChange("qty")}
                      placeholder="e.g., 500 Kg or 2 Metric Tons"
                    />

                    <label className="block text-sm">
                      <span className="font-bold text-foreground/80 mb-2 block">
                        Preferred Incoterm
                      </span>
                      <select
                        value={form.incoterm}
                        onChange={onChange("incoterm")}
                        className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                      >
                        <option value="FOB">FOB (Free On Board)</option>
                        <option value="CIF">
                          CIF (Cost, Insurance &amp; Freight)
                        </option>
                        <option value="EXW">EXW (Ex Works)</option>
                        <option value="CNF">CNF (Cost &amp; Freight)</option>
                      </select>
                    </label>

                    <label className="block text-sm">
                      <span className="font-bold text-foreground/80 mb-2 block">
                        Packaging Preference
                      </span>
                      <select
                        value={form.packaging}
                        onChange={onChange("packaging")}
                        className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                      >
                        <option value="Standard Export (PP / Jute)">
                          Standard Export (PP / Jute)
                        </option>
                        <option value="Vacuum Sealed">Vacuum Sealed</option>
                        <option value="Retail / Private Label">
                          Retail / Private Label
                        </option>
                        <option value="Custom Bulk">Custom Bulk</option>
                      </select>
                    </label>

                    <div className="sm:col-span-2">
                      <label className="block text-sm">
                        <span className="font-bold text-foreground/80 mb-2 block">
                          Special Instructions / Grade Requirements
                        </span>
                        <textarea
                          value={form.message}
                          onChange={onChange("message")}
                          rows={4}
                          placeholder="Specify moisture levels, botanical grades, certifications (ISO/FSSAI/APEDA), or target delivery timeline."
                          className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                        />
                      </label>
                    </div>
                  </div>
                </section>

                {error && (
                  <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive font-medium">
                    {error}
                  </div>
                )}

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-muted-foreground max-w-sm">
                    By submitting this RFQ, you agree to our trade terms and
                    export compliance standards.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 shadow-lg shadow-primary/20 transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {submitting
                      ? "Submitting..."
                      : "Generate Quotation Request"}
                    <Send className="size-4" />
                  </button>
                </div>
              </div>
            </form>

            {/* Right Sidebar: Live Summary & Trade Info */}
            <aside className="space-y-6 lg:sticky lg:top-8">
              <div className="bg-card border border-border rounded-3xl p-6 shadow-md">
                <h3 className="font-bold text-base mb-4">Live RFQ Preview</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3 py-2 border-b border-border/60">
                    <span className="text-muted-foreground">Product</span>
                    <span className="font-semibold text-right truncate max-w-[180px]">
                      {form.product || "Not selected"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-2 border-b border-border/60">
                    <span className="text-muted-foreground">Quantity</span>
                    <span className="font-semibold text-right">
                      {form.qty || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-2 border-b border-border/60">
                    <span className="text-muted-foreground">Incoterm</span>
                    <span className="font-semibold text-right">
                      {form.incoterm}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <span className="text-muted-foreground">Destination</span>
                    <span className="font-semibold text-right truncate max-w-[180px]">
                      {form.destination || "—"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-3xl p-6 shadow-md space-y-4">
                <h3 className="font-bold text-base">Why Trade With Vel</h3>
                <div className="flex items-start gap-3 text-sm">
                  <Clock className="size-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">24-Hour Quote Turnaround</p>
                    <p className="text-xs text-muted-foreground">
                      Dedicated export desk for wholesale &amp; container loads.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <ShieldCheck className="size-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Export-Grade Compliance</p>
                    <p className="text-xs text-muted-foreground">
                      Phytosanitary, lab-tested moisture &amp; grade reports.
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/918124675463"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border bg-secondary/50 hover:bg-secondary text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="size-4 text-primary" />
                  Direct WhatsApp Desk
                </a>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function Field(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label: string },
) {
  const { label, ...rest } = props;
  return (
    <label className="block text-sm">
      <span className="font-bold text-foreground/80 mb-2 block">{label}</span>
      <input
        {...rest}
        className="w-full h-12 rounded-xl border border-border bg-background px-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
      />
    </label>
  );
}
