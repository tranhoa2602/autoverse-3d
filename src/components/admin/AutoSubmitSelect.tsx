"use client";

// A status picker that saves as soon as it changes (inside a <form action={serverAction}>).
export default function AutoSubmitSelect({ name, value, label, options }: {
  name: string; value: string; label: string; options: [value: string, label: string][];
}) {
  return (
    <select className="input admin-select" name={name} defaultValue={value} aria-label={label}
      onChange={(e) => e.currentTarget.form?.requestSubmit()}>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
}
