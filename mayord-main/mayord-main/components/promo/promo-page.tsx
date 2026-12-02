import { Check, Phone, Star } from "lucide-react"
import { siteConfig } from "@/lib/data"
import type { Locale } from "@/lib/i18n"
import { absoluteUrl, BUSINESS_ID, jsonLdProps } from "@/lib/seo"
import PhoneCallLink from "@/components/phone-call-link"
import WhatsAppLink from "@/components/whatsapp-link"
import LandingStickyBar from "@/components/landing/landing-sticky-bar"
import PromoHero from "@/components/promo/promo-hero"
import {
  PRICE,
  PRICE_NOTE,
  PRICE_NOTE_ES,
  PROMO_END,
  PROMO_PATHS,
  PROMO_RATING,
  PROMO_SIZES,
  SHOW_TRAILER_SIZES,
  TERMS_EXTRA,
  TERMS_EXTRA_ES,
  TRAILER_SIZES,
  isPromoActive,
  promoEndLong,
} from "@/config/promo"

const copy = {
  en: {
    includesTitle: "WHAT'S INCLUDED",
    includes: ["4 new Vantage tires", "Installation of all 4", "Balancing of all 4"],
    sizesId: "sizes",
    sizesTitle: "ELIGIBLE SIZES",
    sizesIntro: "Tap your size to check availability on WhatsApp.",
    rim: "Rim",
    whatsapp: (size: string) => `Hi! Do you have size ${size} for the $${PRICE} December special?`,
    trailerTitle: "TRAILER TIRES",
    trailerNote: "trailer use only",
    graphicLabel: "How to read your tire size",
    graphic: { width: "width", profile: "profile", rim: "rim" },
    noSize:
      "Don't see your size? Call us or send us a photo of your tire on WhatsApp and we'll confirm.",
    callUs: "CALL US",
    whatsappUs: "WHATSAPP PHOTO",
    whatsappPhoto: "Hi! Here's a photo of my tire size for the December special.",
    trust: [
      `${PROMO_RATING.count} reviews`,
      "Family-owned",
      "Open 7 days",
      "Hablamos Español",
      "No appointment needed",
    ],
    termsTitle: "TERMS",
    terms: `The $${PRICE} price does not include tax and includes four new Vantage tires, installation and balancing. Applies only to the sizes listed. Valid through ${promoEndLong("en")} or while supplies last. ${TERMS_EXTRA}`,
    ended: "This December special has ended. Call us for current tire pricing.",
    offerName: "December Special: 4 New Vantage Tires Installed & Balanced",
    offerDescription: `Four new Vantage tires, installation and balancing for $${PRICE} ${PRICE_NOTE} on eligible rim sizes 15 to 19.`,
  },
  es: {
    includesTitle: "QUÉ INCLUYE",
    includes: ["4 llantas Vantage nuevas", "Instalación de las 4", "Balanceo de las 4"],
    sizesId: "medidas",
    sizesTitle: "MEDIDAS PARTICIPANTES",
    sizesIntro: "Toque su medida para consultar por WhatsApp.",
    rim: "Rin",
    whatsapp: (size: string) =>
      `¡Hola! ¿Tienen la medida ${size} para el especial de $${PRICE} de diciembre?`,
    trailerTitle: "LLANTAS DE TRÁILER",
    trailerNote: "solo para remolque",
    graphicLabel: "Cómo leer la medida de su llanta",
    graphic: { width: "ancho", profile: "perfil", rim: "rin" },
    noSize:
      "¿No ve su medida? Llámenos o mándenos por WhatsApp una foto de su llanta y le confirmamos.",
    callUs: "LLÁMENOS",
    whatsappUs: "FOTO POR WHATSAPP",
    whatsappPhoto: "¡Hola! Les mando una foto de la medida de mi llanta para el especial de diciembre.",
    trust: [
      `${PROMO_RATING.count} reseñas`,
      "Negocio familiar",
      "Abierto los 7 días",
      "Se habla español",
      "Sin cita previa",
    ],
    termsTitle: "TÉRMINOS",
    terms: `El precio de $${PRICE} no incluye impuestos e incluye cuatro llantas Vantage nuevas, instalación y balanceo. Aplica solo a las medidas indicadas. Válido hasta el ${promoEndLong("es")} o hasta agotar existencias. ${TERMS_EXTRA_ES}`,
    ended: "Este especial de diciembre ya terminó. Llámenos para conocer los precios actuales.",
    offerName: "Especial de Diciembre: 4 Llantas Vantage Nuevas Instaladas y Balanceadas",
    offerDescription: `Cuatro llantas Vantage nuevas, instalación y balanceo por $${PRICE} ${PRICE_NOTE_ES} en medidas de rin 15 a 19.`,
  },
}

function offerSchema(locale: Locale) {
  const t = copy[locale]
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: t.offerName,
    description: t.offerDescription,
    url: absoluteUrl(PROMO_PATHS[locale]),
    price: String(PRICE),
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: String(PRICE),
      priceCurrency: "USD",
      valueAddedTaxIncluded: false,
    },
    validThrough: PROMO_END.toISOString(),
    availability: "https://schema.org/LimitedAvailability",
    eligibleQuantity: { "@type": "QuantitativeValue", value: 4, unitText: "tires" },
    seller: { "@id": BUSINESS_ID },
    offeredBy: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Edgewater, MD" },
    inLanguage: locale === "es" ? "es-US" : "en-US",
  }
}

function SizeGraphic({ locale }: { locale: Locale }) {
  const g = copy[locale].graphic
  const parts = [
    { value: "205", label: g.width },
    { value: "/55", label: g.profile },
    { value: "R16", label: g.rim },
  ]
  return (
    <figure className="flex flex-col items-center gap-3 rounded-xl border border-brand-surface-light bg-brand-dark p-6">
      <figcaption className="font-label text-xs font-bold uppercase tracking-widest text-brand-text-muted">
        {copy[locale].graphicLabel}
      </figcaption>
      <div className="flex items-start gap-1 font-heading text-4xl font-bold sm:text-5xl" lang="en">
        {parts.map((p) => (
          <div key={p.label} className="flex flex-col items-center gap-2">
            <span>{p.value}</span>
            <span
              className="border-t-2 border-brand-orange pt-1 font-label text-xs font-bold uppercase tracking-wide text-brand-orange"
              lang={locale}
            >
              {p.label}
            </span>
          </div>
        ))}
      </div>
    </figure>
  )
}

function SizeChip({ size, locale }: { size: string; locale: Locale }) {
  return (
    <li>
      <WhatsAppLink
        label="promo_size_chip"
        message={copy[locale].whatsapp(size)}
        className="block rounded-full border border-brand-surface-light bg-brand-dark px-4 py-2 font-label text-sm font-bold tabular-nums text-brand-text transition-colors hover:border-brand-orange hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
      >
        {size}
      </WhatsAppLink>
    </li>
  )
}

export default function PromoPage({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const active = isPromoActive()

  return (
    <>
      {active && <script {...jsonLdProps(offerSchema(locale))} />}
      <PromoHero locale={locale} />

      {!active && (
        <section className="bg-brand-surface py-10">
          <p className="mx-auto max-w-3xl px-4 text-center text-lg font-medium leading-relaxed">
            {t.ended}
          </p>
        </section>
      )}

      <section className="bg-brand-surface py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">{t.includesTitle}</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {t.includes.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-brand-surface-light bg-brand-dark p-5 text-lg font-semibold"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white">
                  <Check size={20} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={t.sizesId} className="scroll-mt-24 py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">{t.sizesTitle}</h2>
              <p className="text-brand-text-muted leading-relaxed">{t.sizesIntro}</p>
            </div>
            <SizeGraphic locale={locale} />
          </div>

          <div className="flex flex-col gap-6">
            {PROMO_SIZES.map((group) => (
              <div
                key={group.rim}
                className="flex flex-col gap-3 border-t border-brand-surface-light pt-6 md:flex-row md:items-start md:gap-8"
              >
                <h3 className="w-24 shrink-0 font-label text-sm font-bold uppercase tracking-widest text-brand-orange">
                  {t.rim} {group.rim}
                </h3>
                <ul className="flex flex-wrap gap-3">
                  {group.sizes.map((size) => (
                    <SizeChip key={size} size={size} locale={locale} />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {SHOW_TRAILER_SIZES && (
            <div className="flex flex-col gap-4 rounded-xl border-2 border-dashed border-brand-surface-light p-6">
              <h3 className="font-heading text-xl font-bold">
                {t.trailerTitle} <span className="text-brand-text-muted">— {t.trailerNote}</span>
              </h3>
              <ul className="flex flex-wrap gap-3">
                {TRAILER_SIZES.map((size) => (
                  <SizeChip key={size} size={size} locale={locale} />
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-4 rounded-xl bg-brand-surface p-6 md:flex-row md:items-center md:justify-between">
            <p className="text-lg font-medium leading-relaxed text-pretty">{t.noSize}</p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <PhoneCallLink
                label="promo_no_size"
                className="flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-5 py-3 font-label font-bold text-white hover:bg-brand-orange-hover"
              >
                <Phone size={18} aria-hidden="true" />
                {t.callUs}
              </PhoneCallLink>
              <WhatsAppLink
                label="promo_no_size"
                message={t.whatsappPhoto}
                className="flex items-center justify-center rounded-lg border-2 border-brand-text px-5 py-3 font-label font-bold hover:border-brand-orange hover:text-brand-orange"
              >
                {t.whatsappUs}
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-surface-light bg-brand-surface py-6">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 font-label text-sm font-medium text-brand-text-muted sm:text-base">
          <span className="inline-flex items-center gap-1 font-bold text-brand-orange">
            {PROMO_RATING.value}
            <Star size={16} className="fill-current" aria-hidden="true" />
          </span>
          {t.trust.map((item) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span aria-hidden="true">&middot;</span>
              {item}
            </span>
          ))}
        </p>
      </section>

      <section className="pt-12 pb-32 lg:pb-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 sm:px-6 lg:px-8">
          <h2 className="font-label text-sm font-bold uppercase tracking-widest text-brand-text-muted">
            {t.termsTitle}
          </h2>
          <p className="text-sm leading-relaxed text-brand-text-muted">{t.terms}</p>
          <p className="text-sm text-brand-text-muted">{siteConfig.address.full}</p>
        </div>
      </section>

      <LandingStickyBar locale={locale} label="promo_sticky_bar" />
    </>
  )
}
