import { useState } from "react";
import { sendContactData } from "../api/dataHandler.js";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const BLOB_BASE =
  "pointer-events-none absolute rounded-full blur-3xl animate-pulse motion-reduce:animate-none";

const BLOB_POSITIONS = [
  "top-10 left-10 h-40 w-40 bg-rose-500/20 sm:h-72 sm:w-72",
  "top-1/3 right-10 h-36 w-36 bg-violet-500/20 sm:h-64 sm:w-64",
  "bottom-20 left-1/4 h-44 w-44 bg-sky-500/20 sm:h-80 sm:w-80",
  "bottom-10 right-1/4 h-40 w-40 bg-emerald-500/20 sm:h-72 sm:w-72",
];

const FADE_IN_UP = "opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]";

const INPUT_CLASSES = `
  peer block w-full rounded-xl border border-gray-700 bg-neutral-950/70 px-4 pt-6 pb-2
  text-sm sm:text-base text-white outline-none resize-none transition-all duration-300
  hover:border-gray-500
  focus:border-violet-400 focus:shadow-[0_0_0_4px_rgba(167,139,250,0.15)]
`;

function FormField({ label, type = "text", name, value, rows, onChange }) {
  const Tag = rows ? "textarea" : "input";

  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        type={rows ? undefined : type}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder=" "
        className={INPUT_CLASSES}
      />

      {/* Floating label: sits inside the field, moves up on focus / when filled */}
      <label
        htmlFor={name}
        className="roboto-slab-text pointer-events-none absolute left-4 top-2 text-xs text-gray-400
          transition-all duration-200
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
          peer-focus:top-2 peer-focus:text-xs peer-focus:text-violet-300"
      >
        {label}
      </label>
    </div>
  );
}

function BackgroundBlobs() {
  return BLOB_POSITIONS.map((position) => (
    <div key={position} className={`${BLOB_BASE} ${position}`} />
  ));
}

function SectionHeading({ children }) {
  return (
    <h2 className="bungee-regular mb-12 border-b-2 border-b-blue-400/50 pb-2 text-center text-3xl tracking-wide text-gray-300 sm:text-4xl md:text-5xl">
      {children}
    </h2>
  );
}

function ContactIntro() {
  return (
    <div className={`${FADE_IN_UP} lg:col-span-2`}>
      <h3 className="roboto-slab-text mb-4 text-2xl font-semibold text-white sm:text-3xl">
        Let's work together
      </h3>
      <p className="playfair-display-text mb-6 text-sm leading-relaxed text-gray-400 sm:text-base">
        Have a product in mind, a project idea, or just want to say hi? Drop me
        a message below. I usually reply within a day.
      </p>
      <div className="h-px w-16 bg-violet-400/50" />
    </div>
  );
}

function GlowButton({ children }) {
  return (
    <button
      type="submit"
      className="group relative w-full cursor-pointer self-start rounded-xl sm:w-auto"
    >
      {/* Glow layer */}
      <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-rose-500 via-violet-500 to-sky-500 opacity-60 blur transition-opacity duration-300 group-hover:opacity-100" />

      {/* Button face */}
      <span className="relative block rounded-xl border-b-4 border-blue-700 bg-blue-500 px-8 py-3 font-medium text-white transition-all group-hover:brightness-110 group-active:translate-y-0.5 group-active:border-b-2">
        {children}
      </span>
    </button>
  );
}

/** Gradient-border glass card that wraps the form */
function GlassCard({ children }) {
  return (
    <div
      className={`${FADE_IN_UP} rounded-3xl bg-gradient-to-br from-rose-500/50 via-violet-500/40 to-sky-500/50 p-px lg:col-span-3`}
      style={{ animationDelay: "0.15s" }}
    >
      <div className="rounded-3xl bg-neutral-900/90 p-5 backdrop-blur-xl sm:p-8">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main component                                                             */
/* -------------------------------------------------------------------------- */

function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);

  // 1. Take input: update formData on every keystroke
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  // 2. Send input: pass formData to dataHandler when the form is submitted
  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const result = await sendContactData(formData);
      console.log("Backend response:", result);
      setFormData(EMPTY_FORM); // clear the form after a successful send
    } catch (error) {
      console.error("Could not send form data:", error);
    }
  }

  /** Shared props for every FormField, so each field only needs a label */
  function fieldProps(name) {
    return { name, value: formData[name], onChange: handleChange };
  }

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-neutral-950 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
      <BackgroundBlobs />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <SectionHeading>Get In Touch</SectionHeading>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-5 lg:gap-12">
          <ContactIntro />

          <GlassCard>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField label="Name" {...fieldProps("name")} />
                <FormField
                  label="Email"
                  type="email"
                  {...fieldProps("email")}
                />
              </div>

              <FormField label="Subject" {...fieldProps("subject")} />
              <FormField label="Message" rows={4} {...fieldProps("message")} />

              <GlowButton>Send message</GlowButton>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default Contact;
