import { useState, useRef, useCallback, useEffect } from "react";
import { Field, Checkbox, Button, SegmentedControl } from "@/shared/ui";
import { submitContactForm } from "@/shared/api";
import "./ContactForm.scss";

const APARTMENT_OPTIONS = [
  { value: "1+KK", label: "1+KK" },
  { value: "2+KK", label: "2+KK" },
  { value: "3+KK", label: "3+KK" },
  { value: "4+KK", label: "4+KK" },
];

const INITIAL_FORM_DATA = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
  apartment: "1+KK",
  newsletter: false,
  terms: false,
};

const validators = {
  firstName: (value) => {
    if (!value) return "Jméno je povinné";
    if (value.length < 2) return "Jméno musí obsahovat alespoň 2 znaky";
    return null;
  },
  lastName: (value) => {
    if (!value) return "Příjmení je povinné";
    if (value.length < 2) return "Příjmení musí obsahovat alespoň 2 znaky";
    return null;
  },
  phone: (value) => {
    if (!value) return "Telefonní číslo je povinné";
    const digits = value.replace(/\D/g, "");
    if (digits.length < 9) return "Neplatné telefonní číslo";
    return null;
  },
  email: (value) => {
    if (!value) return "E-mail je povinný";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Neplatný formát e-mailu";
    return null;
  },
  terms: (value) => {
    if (!value) return "Musíte souhlasit s podmínkami";
    return null;
  },
};

const SUCCESS_RESET_DELAY = 3000;

export function ContactForm() {
  const [formState, setFormState] = useState("idle");
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  const abortControllerRef = useRef(null);

  const isSubmittingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    for (const [fieldName, validator] of Object.entries(validators)) {
      const error = validator(formData[fieldName]);
      if (error) newErrors[fieldName] = error;
    }
    return newErrors;
  }, [formData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: newValue }));

    if (errors[name] || errors.submit) {
      setErrors((prev) => {
        const updated = { ...prev, [name]: null };
        if (updated.submit) {
          delete updated.submit;
        }
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmittingRef.current) return;
    if (formState === "loading" || formState === "success") return;

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    isSubmittingRef.current = true;
    setFormState("loading");
    setErrors({});

    abortControllerRef.current = new AbortController();

    try {
      await submitContactForm(formData, abortControllerRef.current.signal);

      setFormState("success");
      setErrors({});

      setTimeout(() => {
        setFormData(INITIAL_FORM_DATA);
        setFormState("idle");
      }, SUCCESS_RESET_DELAY);
    } catch (error) {
      if (error.name === "AbortError") return;

      setFormState("error");

      if (error.errors && Object.keys(error.errors).length > 0) {
        setErrors(error.errors);
      } else {
        setErrors({ submit: error.message || "Něco se pokazilo." });
      }
    } finally {
      isSubmittingRef.current = false;
      abortControllerRef.current = null;
    }
  };

  const isLoading = formState === "loading";

  return (
    <form
      onSubmit={handleSubmit}
      className="contact-form"
      noValidate
      aria-label="Kontaktní formulář"
    >
      <div className="contact-form__row">
        <Field
          name="firstName"
          label="Křestní jméno"
          placeholder="Timur"
          value={formData.firstName}
          onChange={handleChange}
          error={errors.firstName}
          isRequired
          disabled={isLoading}
        />
        <Field
          name="lastName"
          label="Příjmení"
          placeholder="Iliyev"
          value={formData.lastName}
          onChange={handleChange}
          error={errors.lastName}
          isRequired
          disabled={isLoading}
        />
      </div>

      <Field
        name="phone"
        label="Telefonní číslo"
        placeholder="+420 999 999 999"
        type="tel"
        inputMode="tel"
        mask="+{42\0} 000 000 000"
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
        isRequired
        disabled={isLoading}
      />

      <Field
        name="email"
        label="E-mail"
        placeholder="example@example.com"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        isRequired
        disabled={isLoading}
      />

      <Field
        name="message"
        label="Zpráva"
        placeholder="Chtěl bych se zeptat..."
        type="textarea"
        value={formData.message}
        onChange={handleChange}
        disabled={isLoading}
      />

      <SegmentedControl
        name="apartment"
        label="O jaký byt máte zájem?"
        items={APARTMENT_OPTIONS}
        value={formData.apartment}
        onChange={handleChange}
      />

      <div className="contact-form__checkboxes">
        <Checkbox
          name="newsletter"
          label="Chci být součástí newsletteru Daramis a získávat všechny novinky a informace."
          checked={formData.newsletter}
          onChange={handleChange}
          disabled={isLoading}
        />
        <Checkbox
          name="terms"
          label={
            <>
              Odesláním formuláře souhlasíte se zpracováním{" "}
              <a href="/gdpr" className="contact-form__link">
                zásad ochrany osobních údajů
              </a>
              .
            </>
          }
          checked={formData.terms}
          onChange={handleChange}
          error={errors.terms}
          isRequired
          disabled={isLoading}
        />
      </div>

      <div className="contact-form__footer">
        {formState === "success" ? (
          <Button
            type="button"
            mode="green"
            label="DĚKUJEME ZA ODESLÁNÍ FORMULÁŘE!"
            disabled
          />
        ) : (
          <Button
            type="submit"
            label={isLoading ? "ODESÍLÁNÍ..." : "ODESLAT"}
            disabled={isLoading}
          />
        )}

        <div aria-live="polite" aria-atomic="true">
          {formState === "error" && errors.submit && (
            <p
              className="contact-form__message contact-form__message--error"
              role="alert"
            >
              {errors.submit}
              <br />
              Zkuste to prosím znovu.
            </p>
          )}
          {formState === "success" && (
            <p className="contact-form__message contact-form__message--success visually-hidden">
              Formulář byl úspěšně odeslán.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
