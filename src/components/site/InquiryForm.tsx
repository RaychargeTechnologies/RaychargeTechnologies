"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export type InquiryField = {
  name: string;
  label: string;
  hint?: string;
  placeholder?: string;
  type?: "text" | "tel" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  wide?: boolean;
};

export function InquiryForm({
  id,
  fields,
  domains,
  submitLabel,
  success,
  successTitle,
  replaceOnSuccess = false,
}: {
  id?: string;
  fields: InquiryField[];
  domains?: string[];
  submitLabel: string;
  success: string;
  successTitle?: string;
  replaceOnSuccess?: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string[]>(domains?.length ? [domains[0]] : []);

  if (done && replaceOnSuccess) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-[0_12px_32px_-16px_rgba(10,26,92,0.2)]">
        <h3 className="font-title-md text-title-md text-[#0A1A5C]">{successTitle}</h3>
        <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{success}</p>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-5"
      id={id}
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.checkValidity()) {
          setError("Please complete the required fields.");
          form.reportValidity();
          return;
        }
        setError("");
        setPending(true);
        window.setTimeout(() => {
          setPending(false);
          setDone(true);
          if (!replaceOnSuccess) form.reset();
        }, 500);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => {
          const wide = field.wide || field.type === "textarea" || field.type === "select" || fields.length < 3;
          const controlClass =
            "w-full rounded-xl bg-[#f4f7fc] px-4 font-body-md text-body-md text-on-surface placeholder:text-outline focus:bg-white focus:outline-none focus:shadow-[0_0_0_3px_rgba(11,99,197,0.18)]";
          return (
            <label className={`flex flex-col gap-1.5 ${wide ? "md:col-span-2" : ""}`} key={field.name}>
              <span className="flex items-center justify-between font-label-lg text-label-lg font-semibold text-on-surface">
                {field.label}
                {field.hint ? <span className="font-label-sm text-label-sm font-normal text-outline">{field.hint}</span> : null}
              </span>
              {field.type === "textarea" ? (
                <textarea className={`${controlClass} min-h-36 py-3`} name={field.name} placeholder={field.placeholder} required={field.required} />
              ) : field.type === "select" ? (
                <select className={`${controlClass} h-12`} defaultValue={field.options?.[0]} name={field.name} required={field.required}>
                  {field.options?.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  className={`${controlClass} h-12`}
                  name={field.name}
                  placeholder={field.placeholder}
                  required={field.required}
                  type={field.type ?? "text"}
                />
              )}
            </label>
          );
        })}
      </div>
      {domains ? (
        <fieldset>
          <legend className="font-label-lg text-label-lg font-semibold text-on-surface">Primary operational domain</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {domains.map((domain) => {
              const active = selected.includes(domain);
              return (
                <button
                  className={`h-9 rounded-full px-3.5 font-label-md text-label-md ${active ? "bg-primary-container text-white" : "bg-[#eef3fb] text-on-surface"}`}
                  key={domain}
                  onClick={() =>
                    setSelected((current) =>
                      current.includes(domain) ? current.filter((item) => item !== domain) : [...current, domain],
                    )
                  }
                  type="button"
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : null}
      {error ? <p className="font-body-sm text-body-sm text-error">{error}</p> : null}
      <Button loading={pending} type="submit">
        {submitLabel}
      </Button>
      {done ? <p className="rounded-2xl bg-[#eef3fb] p-4 font-body-sm text-body-sm text-on-surface">{success}</p> : null}
    </form>
  );
}
