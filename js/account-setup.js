"use strict";

const accountForm = document.getElementById("account-setup-form");
const accountSubmit = document.getElementById("account-submit");
const passwordInput = document.getElementById("password");
const passwordToggle = document.querySelector(".account-password-toggle");
const formStatus = document.getElementById("account-form-status");
const accountSetupEndpoint = "https://app.example.com/api/account-setup";

if (passwordInput && passwordToggle) {
  passwordToggle.addEventListener("click", () => {
    const isVisible = passwordInput.type === "text";
    passwordInput.type = isVisible ? "password" : "text";
    passwordToggle.setAttribute("aria-pressed", String(!isVisible));
    passwordToggle.querySelector("span").textContent = isVisible ? "Show" : "Hide";
    passwordInput.focus({ preventScroll: true });
  });
}

if (accountForm && accountSubmit && formStatus) {
  const setSubmitting = (isSubmitting) => {
    accountSubmit.disabled = isSubmitting;
    accountSubmit.setAttribute("aria-busy", String(isSubmitting));
    accountSubmit.querySelector("span").textContent = isSubmitting
      ? "Creating your account..."
      : "Create my account";
  };

  const handleSubmission = async (event) => {
    event.preventDefault();
    formStatus.classList.remove("is-visible");

    if (!accountForm.checkValidity()) {
      accountForm.reportValidity();
      const firstInvalidField = accountForm.querySelector(":invalid");
      firstInvalidField?.focus();
      return;
    }

    const formData = new FormData(accountForm);
    const payload = {
      firstName: String(formData.get("firstName") || "").trim(),
      lastName: String(formData.get("lastName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      password: String(formData.get("password") || ""),
    };

    setSubmitting(true);

    try {
      const response = await fetch(accountSetupEndpoint, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Your account could not be created at the moment. Please try again in a little while.",
        );
      }

      passwordInput.value = "";
      formStatus.textContent =
        typeof result.message === "string"
          ? result.message
          : "Your account is ready. Verify it using the email we sent, then sign in.";
      formStatus.classList.add("is-visible");
    } catch (error) {
      passwordInput.value = "";
      formStatus.textContent =
        error instanceof Error
          ? error.message
          : "Your account could not be created at the moment. Please try again in a little while.";
      formStatus.classList.add("is-visible");
    } finally {
      setSubmitting(false);
      formStatus.focus?.();
    }
  };

  accountForm.addEventListener("submit", handleSubmission);
}
