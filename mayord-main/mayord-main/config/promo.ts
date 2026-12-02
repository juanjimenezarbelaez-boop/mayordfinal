// --- December special: single source of truth for EN + ES ------------------
// Flip PROMO_ACTIVE to false (or let PROMO_END pass) to remove the
// announcement bar, the home hero takeover, and the promo page offer.

export const PROMO_ACTIVE = true

/** Last moment the offer is valid, in Eastern Time. */
export const PROMO_END = new Date("2026-12-31T23:59:59-05:00")

export const PRICE = 500

/** Price qualifier shown after the price everywhere in English. */
export const PRICE_NOTE = "+ tax"

/**
 * Spanish equivalent of PRICE_NOTE. Looked up from PRICE_NOTE so the two can
 * never drift apart; add a new pair here whenever PRICE_NOTE changes.
 */
const PRICE_NOTE_ES_BY_EN: Record<string, string> = {
  "+ tax": "+ impuestos",
  "+ tax & MD tire fees": "+ impuestos y cargos estatales por llanta",
}
export const PRICE_NOTE_ES = PRICE_NOTE_ES_BY_EN[PRICE_NOTE] ?? "+ impuestos"

export const TERMS_EXTRA = "Does not include TPMS sensor service, valve stems, or fees unless noted."
export const TERMS_EXTRA_ES =
  "No incluye servicio de sensores TPMS, válvulas ni cargos, salvo que se indique."

/** Show the separate trailer-only block on the promo pages. */
export const SHOW_TRAILER_SIZES = false

/** Eligible sizes from the client's promo sheet. Do not add sizes that are not on it. */
export const PROMO_SIZES: { rim: number; sizes: string[] }[] = [
  { rim: 15, sizes: ["215/70R15", "205/65R15", "195/65R15", "185/65R15"] },
  { rim: 16, sizes: ["205/55R16", "225/60R16", "215/60R16", "215/65R16", "215/55R16"] },
  {
    rim: 17,
    sizes: [
      "205/50R17",
      "225/50R17",
      "235/55R17",
      "235/65R17",
      "225/45R17",
      "225/65R17",
      "215/45R17",
      "225/55R17",
    ],
  },
  { rim: 18, sizes: ["235/50R18", "225/40R18", "235/45R18"] },
  { rim: 19, sizes: ["235/40R19"] },
]

export const TRAILER_SIZES = ["ST225/75R15", "ST205/75R15"]

/** Review numbers quoted on the promo pages. */
export const PROMO_RATING = { value: "4.4", count: 206 }

export const PROMO_PATHS = { en: "/december-special", es: "/es/especial-diciembre" }

export function isPromoActive(now: Date = new Date()) {
  return PROMO_ACTIVE && now.getTime() <= PROMO_END.getTime()
}

const TZ = "America/New_York"

/** "Dec 31" / "31 de dic." */
export function promoEndShort(locale: "en" | "es") {
  if (locale === "es") {
    const day = new Intl.DateTimeFormat("es-US", { day: "numeric", timeZone: TZ }).format(PROMO_END)
    const month = new Intl.DateTimeFormat("es-US", { month: "short", timeZone: TZ })
      .format(PROMO_END)
      .replace(".", "")
    return `${day} de ${month}.`
  }
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: TZ }).format(
    PROMO_END,
  )
}

/** "December 31, 2026" / "31 de diciembre de 2026" */
export function promoEndLong(locale: "en" | "es") {
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: TZ,
  }).format(PROMO_END)
}

export function priceLabel(locale: "en" | "es") {
  return `$${PRICE} ${locale === "es" ? PRICE_NOTE_ES : PRICE_NOTE}`
}
