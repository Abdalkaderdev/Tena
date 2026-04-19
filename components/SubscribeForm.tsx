"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { WatercolorWash } from "./WatercolorWash";

type Status = "idle" | "submitting" | "success" | "error";

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

export function SubscribeForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if ((data.get("_honey") as string)?.length) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: data.get("first_name"),
          last_name: data.get("last_name"),
          email: data.get("email"),
          _subject: "New subscriber from temarshallauthor.com",
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const json = await res.json().catch(() => ({}));
      if (json.success === "false") {
        throw new Error(json.message ?? "Submission failed");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  }

  return (
    <section
      id="subscribe"
      aria-labelledby="subscribe-heading"
      className="relative isolate overflow-hidden py-20 md:py-28"
    >
      <WatercolorWash variant="mist" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/70">
          Stay in the loop
        </p>
        <h2
          id="subscribe-heading"
          className="mt-3 font-serif text-4xl text-ink md:text-5xl"
        >
          Be the first to know
        </h2>
        <div className="divider" />
        <p className="mx-auto mt-4 max-w-prose font-serif text-lg leading-relaxed text-ink/80">
          Subscribe below and I&apos;ll let you know when I have updates on the
          book.
        </p>

        <div className="mt-10">
          {status === "success" ? (
            <SuccessCard />
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto grid gap-4 rounded-2xl border border-white/60 bg-white/60 p-6 text-left shadow-xl shadow-sea-deep/10 backdrop-blur-sm sm:p-8"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="first_name"
                  label="First name"
                  type="text"
                  autoComplete="given-name"
                />
                <Field
                  id="last_name"
                  label="Last name"
                  type="text"
                  autoComplete="family-name"
                />
              </div>
              <Field
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
              />

              {/* honeypot — bots fill this, humans don't see it */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700"
                >
                  {errorMessage ?? "Something went wrong. Please try again."}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-sea-deep px-6 py-3 font-sans text-sm font-medium uppercase tracking-widest text-cream shadow-lg shadow-sea-deep/20 transition hover:-translate-y-0.5 hover:bg-ink hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {status === "submitting" ? "Sending..." : "Subscribe"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete: string;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block font-sans text-xs uppercase tracking-widest text-ink/70">
        {label}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        className="block w-full rounded-md border border-sea-mid/40 bg-white/80 px-4 py-2.5 font-sans text-base text-ink placeholder:text-ink/40 focus:border-sea-deep focus:outline-none focus:ring-2 focus:ring-sea-deep/30"
      />
    </label>
  );
}

function SuccessCard() {
  return (
    <div
      role="status"
      className="mx-auto rounded-2xl border border-sea-mid/40 bg-white/70 p-8 text-center shadow-xl shadow-sea-deep/10 backdrop-blur-sm animate-fade-in-up"
    >
      <div className="mx-auto mb-4 text-4xl" aria-hidden="true">
        🌊
      </div>
      <h3 className="font-serif text-2xl text-ink">Thanks for subscribing!</h3>
      <p className="mt-3 font-serif text-base italic text-ink/70">
        I&apos;ll be in touch as soon as there&apos;s news to share.
      </p>
    </div>
  );
}
