import { useId, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ImageUploader, type UploadedImage } from "@/components/ImageUploader";
import { Scout } from "@/components/Scout";
import { btnGhost, btnLg, btnPrimary, fieldArea, fieldControl } from "@/lib/styles";

export type ReportMode = "lost" | "found";

export type ReportFormValues = {
  itemName: string;
  category: string;
  description: string;
  location: string;
  dateTime: string;
  building: string;
  contactPreference: string;
  notes: string;
};

const CATEGORIES = [
  "Bags & backpacks",
  "Wallets & cards",
  "Phones & electronics",
  "Keys",
  "Bottles & containers",
  "Books & stationery",
  "Clothing",
  "Jewellery",
  "Other",
];

const BUILDINGS = [
  "Central Library",
  "Humanities Block",
  "Engineering Block",
  "Science Block",
  "Student Centre",
  "Sports Complex",
  "Hostel Area",
  "Cafeteria",
  "Other",
];

const CONTACT = ["In-app message", "Campus email", "Phone number", "Campus help desk"];

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: (props: { id: string; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-1 text-[13px] font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-primary" aria-hidden>
            *
          </span>
        ) : (
          <span className="text-muted-foreground">(optional)</span>
        )}
      </label>
      <div className="mt-2">{children({ id, "aria-describedby": hint ? hintId : undefined })}</div>
      {hint && (
        <p id={hintId} className="mt-1.5 text-[12px] text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

export function ReportForm({ mode }: { mode: ReportMode }) {
  const navigate = useNavigate();
  const isLost = mode === "lost";
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState<ReportFormValues>({
    itemName: "",
    category: "",
    description: "",
    location: "",
    dateTime: "",
    building: "",
    contactPreference: CONTACT[0],
    notes: "",
  });

  const set = <K extends keyof ReportFormValues>(key: K, v: ReportFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: v }));

  /**
   * Frontend-only submit. Replace this block with a POST to the REST API
   * (multipart/form-data: `report` JSON + `images[]` files) once the backend
   * and media storage are wired up.
   */
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(isLost ? "Lost item reported." : "Found item reported.", {
        description: "Scout is comparing it against recent reports.",
      });
      navigate({ to: "/" });
    }, 700);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
      <section
        aria-label="Report details"
        className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6 md:p-8"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Photos
        </h2>
        <p className="mt-2 text-[13px] leading-[1.6] text-muted-foreground">
          {isLost
            ? "Any photo helps — even an older one gives Scout something to compare."
            : "Clear photos make it easier to confirm the rightful owner."}
        </p>
        <div className="mt-4">
          <ImageUploader images={images} onChange={setImages} max={5} />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Field label="Item name" required>
            {(p) => (
              <input
                {...p}
                className={fieldControl}
                required
                maxLength={80}
                autoComplete="off"
                placeholder="Brown leather wallet"
                value={values.itemName}
                onChange={(e) => set("itemName", e.target.value)}
              />
            )}
          </Field>

          <Field label="Category" required>
            {(p) => (
              <select
                {...p}
                className={fieldControl}
                required
                value={values.category}
                onChange={(e) => set("category", e.target.value)}
              >
                <option value="" disabled>
                  Select a category
                </option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <div className="sm:col-span-2">
            <Field label="Description" required hint="Colour, brand, marks — anything distinctive.">
              {(p) => (
                <textarea
                  {...p}
                  className={`${fieldArea} min-h-28`}
                  required
                  maxLength={800}
                  placeholder={
                    isLost
                      ? "Dark brown bifold wallet, frayed corner, blue transit card inside."
                      : "Found on a study desk. Dark brown bifold wallet, cards untouched."
                  }
                  value={values.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              )}
            </Field>
          </div>

          <Field label={isLost ? "Location lost" : "Location found"} required>
            {(p) => (
              <input
                {...p}
                className={fieldControl}
                required
                maxLength={120}
                autoComplete="off"
                placeholder="2nd floor reading room"
                value={values.location}
                onChange={(e) => set("location", e.target.value)}
              />
            )}
          </Field>

          <Field label="Campus building" required>
            {(p) => (
              <select
                {...p}
                className={fieldControl}
                required
                value={values.building}
                onChange={(e) => set("building", e.target.value)}
              >
                <option value="" disabled>
                  Select a building
                </option>
                {BUILDINGS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field label="Date and time" required>
            {(p) => (
              <input
                {...p}
                type="datetime-local"
                className={fieldControl}
                required
                value={values.dateTime}
                onChange={(e) => set("dateTime", e.target.value)}
              />
            )}
          </Field>

          <Field label="Contact preference" required>
            {(p) => (
              <select
                {...p}
                className={fieldControl}
                required
                value={values.contactPreference}
                onChange={(e) => set("contactPreference", e.target.value)}
              >
                {CONTACT.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <div className="sm:col-span-2">
            <Field label="Additional notes">
              {(p) => (
                <textarea
                  {...p}
                  className={`${fieldArea} min-h-20`}
                  maxLength={500}
                  placeholder="Anything else that helps identify or return the item."
                  value={values.notes}
                  onChange={(e) => set("notes", e.target.value)}
                />
              )}
            </Field>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border/60 pt-6">
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className={`${btnPrimary} ${btnLg} shadow-lift`}
          >
            {submitting && (
              <svg aria-hidden className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            )}
            {submitting ? "Submitting" : "Submit report"}
          </button>
          <Link to="/" className={`${btnGhost} ${btnLg}`}>
            Cancel
          </Link>
          <p className="text-[12px] text-muted-foreground">
            Contact details stay private until you approve a match.
          </p>
        </div>
      </section>

      <aside className="grid min-w-0 gap-4 lg:sticky lg:top-24">
        <div
          className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6"
          style={{ boxShadow: "var(--shadow-lift)" }}
        >
          <div className="flex items-center gap-4">
            <Scout size={48} />
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Scout
              </p>
              <h2 className="text-[15px] font-medium">What happens next</h2>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {[
              "Your report is compared against recent campus reports.",
              "Likely matches are ranked by confidence, never guessed.",
              "You confirm before any contact details are shared.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-[13px] leading-[1.6] text-muted-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[13px] font-medium">Writing a stronger report</h2>
          <p className="mt-2 text-[13px] leading-[1.65] text-muted-foreground">
            {isLost
              ? "Add the last place you had it, plus one detail only the owner would know."
              : "Keep one identifying detail private so you can verify the owner."}
          </p>
        </div>
      </aside>
    </form>
  );
}
