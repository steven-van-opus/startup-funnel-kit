"use strict";

const fields = Object.fromEntries([
  "brand", "heading", "description", "signup", "email", "submit", "form-note",
  "next", "next-link", "referral", "referral-url", "copy", "status", "flow",
  "preview-title", "preview-rows",
].map((id) => [id, document.getElementById(id)]));
const templates = Array.from(document.querySelectorAll("[data-template]"));
const approvedSteps = new Set(["signup", "confirmation", "referral"]);
const visits = new Map();
const inboundRef = new URL(location.href).searchParams.get("ref") || "";
const referringCode = /^[a-f0-9]{16}$/.test(inboundRef) ? inboundRef : undefined;
let current;
let pending = false;

function signupEntry(name) {
  if (!visits.has(name)) {
    try {
      const saved = sessionStorage.getItem("startup-funnel:" + name);
      if (/^[a-f0-9]{16}$/.test(saved || "")) visits.set(name, saved);
    } catch {
      // In-memory state covers browsers with disabled storage.
    }
  }
  return visits.get(name);
}

function rememberSignup(name) {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const code = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  visits.set(name, code);
  try {
    sessionStorage.setItem("startup-funnel:" + name, code);
  } catch {
    // In-memory state still allows this visit to finish.
  }
}

function route({ focus = false } = {}) {
  let [name, step = "signup"] = location.hash.slice(1).split("/");
  if (!Object.hasOwn(window.funnels, name)) {
    name = "waitlist";
    step = "signup";
  }
  const funnel = window.funnels[name];

  if (
    !approvedSteps.has(step) ||
    (step !== "signup" && !signupEntry(name)) ||
    (step === "referral" && !funnel.referral)
  ) {
    step = "signup";
    history.replaceState(null, "", "#" + name);
  }

  current = { name, step, funnel };
  const page = step === "signup" ? funnel : funnel[step];
  const showNext = step === "confirmation" && Boolean(page.nextLabel);
  document.body.dataset.theme = name;
  document.title = page.title + " | Startup Funnel Kit";
  fields.brand.textContent = funnel.brand;
  fields.heading.textContent = page.title;
  fields.description.textContent = page.description;
  fields.signup.hidden = step !== "signup";
  fields.next.hidden = !showNext;
  fields.referral.hidden = step !== "referral";
  fields.submit.textContent = funnel.submit;
  fields["form-note"].textContent = funnel.endpoint
    ? "We’ll use this address to respond to your request."
    : "Demo form. Your email stays in this browser tab.";
  fields.status.textContent = "";
  fields.flow.textContent = funnel.flow.join(" → ");

  if (step === "confirmation" && !funnel.endpoint) {
    fields.description.textContent = "You’ve completed this demo signup. Your email was cleared and no message was sent.";
  }
  if (showNext) {
    fields["next-link"].textContent = page.nextLabel;
    fields["next-link"].href = page.nextPath;
  }
  if (step === "referral") {
    const url = new URL(location.href);
    url.search = "";
    url.searchParams.set("ref", signupEntry(name));
    url.hash = name;
    fields["referral-url"].value = url.href;
  }

  for (const link of templates) {
    if (link.dataset.template === name) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }

  fields["preview-title"].textContent = funnel.preview.title;
  const rows = funnel.preview.rows.map(({ label, detail, time }) => {
    const item = document.createElement("li");
    const nameLabel = document.createElement("strong");
    const category = document.createElement("span");
    const duration = document.createElement("span");
    duration.className = "duration";

    nameLabel.textContent = label;
    category.textContent = detail;
    duration.textContent = time;
    item.append(nameLabel, category, duration);
    return item;
  });
  fields["preview-rows"].replaceChildren(...rows);

  if (focus) fields.heading.focus();
}

fields.signup.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (pending || current.step !== "signup") return;

  const submission = current;
  pending = true;
  fields.submit.disabled = true;
  fields.status.textContent = "";

  try {
    if (submission.funnel.endpoint) {
      const response = await fetch(submission.funnel.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          funnel: submission.name,
          email: fields.email.value.trim(),
          ref: referringCode,
        }),
      });
      if (!response.ok) throw new Error("Signup rejected");
    }

    rememberSignup(submission.name);
    if (current === submission) {
      fields.signup.reset();
      location.hash = submission.name + "/confirmation";
    }
  } catch {
    if (current === submission) {
      fields.status.textContent = "Signup couldn’t be completed. Check your connection and try again.";
    }
  } finally {
    pending = false;
    fields.submit.disabled = false;
  }
});

fields.copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(fields["referral-url"].value);
    fields.status.textContent = "Share link copied.";
  } catch {
    fields["referral-url"].select();
    fields.status.textContent = "Copy the selected link.";
  }
});

window.addEventListener("hashchange", () => {
  fields.signup.reset();
  route({ focus: true });
});
route();
