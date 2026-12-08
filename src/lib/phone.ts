export interface CountryDialOption {
  code: string;
  label: string;
  dial: string;
  minDigits: number;
  maxDigits: number;
}

export const COUNTRY_DIAL_OPTIONS: CountryDialOption[] = [
  { code: "IN", label: "India (+91)", dial: "+91", minDigits: 10, maxDigits: 10 },
  { code: "AE", label: "UAE (+971)", dial: "+971", minDigits: 9, maxDigits: 9 },
  { code: "SG", label: "Singapore (+65)", dial: "+65", minDigits: 8, maxDigits: 8 },
  { code: "TH", label: "Thailand (+66)", dial: "+66", minDigits: 9, maxDigits: 9 },
  { code: "MY", label: "Malaysia (+60)", dial: "+60", minDigits: 9, maxDigits: 10 },
  { code: "GB", label: "UK (+44)", dial: "+44", minDigits: 10, maxDigits: 10 },
  { code: "US", label: "US/Canada (+1)", dial: "+1", minDigits: 10, maxDigits: 10 },
  { code: "INTL", label: "Other (+)", dial: "+", minDigits: 7, maxDigits: 15 },
];

export interface PhoneValidationResult {
  valid: boolean;
  e164: string;
  formatted: string;
  nationalDigits: string;
  dial: string;
  error?: string;
}

/**
 * Strips non-digit characters, removes matching country prefix or leading 0,
 * and formats Indian 10-digit numbers as `XXXXX XXXXX`.
 */
export function normalizeNationalInput(raw: string, dial: string): string {
  let digits = raw.replace(/\D/g, "");
  const dialDigits = dial.replace(/\D/g, "");

  if (dialDigits && digits.startsWith(dialDigits) && digits.length > dialDigits.length + 6) {
    digits = digits.slice(dialDigits.length);
  }
  if (dial === "+91" && digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  return digits.slice(0, 15);
}

export function formatNationalDigits(digits: string, dial: string): string {
  if (dial === "+91" && digits.length > 5) {
    return `${digits.slice(0, 5)} ${digits.slice(5, 10)}`;
  }
  if (dial === "+1" && digits.length > 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }
  return digits;
}

export function validatePhoneNumber(rawPhone: string, dial = "+91"): PhoneValidationResult {
  const trimmed = rawPhone.trim();
  const effectiveDial = trimmed.startsWith("+") && dial === "+" ? "+" : dial;

  if (!trimmed) {
    return {
      valid: false,
      e164: "",
      formatted: "",
      nationalDigits: "",
      dial: effectiveDial,
      error: "Please enter a phone or WhatsApp number.",
    };
  }

  // If full international number passed directly (e.g. from API)
  let nationalDigits = normalizeNationalInput(trimmed, effectiveDial);
  let resolvedDial = effectiveDial;

  if (trimmed.startsWith("+") && dial === "+91") {
    const matched = COUNTRY_DIAL_OPTIONS.find(
      (c) => c.dial !== "+" && trimmed.replace(/\s+/g, "").startsWith(c.dial)
    );
    if (matched) {
      resolvedDial = matched.dial;
      nationalDigits = normalizeNationalInput(trimmed, matched.dial);
    } else {
      resolvedDial = "+";
      nationalDigits = trimmed.replace(/\D/g, "");
    }
  }

  if (resolvedDial === "+91") {
    if (nationalDigits.length !== 10) {
      return {
        valid: false,
        e164: "",
        formatted: formatNationalDigits(nationalDigits, resolvedDial),
        nationalDigits,
        dial: resolvedDial,
        error: "Enter a valid 10-digit Indian mobile number.",
      };
    }
    if (!/^[6-9]\d{9}$/.test(nationalDigits)) {
      return {
        valid: false,
        e164: "",
        formatted: formatNationalDigits(nationalDigits, resolvedDial),
        nationalDigits,
        dial: resolvedDial,
        error: "Indian mobile numbers must start with 6, 7, 8, or 9.",
      };
    }
    if (/^(\d)\1{9}$/.test(nationalDigits)) {
      return {
        valid: false,
        e164: "",
        formatted: formatNationalDigits(nationalDigits, resolvedDial),
        nationalDigits,
        dial: resolvedDial,
        error: "Please enter a real contact number.",
      };
    }
    return {
      valid: true,
      e164: `+91${nationalDigits}`,
      formatted: `+91 ${formatNationalDigits(nationalDigits, "+91")}`,
      nationalDigits,
      dial: "+91",
    };
  }

  const opt = COUNTRY_DIAL_OPTIONS.find((c) => c.dial === resolvedDial);
  const min = opt?.minDigits ?? 7;
  const max = opt?.maxDigits ?? 15;

  if (nationalDigits.length < min || nationalDigits.length > max) {
    return {
      valid: false,
      e164: "",
      formatted: nationalDigits,
      nationalDigits,
      dial: resolvedDial,
      error:
        min === max
          ? `Enter a valid ${min}-digit number for ${opt?.label || resolvedDial}.`
          : `Enter a valid ${min}–${max} digit international number.`,
    };
  }

  const dialPrefix = resolvedDial === "+" ? "+" : `${resolvedDial} `;
  return {
    valid: true,
    e164: `+${resolvedDial.replace(/\D/g, "")}${nationalDigits}`,
    formatted: `${dialPrefix}${formatNationalDigits(nationalDigits, resolvedDial)}`,
    nationalDigits,
    dial: resolvedDial,
  };
}
