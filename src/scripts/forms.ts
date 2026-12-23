const FORM_ACTION = "https://formcarry.com/s/kTs2MVrCcU9";

type FieldRule = {
  name: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  email?: boolean;
  emptyMessage?: string;
  invalidMessage?: string;
  minMessage?: string;
  maxMessage?: string;
};

const APPRAISAL_RULES: FieldRule[] = [
  {
    name: "name",
    required: true,
    minLength: 2,
    emptyMessage: "Name must be at least 2 characters",
    minMessage: "Name must be at least 2 characters",
  },
  {
    name: "email",
    required: true,
    email: true,
    emptyMessage: "Please enter a valid email address",
    invalidMessage: "Please enter a valid email address",
  },
  {
    name: "phone",
    required: true,
    minLength: 10,
    emptyMessage: "Please enter a valid phone number",
    minMessage: "Please enter a valid phone number",
  },
  {
    name: "propertyAddress",
    required: true,
    minLength: 5,
    emptyMessage: "Please enter the complete property address",
    minMessage: "Please enter the complete property address",
  },
  {
    name: "propertyType",
    required: true,
    emptyMessage: "Please select a property type",
  },
  {
    name: "appraisalPurpose",
    required: true,
    emptyMessage: "Please select the purpose of appraisal",
  },
];

const RENOVATION_RULES: FieldRule[] = [
  {
    name: "name",
    required: true,
    minLength: 2,
    maxLength: 100,
    emptyMessage: "Name must be at least 2 characters",
    minMessage: "Name must be at least 2 characters",
    maxMessage: "Name must be less than 100 characters",
  },
  {
    name: "email",
    required: true,
    email: true,
    maxLength: 255,
    emptyMessage: "Please enter a valid email address",
    invalidMessage: "Please enter a valid email address",
    maxMessage: "Email must be less than 255 characters",
  },
  {
    name: "projectType",
    required: true,
    emptyMessage: "Please select a project type",
  },
  {
    name: "message",
    maxLength: 1000,
    maxMessage: "Message must be less than 1000 characters",
  },
];

const TAX_RULES: FieldRule[] = [
  {
    name: "email",
    required: true,
    email: true,
    emptyMessage: "Please enter your email address",
    invalidMessage: "Please enter a valid email address",
  },
];

function rulesFor(form: HTMLFormElement): FieldRule[] {
  const kind = form.dataset.formKind;
  if (kind === "renovation") return RENOVATION_RULES;
  if (kind === "tax") return TAX_RULES;
  return APPRAISAL_RULES;
}

function fieldValue(form: HTMLFormElement, name: string): string {
  const field = form.elements.namedItem(name);
  if (field instanceof RadioNodeList) return String(field.value ?? "").trim();
  if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
    return field.value.trim();
  }
  return "";
}

function setFieldValue(form: HTMLFormElement, name: string, value: string) {
  const field = form.elements.namedItem(name);
  if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
    field.value = value;
  }
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function errorNode(form: HTMLFormElement, name: string): HTMLElement | null {
  return form.querySelector(`[data-error-for="${name}"]`);
}

function controlNode(form: HTMLFormElement, name: string): HTMLElement | null {
  const field = form.elements.namedItem(name);
  return field instanceof HTMLElement ? field : null;
}

function setError(form: HTMLFormElement, name: string, message: string | null) {
  const error = errorNode(form, name);
  const control = controlNode(form, name);
  if (error) {
    error.textContent = message ?? "";
    error.hidden = !message;
  }
  if (control) {
    if (message) {
      control.setAttribute("aria-invalid", "true");
      if (error?.id) control.setAttribute("aria-describedby", error.id);
    } else {
      control.setAttribute("aria-invalid", "false");
      if (error?.id) control.setAttribute("aria-describedby", error.id);
    }
  }
}

function validate(form: HTMLFormElement): HTMLElement | null {
  let firstInvalid: HTMLElement | null = null;
  for (const rule of rulesFor(form)) {
    const value = fieldValue(form, rule.name);
    setFieldValue(form, rule.name, value);
    let message: string | null = null;
    if (rule.required && !value) message = rule.emptyMessage ?? "This field is required";
    else if (rule.minLength && value.length < rule.minLength) message = rule.minMessage ?? rule.emptyMessage ?? null;
    else if (rule.maxLength && value.length > rule.maxLength) message = rule.maxMessage ?? null;
    else if (rule.email && value && !isValidEmail(value)) message = rule.invalidMessage ?? "Please enter a valid email address";
    setError(form, rule.name, message);
    if (message && !firstInvalid) firstInvalid = controlNode(form, rule.name);
  }
  return firstInvalid;
}

function statusBox(form: HTMLFormElement) {
  return {
    box: form.querySelector("[data-form-status]"),
    title: form.querySelector("[data-form-status-title]"),
    text: form.querySelector("[data-form-status-text]"),
    link: form.querySelector("[data-form-status-link]"),
  };
}

function showStatus(
  form: HTMLFormElement,
  kind: "success" | "error",
  title: string,
  text: string,
  showGuideLink = false,
) {
  const status = statusBox(form);
  if (!(status.box instanceof HTMLElement)) return;
  status.box.hidden = false;
  status.box.setAttribute("data-status", kind);
  if (status.title) status.title.textContent = title;
  if (status.text) status.text.textContent = text;
  if (status.link instanceof HTMLElement) status.link.hidden = !showGuideLink;
}

function hideStatus(form: HTMLFormElement) {
  const status = statusBox(form);
  if (status.box instanceof HTMLElement) {
    status.box.hidden = true;
    status.box.removeAttribute("data-status");
  }
  if (status.link instanceof HTMLElement) status.link.hidden = true;
}

function setSending(form: HTMLFormElement, sending: boolean) {
  const button = form.querySelector("[data-form-submit]");
  if (!(button instanceof HTMLButtonElement)) return;
  button.disabled = sending;
  button.textContent = sending
    ? form.dataset.sendingLabel || "Submitting..."
    : form.dataset.submitLabel || button.textContent;
}

async function sendForm(form: HTMLFormElement) {
  const data = new FormData(form);
  for (const [key, value] of [...data.entries()]) {
    if (typeof value === "string") data.set(key, value.trim());
  }

  const response = await fetch(form.action || FORM_ACTION, {
    method: "POST",
    body: data,
    headers: {
      Accept: "application/json",
    },
  });
  const result = await response.json();
  if (!(response.ok && result?.status === "success")) {
    throw new Error("Form submission failed");
  }
}

function bindForm(form: HTMLFormElement) {
  if (form.dataset.formBound === "true") return;
  form.dataset.formBound = "true";
  form.noValidate = true;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideStatus(form);
    const firstInvalid = validate(form);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    setSending(form, true);
    try {
      await sendForm(form);
      form.reset();
      for (const rule of rulesFor(form)) setError(form, rule.name, null);
      if (form.dataset.formKind === "tax") {
        showStatus(
          form,
          "success",
          "Success!",
          "Your Philadelphia Tax Appeal Guide is ready.",
          true,
        );
      } else if (form.dataset.formKind === "renovation") {
        showStatus(
          form,
          "success",
          "Inquiry Submitted!",
          "We'll get back to you soon about your renovation financing options.",
        );
      } else {
        showStatus(
          form,
          "success",
          "Request Submitted Successfully!",
          "We'll contact you within 24 hours to schedule your appraisal.",
        );
      }
    } catch {
      if (form.dataset.formKind === "tax") {
        showStatus(
          form,
          "error",
          "Error",
          "Failed to submit. Please try again or call us directly at (267) 632-3162.",
        );
      } else {
        showStatus(
          form,
          "error",
          "Submission Error",
          "Please try again or call us directly at (267) 632-3162.",
        );
      }
    } finally {
      setSending(form, false);
    }
  });
}

export function initForms(root: ParentNode = document) {
  root.querySelectorAll("form[data-gg-form]").forEach((form) => {
    if (form instanceof HTMLFormElement) bindForm(form);
  });
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initForms());
  } else {
    initForms();
  }
}
