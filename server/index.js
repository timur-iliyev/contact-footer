import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;
const MAX_REQUEST_SIZE = "10kb";

app.use(cors());
app.use(express.json({ limit: MAX_REQUEST_SIZE }));

const validators = {
  firstName: (value) => {
    if (!value || typeof value !== "string") return "Jméno je povinné";
    if (value.trim().length < 2) return "Jméno musí obsahovat alespoň 2 znaky";
    if (value.trim().length > 100) return "Jméno je příliš dlouhé";
    return null;
  },
  lastName: (value) => {
    if (!value || typeof value !== "string") return "Příjmení je povinné";
    if (value.trim().length < 2)
      return "Příjmení musí obsahovat alespoň 2 znaky";
    if (value.trim().length > 100) return "Příjmení je příliš dlouhé";
    return null;
  },
  phone: (value) => {
    if (!value || typeof value !== "string")
      return "Telefonní číslo je povinné";
    const digits = value.replace(/\D/g, "");
    if (digits.length < 9) return "Neplatné telefonní číslo";
    return null;
  },
  email: (value) => {
    if (!value || typeof value !== "string") return "E-mail je povinný";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Neplatný formát e-mailu";
    return null;
  },
  terms: (value) => {
    if (!value) return "Musíte souhlasit s podmínkami";
    return null;
  },
};

const VALID_APARTMENTS = ["1+KK", "2+KK", "3+KK", "4+KK"];

function validateContactForm(data) {
  const errors = {};

  for (const [field, validator] of Object.entries(validators)) {
    const error = validator(data[field]);
    if (error) errors[field] = error;
  }

  if (data.apartment && !VALID_APARTMENTS.includes(data.apartment)) {
    errors.apartment = "Neplatný typ bytu";
  }

  return errors;
}

function simulateLatency() {
  const delay = 500 + Math.random() * 1500;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function maskEmail(email) {
  const [localPart, domain] = email.split("@");
  if (localPart.length <= 2)
    return (
      "*".repeat(localPart.length - 1) + localPart.slice(-1) + "@" + domain
    );
  return (
    localPart.slice(0, 2) + "*".repeat(localPart.length - 2) + "@" + domain
  );
}

app.post("/api/contact", async (req, res) => {
  await simulateLatency();

  const errors = validateContactForm(req.body);

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      message: "Validace selhala",
      errors,
    });
  }

  console.log("📩 New contact form submission:", {
    name: `${req.body.firstName} ${req.body.lastName}`,
    email: maskEmail(req.body.email),
    phone: "*".repeat(6) + req.body.phone.slice(-3),
    apartment: req.body.apartment,
    newsletter: req.body.newsletter,
    timestamp: new Date().toISOString(),
  });

  return res.status(200).json({
    success: true,
    message: "Formulář byl úspěšně odeslán!",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`🚀 API server running on http://localhost:${PORT}`);
});
