"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, ChevronLeft, ChevronRight, MessageCircle, Send, Upload } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  BUDGET_RANGES,
  COMMERCIAL_CATEGORIES,
  CONTACT_METHODS,
  DESIGN_STYLES,
  HOME_CATEGORIES,
  OFFICE_CATEGORIES,
  PROJECT_TYPES,
} from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

// ── Validation schema ──────────────────────────────────────────────────
const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  city: z.string().min(2, "Please enter your city"),

  projectType: z.enum(PROJECT_TYPES, {
    required_error: "Please select a project type",
  }),
  category: z.string().min(1, "Please select a furniture category"),
  roomType: z.string().min(2, "Please select or describe the room/space"),
  dimensions: z.string().optional(),
  quantity: z.coerce
    .number({ invalid_type_error: "Enter a quantity" })
    .min(1, "Quantity must be at least 1"),
  designStyle: z.string().min(1, "Please select a design style"),
  materials: z.string().min(2, "Please select preferred materials/finish"),
  budget: z.string().min(1, "Please select a budget range"),

  description: z
    .string()
    .min(10, "Please describe your project (at least 10 characters)"),
  completionDate: z.string().optional(),
  contactMethod: z.enum(CONTACT_METHODS, {
    required_error: "Please choose a contact method",
  }),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

const STEPS = ["Your Details", "Furniture Requirements", "Project Details"] as const;

const CATEGORY_OPTIONS: Record<string, readonly string[]> = {
  Home: HOME_CATEGORIES,
  Office: OFFICE_CATEGORIES,
  Commercial: COMMERCIAL_CATEGORIES,
  Other: [...HOME_CATEGORIES, ...OFFICE_CATEGORIES, ...COMMERCIAL_CATEGORIES],
};

const STEP_FIELDS: (keyof EnquiryFormData)[][] = [
  ["fullName", "phone", "email", "city"],
  ["projectType", "category", "roomType", "dimensions", "quantity", "designStyle", "materials", "budget"],
  ["description", "completionDate", "contactMethod"],
];

const inputClass = (hasError: boolean) =>
  cn(
    "w-full border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-stone/70 focus:outline-none focus:ring-2 focus:ring-oak/60",
    hasError ? "border-red-500" : "border-charcoal/15"
  );

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  );
}

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-charcoal">
      {children}
      {required ? <span className="ml-0.5 text-red-500" aria-hidden="true">*</span> : null}
    </label>
  );
}

type Status = "idle" | "submitting" | "success" | "error";

export default function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      city: "",
      projectType: undefined,
      category: "",
      roomType: "",
      dimensions: "",
      quantity: 1,
      designStyle: "",
      materials: "",
      budget: "",
      description: "",
      completionDate: "",
      contactMethod: undefined,
    },
  });

  const projectType = watch("projectType");
  const categoryOptions = CATEGORY_OPTIONS[projectType ?? "Other"] ?? CATEGORY_OPTIONS.Other;

  const goNext = async () => {
    const valid = await trigger(STEP_FIELDS[step] as (keyof EnquiryFormData)[]);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  // ── Submission ────────────────────────────────────────────────────
  // TODO: implement your submission logic (API route, email service,
  // CRM, etc.). Until a backend is connected, no success message is
  // shown — the user is directed to WhatsApp instead.
  const onSubmit = async (data: EnquiryFormData) => {
    setStatus("submitting");
    try {
      console.log("Enquiry payload (demo — not sent anywhere):", data);
      // Example once backend exists:
      // const res = await fetch("/api/enquiries", { method: "POST", body: JSON.stringify(data) });
      // if (!res.ok) throw new Error("Request failed");
      // setStatus("success");
      throw new Error("Submission endpoint not configured");
    } catch {
      setStatus("error");
    }
  };

  const startOver = () => {
    reset();
    setStep(0);
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <section id="enquiry" className="bg-ivory">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-olive/15">
            <Check className="h-8 w-8 text-olive" />
          </span>
          <h2 className="mt-6 font-serif text-3xl text-charcoal">Thank You!</h2>
          <p className="mt-3 leading-relaxed text-stone">
            Your enquiry has been received. Our design team will review your
            requirements and get back to you shortly.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button onClick={startOver} variant="outline">
              Submit Another Enquiry
            </Button>
            <ButtonLink href={WHATSAPP_URL} variant="whatsapp" external>
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="enquiry" className="bg-ivory">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Start Your Project"
          title="Let's Build Something Made for You"
          description="Tell us about your space and what you have in mind. The more detail you share, the more accurate your quotation will be."
        />

        {/* Progress indicator */}
        <ol aria-label="Form progress" className="mb-10 flex items-center">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium",
                    i < step
                      ? "border-olive bg-olive text-ivory"
                      : i === step
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-charcoal/25 text-charcoal/50"
                  )}
                >
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-xs sm:block",
                    i === step ? "font-medium text-charcoal" : "text-stone"
                  )}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-2 mb-0 h-px flex-1 sm:mb-5",
                    i < step ? "bg-charcoal" : "bg-charcoal/20"
                  )}
                />
              ) : null}
            </li>
          ))}
        </ol>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="bg-white p-6 shadow-soft sm:p-10">
          {step === 0 && (
            <fieldset className="grid gap-6 sm:grid-cols-2">
              <legend className="sr-only">Step 1: Your details</legend>
              <div>
                <Label htmlFor="fullName" required>Full Name</Label>
                <input id="fullName" type="text" autoComplete="name" placeholder="Your name"
                  className={inputClass(!!errors.fullName)} {...register("fullName")} />
                <FieldError message={errors.fullName?.message} />
              </div>
              <div>
                <Label htmlFor="phone" required>Phone Number</Label>
                <input id="phone" type="tel" autoComplete="tel" placeholder="+91 ..."
                  className={inputClass(!!errors.phone)} {...register("phone")} />
                <FieldError message={errors.phone?.message} />
              </div>
              <div>
                <Label htmlFor="email">Email Address (optional)</Label>
                <input id="email" type="email" autoComplete="email" placeholder="you@example.com"
                  className={inputClass(!!errors.email)} {...register("email")} />
                <FieldError message={errors.email?.message} />
              </div>
              <div>
                <Label htmlFor="city" required>City / Service Location</Label>
                <input id="city" type="text" placeholder="Where is the project?"
                  className={inputClass(!!errors.city)} {...register("city")} />
                <FieldError message={errors.city?.message} />
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="grid gap-6 sm:grid-cols-2">
              <legend className="sr-only">Step 2: Furniture requirements</legend>
              <div>
                <Label htmlFor="projectType" required>Project Type</Label>
                <Controller
                  control={control}
                  name="projectType"
                  render={({ field }) => (
                    <select id="projectType" className={inputClass(!!errors.projectType)}
                      value={field.value ?? ""}
                      onChange={(e) => { field.onChange(e); }}>
                      <option value="" disabled>Select project type</option>
                      {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  )}
                />
                <FieldError message={errors.projectType?.message} />
              </div>
              <div>
                <Label htmlFor="category" required>Furniture Category</Label>
                <select id="category" className={inputClass(!!errors.category)} {...register("category")}>
                  <option value="" disabled>Select category</option>
                  {categoryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <FieldError message={errors.category?.message} />
              </div>
              <div>
                <Label htmlFor="roomType" required>Room / Space Type</Label>
                <input id="roomType" type="text" placeholder="e.g. Master bedroom, reception"
                  className={inputClass(!!errors.roomType)} {...register("roomType")} />
                <FieldError message={errors.roomType?.message} />
              </div>
              <div>
                <Label htmlFor="quantity" required>Quantity</Label>
                <input id="quantity" type="number" min={1}
                  className={inputClass(!!errors.quantity)} {...register("quantity")} />
                <FieldError message={errors.quantity?.message} />
              </div>
              <div>
                <Label htmlFor="dimensions">Approximate Dimensions (optional)</Label>
                <input id="dimensions" type="text" placeholder="e.g. 8ft × 7ft × 2ft"
                  className={inputClass(!!errors.dimensions)} {...register("dimensions")} />
              </div>
              <div>
                <Label htmlFor="designStyle" required>Preferred Design Style</Label>
                <select id="designStyle" className={inputClass(!!errors.designStyle)} {...register("designStyle")}>
                  <option value="" disabled>Select style</option>
                  {DESIGN_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <FieldError message={errors.designStyle?.message} />
              </div>
              <div>
                <Label htmlFor="materials" required>Preferred Materials / Finish</Label>
                <input id="materials" type="text" placeholder="e.g. Walnut with matte laminate"
                  className={inputClass(!!errors.materials)} {...register("materials")} />
                <FieldError message={errors.materials?.message} />
              </div>
              <div>
                <Label htmlFor="budget" required>Estimated Budget Range</Label>
                <select id="budget" className={inputClass(!!errors.budget)} {...register("budget")}>
                  <option value="" disabled>Select budget range</option>
                  {BUDGET_RANGES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <FieldError message={errors.budget?.message} />
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="grid gap-6">
              <legend className="sr-only">Step 3: Project details</legend>
              <div>
                <Label htmlFor="description" required>Brief Project Description</Label>
                <textarea id="description" rows={4}
                  placeholder="Tell us about your space, what you need, and anything else we should know..."
                  className={inputClass(!!errors.description)} {...register("description")} />
                <FieldError message={errors.description?.message} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <Label htmlFor="completionDate">Expected Completion Date (optional)</Label>
                  <input id="completionDate" type="date"
                    className={inputClass(false)} {...register("completionDate")} />
                </div>
                <div>
                  <Label htmlFor="contactMethod" required>Preferred Contact Method</Label>
                  <Controller
                    control={control}
                    name="contactMethod"
                    render={({ field }) => (
                      <select id="contactMethod" className={inputClass(!!errors.contactMethod)}
                        value={field.value ?? ""} onChange={field.onChange}>
                        <option value="" disabled>Select contact method</option>
                        {CONTACT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                      </select>
                    )}
                  />
                  <FieldError message={errors.contactMethod?.message} />
                </div>
              </div>
              <div>
                <Label htmlFor="referenceUpload">Reference Images / Sketches (optional)</Label>
                <label
                  htmlFor="referenceUpload"
                  className="flex cursor-pointer items-center gap-3 border border-dashed border-charcoal/25 bg-ivory px-4 py-4 text-sm text-stone transition-colors hover:border-bronze"
                >
                  <Upload className="h-4 w-4 text-bronze" />
                  Upload support is coming soon — you can also share images on WhatsApp.
                </label>
                <input id="referenceUpload" type="file" className="sr-only" disabled
                  aria-describedby="referenceUpload" />
              </div>
            </fieldset>
          )}

          {/* Error notice */}
          {status === "error" ? (
            <div role="alert" className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              Online submission isn&apos;t enabled yet — please use the WhatsApp
              button below and we&apos;ll respond to your enquiry there.
            </div>
          ) : null}

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between gap-3">
            {step > 0 ? (
              <Button type="button" variant="outline" onClick={goBack}>
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={goNext}>
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" loading={status === "submitting"}>
                <Send className="h-4 w-4" /> Submit Enquiry
              </Button>
            )}
          </div>
        </form>

        {/* WhatsApp alternative */}
        <div className="mt-8 flex flex-col items-center gap-3 border border-charcoal/10 bg-sand/50 px-6 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-charcoal">
            Prefer to talk it through? Message us directly on WhatsApp.
          </p>
          <ButtonLink href={WHATSAPP_URL} variant="whatsapp" external>
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
