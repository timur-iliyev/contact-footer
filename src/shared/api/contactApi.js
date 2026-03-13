import { API_CONFIG } from "@/shared/config";

const REQUEST_TIMEOUT = API_CONFIG.timeout;

export async function submitContactForm(data, externalSignal) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  const handleAbort = () => controller.abort();
  if (externalSignal) {
    externalSignal.addEventListener("abort", handleAbort);
  }

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal,
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("Neplatná odpověď serveru");
    }

    if (!response.ok) {
      const error = new Error(result?.message || "Chyba serveru");
      error.status = response.status;
      error.errors = result?.errors || {};
      throw error;
    }

    return result;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(
        "Server neodpovídá. Zkontrolujte připojení a zkuste to znovu.",
      );
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", handleAbort);
    }
  }
}
