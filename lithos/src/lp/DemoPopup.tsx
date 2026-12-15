import { X } from "lucide-react";

/* "Book a Demo" as a popup, not a new page: the kit's popup (exit-popup
   fold, tm-popup tm-xp) holding the live page's demo form. A button with
   data-tm-open="tm-demo" opens it; Esc, the X and the dim area close it.
   The live words: "Let us show you what's possible", "See KaneAI in
   action. Get a 1:1 personalised demo from our experts." Sending hands
   over to the live booking page, where the real form is wired up. */

const DEMO = "https://www.testmuai.com/demo/";
const FIELDS = [
  { name: "first_name", label: "First name", type: "text", auto: "given-name" },
  { name: "last_name", label: "Last name", type: "text", auto: "family-name" },
  { name: "email", label: "Work email address", type: "email", auto: "email" },
  { name: "mobile_no", label: "Phone number", type: "tel", auto: "tel" },
];

export default function DemoPopup({
  tag = "KaneAI demo",
  title = "Let us show you what’s possible",
  body = "See KaneAI in action. Get a 1:1 personalised demo from our experts.",
  art = "/kit/atp/scene-kane.jpg",
}: { tag?: string; title?: string; body?: string; art?: string } = {}) {
  return (
    <dialog className="tm-popup tm-xp" id="tm-demo" aria-labelledby="tm-demo-title">
      <div className="tm-xp__grid">
        <div className="tm-xp__body">
          <form
            className="tm-xp__top !pb-0"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = DEMO;
            }}
          >
            <span className="tm-xp__tag">{tag}</span>
            <div className="tm-xp__copy">
              <h2 id="tm-demo-title" className="!text-[length:var(--tm-h3-size)] !font-medium !leading-[var(--tm-h3-line)] !tracking-[var(--tm-h3-tracking)] [text-wrap:balance]">
                {title}
              </h2>
              <p>{body}</p>
            </div>
            <div className="mt-4 grid w-full grid-cols-2 gap-3">
              {FIELDS.map((f) => (
                <label key={f.name} className={`tm-field !max-w-none ${f.type === "text" ? "" : "col-span-2"}`}>
                  <span className="sr-only">{f.label}</span>
                  <span className="tm-field__box">
                    <input name={f.name} type={f.type} placeholder={f.label} autoComplete={f.auto} required />
                  </span>
                </label>
              ))}
            </div>
            <div className="tm-xp__actions !mt-2">
              <button type="submit" className="tm-btn tm-btn--primary">
                Book a Demo
              </button>
            </div>
          </form>
        </div>
        <div className="tm-xp__art">
          <img src={art} alt="" width={381} height={480} className="!w-[381px]" />
        </div>
      </div>
      <button type="button" className="tm-xp__close" data-tm-close aria-label="Close">
        <X size={16} strokeWidth={1.5} aria-hidden />
      </button>
    </dialog>
  );
}
