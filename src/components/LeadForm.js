
"use client";

import { useEffect, useId, useRef, useState } from "react";

/* ==========================================
   ZOHO CONFIGURATION
========================================== */

const ZOHO_ACTION =
  "https://forms.zohopublic.in/pfecglobal/form/KOLMalaysiaDubaiApplicationDay2112026/formperma/-TnwwexDwV8Uz9-KYzF3PGgwGfdzQaKRytS5BjxlWlM/htmlRecords/submit";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/* ==========================================
   ZOHO DROPDOWN FIELDS
   Original field names and values preserved
========================================== */

const SELECTS = [
  {
    name: "Dropdown",
    label: "Preferred Study Year",
    options: [
      "2026",
      "2027",
      "2028",
      "2029",
      "2030",
    ],
  },
  {
    name: "Dropdown1",
    label: "Preferred Destination",
    options: [
      "Dubai",
      "Malaysia",
      "Help me decide",
    ],
  },
  {
    name: "Dropdown2",
    label: "Preferred Study Level",
    options: [
      "Undergraduate",
      "Postgraduate",
      "PhD",
      "Doctorate",
      "English",
      "School",
      "Vocational Studies",
      "Professional Year",
      "Diploma",
      "Foundation",
      "International Year 1",
    ],
  },
  {
    name: "Dropdown3",
    label: "English Language Test Status",
    options: [
      "I have the score available",
      "My exams are scheduled or waiting for result",
      "I have not appeared for any exams",
      "I am planning to reappear soon",
    ],
  },
  {
    name: "Dropdown4",
    label: "Preferred Study Intake",
    options: [
      "Not Yet Decided",
      "Q1 (Jan - Mar)",
      "Q2 (Apr - Jun)",
      "Q3 (Jul - Sep)",
      "Q4 (Oct - Dec)",
    ],
  },
  {
    name: "Dropdown5",
    label: "Education Funding",
    full: true,
    options: [
      "I have my own funds",
      "I am looking for Education Loans",
      "I am looking for Scholarships",
      "I don't have Source of funds",
      "My parents will fund my studies",
      "My siblings will fund my studies",
      "I don't have any fund",
    ],
  },
  {
    name: "Dropdown6",
    label: "What is your highest completed qualification?",
    full: true,
    options: [
      "High School / 10th",
      "Higher Secondary / 12th",
      "Diploma",
      "Bachelor’s Degree",
      "Master’s Degree",
      "Doctorate (PhD)",
      "Professional Certification",
      "Other",
    ],
  },
];

const BUDGET_SELECT = {
  name: "Dropdown7",
  label: "Education Budget",
  options: [
    "Above ₹30 Lakhs",
    "₹20–30 Lakhs",
    "₹15–20 Lakhs",
    "₹10–15 Lakhs",
    "Less than ₹10 Lakhs",
    "Need Counselling",
  ],
};

/* ==========================================
   INPUT STYLING
========================================== */

const inputBase =
  "block h-[46px] w-full min-w-0 rounded-[10px] border px-4 text-[13px] text-[#252535] outline-none transition-all duration-200 placeholder:text-[#999baa]";

const inputNormal =
  "border-[#d7d8e5] bg-white focus:border-[#1D297C] focus:ring-2 focus:ring-[#1D297C]/10";

const inputError =
  "border-[#E84B37] bg-[#FFF5F3] focus:border-[#E84B37] focus:ring-2 focus:ring-[#E84B37]/15";

const labelClass =
  "mb-2 block text-[13px] font-semibold leading-5 text-[#111827]";

/* ==========================================
   VALIDATION RULES
========================================== */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PHONE_REGEX = /^[0-9]{10}$/;

const REQUIRED_FIELDS = [
  "SingleLine",
  "Email",
  "SingleLine1",
  "Dropdown",
  "Dropdown1",
  "Dropdown2",
  "Dropdown3",
  "Dropdown4",
  "Dropdown5",
  "Dropdown6",
  "SingleLine2",
  "Dropdown7",
];

const FIELD_LABELS = {
  SingleLine: "Full Name",
  Email: "Email",
  SingleLine1: "Mobile Number",
  Dropdown: "Preferred Study Year",
  Dropdown1: "Preferred Destination",
  Dropdown2: "Preferred Study Level",
  Dropdown3: "English Language Test Status",
  Dropdown4: "Preferred Study Intake",
  Dropdown5: "Education Funding",
  Dropdown6: "Highest Completed Qualification",
  SingleLine2: "Latest Education Score",
  Dropdown7: "Education Budget",
};

function validateField(name, value) {
  const text = String(value ?? "").trim();

  switch (name) {
    case "SingleLine":
      if (!text) {
        return "Full Name is required.";
      }

      if (text.length < 2) {
        return "Full Name must contain at least 2 characters.";
      }

      return "";

    case "Email":
      if (!text) {
        return "Email address is required.";
      }

      if (!EMAIL_REGEX.test(text)) {
        return "Please enter a valid email address.";
      }

      return "";

    case "SingleLine1":
      if (!text) {
        return "Mobile Number is required.";
      }

      if (!PHONE_REGEX.test(text)) {
        return "Please enter exactly 10 digits for your mobile number.";
      }

      return "";

    case "SingleLine2":
      if (!text) {
        return "Please enter your latest education score.";
      }

      return "";

    default:
      if (
        name.startsWith("Dropdown") &&
        (!text || text === "-Select-")
      ) {
        return `Please select ${FIELD_LABELS[name]}.`;
      }

      return "";
  }
}

/* ==========================================
   FIELD LABEL
========================================== */

function FieldLabel({
  htmlFor,
  children,
  required = false,
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={labelClass}
    >
      {children}

      {required && (
        <span
          aria-hidden="true"
          className="ml-1 text-[#E84B37]"
        >
          *
        </span>
      )}
    </label>
  );
}

/* ==========================================
   TEXT INPUT COMPONENT
========================================== */

function TextField({
  id,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  fieldType = "1",
  error,
  onChange,
  full = false,
}) {
  return (
    <div
      className={`w-full min-w-0 ${
        full ? "sm:col-span-2" : ""
      }`}
    >
      <FieldLabel htmlFor={id} required>
        {label}
      </FieldLabel>

      <input
        id={id}
        name={name}
        type={type}
        fieldtype={fieldType}
        placeholder={placeholder}
        maxLength={255}
        autoComplete={autoComplete}
        required
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`
          ${inputBase}
          ${error ? inputError : inputNormal}
        `}
      />
    </div>
  );
}

/* ==========================================
   REQUIRED SELECT COMPONENT
========================================== */

function SelectField({
  id,
  name,
  label,
  options,
  full = false,
  error,
  onChange,
}) {
  return (
    <div
      className={`w-full min-w-0 ${
        full ? "sm:col-span-2" : ""
      }`}
    >
      <FieldLabel htmlFor={id} required>
        {label}
      </FieldLabel>

      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue="-Select-"
          required
          onChange={onChange}
          aria-invalid={Boolean(error)}
          className={`
            ${inputBase}
            ${error ? inputError : inputNormal}
            cursor-pointer appearance-none pr-10
          `}
        >
          <option value="-Select-" disabled>
            Select {label}
          </option>

          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>

        {/* DROPDOWN ARROW */}

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="
            pointer-events-none absolute
            right-4 top-1/2 size-4
            -translate-y-1/2
            text-[#E84B37]
          "
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}

/* ==========================================
   MAIN LEAD FORM COMPONENT
========================================== */

export default function LeadForm({
  submitLabel = "Sign Me Up",
}) {
  const uid = useId();
  const formRef = useRef(null);

  const fieldId = (name) => `${uid}-${name}`;

  const [activeError, setActiveError] =
    useState(null);

  const [status, setStatus] =
    useState("idle");

  /* ==========================================
     UTM AND REFERRER TRACKING
  ========================================== */

  useEffect(() => {
    const form = formRef.current;

    if (!form) return;

    const params = new URLSearchParams(
      window.location.search
    );

    /* UTM PARAMETERS */

    UTM_KEYS.forEach((key) => {
      const field = form.elements.namedItem(key);

      if (field && "value" in field) {
        field.value = params.get(key) || "";
      }
    });

    /* GOOGLE CLICK ID */

    const gclid =
      form.elements.namedItem("zc_gad");

    if (gclid && "value" in gclid) {
      gclid.value =
        params.get("gclid") || "";
    }

    /* REFERRER TRACKING */

    const referrer =
      form.elements.namedItem(
        "zf_referrer_name"
      );

    if (referrer && "value" in referrer) {
      referrer.value =
        document.referrer || "";
    }
  }, []);

  /* ==========================================
     GET FIRST VALIDATION ERROR
  ========================================== */

  function getFirstError(form) {
    for (const name of REQUIRED_FIELDS) {
      const field =
        form.elements.namedItem(name);

      const value =
        field && "value" in field
          ? field.value
          : "";

      const message =
        validateField(name, value);

      if (message) {
        return {
          name,
          message,
        };
      }
    }

    return null;
  }

  /* ==========================================
     CLEAR ERROR WHEN CORRECTED
  ========================================== */

  function handleFieldChange(event) {
    if (!activeError) return;

    const input = event.currentTarget;

    if (input.name !== activeError.name) {
      return;
    }

    const message = validateField(
      input.name,
      input.value
    );

    if (!message) {
      setActiveError(null);
      setStatus("idle");
    } else {
      setActiveError({
        name: input.name,
        message,
      });
    }
  }

  /* ==========================================
     INDIA PHONE NUMBER
     +91 DISPLAY + 10 DIGIT MOBILE
  ========================================== */

  function handlePhoneChange(event) {
    const input = event.currentTarget;

    let number = input.value.replace(
      /\D/g,
      ""
    );

    // Remove Indian international country code.

    if (
      number.startsWith("91") &&
      number.length === 12
    ) {
      number = number.slice(2);
    }

    // Remove leading zero from 11-digit number.

    if (
      number.startsWith("0") &&
      number.length === 11
    ) {
      number = number.slice(1);
    }

    number = number.slice(0, 10);

    input.value = number;

    handleFieldChange(event);
  }

  /* ==========================================
     SUBMIT VALIDATION
  ========================================== */

  function onSubmit(event) {
    event.preventDefault();

    if (status === "sending") {
      return;
    }

    const form = event.currentTarget;

    const firstError =
      getFirstError(form);

    if (firstError) {
      setActiveError(firstError);
      setStatus("invalid");

      const invalidField =
        form.elements.namedItem(
          firstError.name
        );

      if (
        invalidField &&
        "focus" in invalidField
      ) {
        invalidField.focus();
      }

      return;
    }

    setActiveError(null);
    setStatus("sending");

    // Native POST to the new Zoho Form.

    HTMLFormElement.prototype.submit.call(
      form
    );
  }

  /* ==========================================
     FORM MARKUP
  ========================================== */

  return (
    <section
      className="
        w-full min-w-0
        bg-transparent
        font-montserrat
      "
    >
      <form
        ref={formRef}
        action={ZOHO_ACTION}
        name="form"
        id={`${uid}-pfec-registration-form`}
        method="POST"
        acceptCharset="UTF-8"
        encType="multipart/form-data"
        noValidate
        onSubmit={onSubmit}
        className="
          flex w-full min-w-0
          flex-col gap-5
        "
      >
        {/* ==================================
            ZOHO HIDDEN FIELDS
        ================================== */}

        <input
          type="hidden"
          name="zf_referrer_name"
          defaultValue=""
        />

        <input
          type="hidden"
          name="zf_redirect_url"
          defaultValue=""
        />

        <input
          type="hidden"
          name="zc_gad"
          defaultValue=""
        />

        {UTM_KEYS.map((key) => (
          <input
            key={key}
            type="hidden"
            name={key}
            defaultValue=""
          />
        ))}

        {/* ==================================
            FORM GRID
        ================================== */}

        <div
          className="
            grid w-full
            grid-cols-1
            gap-x-4 gap-y-[18px]
            sm:grid-cols-2
          "
        >
          {/* FULL NAME */}

          <TextField
            id={fieldId("SingleLine")}
            name="SingleLine"
            label="Full Name"
            placeholder="Enter Your Full Name"
            autoComplete="name"
            fieldType="1"
            error={
              activeError?.name ===
              "SingleLine"
            }
            onChange={handleFieldChange}
          />

          {/* EMAIL */}

          <TextField
            id={fieldId("Email")}
            name="Email"
            label="Email"
            placeholder="Enter Email Address"
            type="email"
            autoComplete="email"
            fieldType="9"
            error={
              activeError?.name ===
              "Email"
            }
            onChange={handleFieldChange}
          />

          {/* MOBILE NUMBER */}

          <div
            className="
              w-full min-w-0
              sm:col-span-2
            "
          >
            <FieldLabel
              htmlFor={fieldId("SingleLine1")}
              required
            >
              Mobile Number
            </FieldLabel>

            <div
              className="
                flex w-full min-w-0
                gap-2
              "
            >
              {/* INDIA COUNTRY CODE */}

              <div
                className={`
                  flex h-[46px] w-[68px]
                  shrink-0 items-center
                  justify-center
                  rounded-[10px] border
                  bg-[#f8f8fc]
                  text-[13px] font-semibold
                  text-[#171717]
                  ${
                    activeError?.name ===
                    "SingleLine1"
                      ? "border-[#E84B37]"
                      : "border-[#d7d8e5]"
                  }
                `}
              >
                +91
              </div>

              {/* MOBILE INPUT */}

              <input
                id={fieldId("SingleLine1")}
                type="tel"
                name="SingleLine1"
                fieldtype="1"
                placeholder="Enter 10 Digit Number"
                maxLength={15}
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="[0-9]{10}"
                required
                onChange={handlePhoneChange}
                aria-invalid={
                  activeError?.name ===
                  "SingleLine1"
                }
                className={`
                  ${inputBase}
                  ${
                    activeError?.name ===
                    "SingleLine1"
                      ? inputError
                      : inputNormal
                  }
                  flex-1 px-3
                `}
              />
            </div>
          </div>

          {/* REQUIRED ZOHO DROPDOWNS */}

          {SELECTS.map((select) => (
            <SelectField
              key={select.name}
              {...select}
              id={fieldId(select.name)}
              error={
                activeError?.name ===
                select.name
              }
              onChange={handleFieldChange}
            />
          ))}

          {/* LATEST EDUCATION SCORE */}

          <TextField
            id={fieldId("SingleLine2")}
            name="SingleLine2"
            label="Latest Education Score"
            placeholder="Enter CGPA or Percentage"
            fieldType="1"
            error={
              activeError?.name ===
              "SingleLine2"
            }
            onChange={handleFieldChange}
          />

          {/* EDUCATION BUDGET */}

          <SelectField
            {...BUDGET_SELECT}
            id={fieldId("Dropdown7")}
            error={
              activeError?.name ===
              "Dropdown7"
            }
            onChange={handleFieldChange}
          />

        </div>

        {/* ==================================
            PRIVACY CONSENT
        ================================== */}

        <div className="mt-1">
          <label
            className="
              flex cursor-pointer
              items-start gap-3
              rounded-lg p-2
            "
          >
            <input
              type="checkbox"
              className="
                mt-0.5 size-4 shrink-0
                cursor-pointer
                accent-[#E84B37]
              "
            />

            <span
              className="
                text-[11px]
                leading-[19px]
                text-[#77798b]
              "
            >
              I have read and agree to
              PFEC Global&apos;s{" "}

              <a
                href="https://pfecglobal.in/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-semibold
                  text-[#E84B37]
                  underline
                "
              >
                Privacy Policy
              </a>

              {" "}and{" "}

              <a
                href="https://pfecglobal.in/terms-of-use/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-semibold
                  text-[#E84B37]
                  underline
                "
              >
                Terms &amp; Conditions
              </a>.
            </span>
          </label>
        </div>

        {/* ==================================
            FIRST VALIDATION ERROR ONLY
        ================================== */}

        {activeError && (
          <div
            role="alert"
            aria-live="polite"
            className="
              rounded-[10px]
              border border-[#E84B37]
              bg-[#FFF5F3]
              px-4 py-3
            "
          >
            <div
              className="
                flex items-start gap-2
              "
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="
                  mt-0.5 size-5
                  shrink-0
                  text-[#D93025]
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                />

                <path d="M12 7v6" />

                <path d="M12 17h.01" />
              </svg>

              <p
                className="
                  text-[12px]
                  font-medium
                  leading-5
                  text-[#C62828]
                "
              >
                {activeError.message}
              </p>
            </div>
          </div>
        )}

        {/* ==================================
            SUBMIT BUTTON
        ================================== */}

        <div
          className="
            flex w-full
            justify-center
          "
        >
          <button
            type="submit"
            disabled={status === "sending"}
            className="
              flex min-h-[42px] w-full
              items-center justify-center
              gap-2
              rounded-[9px]
              bg-[#E84B37]
              px-5 py-2.5
              text-[13px]
              font-bold text-white
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#CF3C2B]
              disabled:cursor-wait
              disabled:opacity-70
            "
          >
            {status === "sending" ? (
              <>
                <span
                  className="
                    size-4 animate-spin
                    rounded-full
                    border-2 border-white/40
                    border-t-white
                  "
                />

                Submitting...
              </>
            ) : (
              submitLabel
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
