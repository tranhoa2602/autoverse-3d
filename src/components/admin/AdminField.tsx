import type { FormState } from "@/lib/admin-forms";

// Label + control + the field's first server error, wired with aria-describedby.
export default function AdminField({ name, label, state, hint, children }: {
  name: string; label: string; state: FormState; hint?: string; children: (aria: Record<string, string | boolean>) => React.ReactNode;
}) {
  const err = state.fields?.[name]?.[0];
  return (
    <label className="admin-field">
      <span>{label}</span>
      {children(err ? { "aria-invalid": true, "aria-describedby": `${name}-err` } : {})}
      {hint && !err && <span className="muted hint">{hint}</span>}
      {err && <span className="error" id={`${name}-err`}>{err}</span>}
    </label>
  );
}
