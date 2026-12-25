"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FALLBACK_ERROR = "Could not send message. Please email directly.";
const NETWORK_ERROR =
  "Network error. Check your connection or email directly.";
const MAX_ERROR_LENGTH = 160;

function readSafeError(payload, responseStatus) {
  if (typeof payload?.error === "string") {
    const trimmed = payload.error.trim();
    if (trimmed.length > 0 && trimmed.length <= MAX_ERROR_LENGTH) {
      return trimmed;
    }
  }
  if (responseStatus === 429) {
    return "Too many requests. Try again later or email directly.";
  }
  return FALLBACK_ERROR;
}

/**
 * Shared contact form state and submission handler.
 * Keeps error messages visible until the user edits or resubmits.
 */
export default function useContactForm() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const clearError = useCallback(() => {
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearTimeout(resetTimer.current);
    setStatus("sending");
    setErrorMessage("");

    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
      website: form.website?.value || "",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
        resetTimer.current = setTimeout(() => setStatus("idle"), 5000);
        return;
      }

      const payload = await res.json().catch(() => null);
      setErrorMessage(readSafeError(payload, res.status));
      setStatus("error");
    } catch {
      setErrorMessage(NETWORK_ERROR);
      setStatus("error");
    }
  };

  return { status, errorMessage, clearError, handleSubmit };
}
