import { BRAND, FORM_ENDPOINT, OWNER_NAME, PHONE } from "./config.ts";

const form = document.querySelector<HTMLFormElement>("#request-form");
const thanks = document.querySelector<HTMLElement>("#form-thanks");
const thanksCopy = document.querySelector<HTMLElement>("#thanks-copy");
const errorBox = document.querySelector<HTMLElement>("#form-error");

function showError(message: string): void {
  if (!errorBox) return;
  errorBox.hidden = false;
  errorBox.textContent = message;
}

function clearError(): void {
  if (!errorBox) return;
  errorBox.hidden = true;
  errorBox.textContent = "";
}

function showThanks(message: string): void {
  if (!form || !thanks || !thanksCopy) return;
  form.hidden = true;
  thanks.hidden = false;
  thanksCopy.textContent = message;
  thanks.focus();
}

function callThanks(): string {
  return `Please call ${PHONE} so ${OWNER_NAME} can help you. Calling is the surest way to reach him.`;
}

function sentThanks(): string {
  return `${OWNER_NAME} got your request and will call you back. If you need help sooner, call ${PHONE}.`;
}

function fieldValue(formEl: HTMLFormElement, name: string): string {
  const field = formEl.elements.namedItem(name);
  if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
    return field.value.trim();
  }
  return "";
}

function validate(formEl: HTMLFormElement): string | null {
  const name = fieldValue(formEl, "name");
  const phone = fieldValue(formEl, "phone");
  const town = fieldValue(formEl, "town");
  const need = fieldValue(formEl, "need");

  if (!name) return "Please enter your name.";
  if (!phone) return "Please enter a phone number so we can call you back.";
  if (phone.replace(/\D/g, "").length < 10) {
    return "Please enter a 10-digit phone number.";
  }
  if (!town) return "Please choose a town.";
  if (!need) return "Please tell us what you need help with.";
  return null;
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form) return;
  clearError();

  const honeypot = fieldValue(form, "company");
  if (honeypot) {
    showThanks(callThanks());
    return;
  }

  const problem = validate(form);
  if (problem) {
    showError(problem);
    return;
  }

  if (!FORM_ENDPOINT) {
    showThanks(callThanks());
    return;
  }

  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (submit) {
    submit.disabled = true;
    submit.textContent = "Sending…";
  }

  try {
    const data = new FormData(form);
    data.delete("company");
    data.set("brand", BRAND);

    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    showThanks(sentThanks());
  } catch {
    showError(
      `The request could not be sent. Please call ${PHONE} and ${OWNER_NAME} will help you.`,
    );
    if (submit) {
      submit.disabled = false;
      submit.textContent = "Send request";
    }
  }
});
